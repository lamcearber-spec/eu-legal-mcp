#!/usr/bin/env node
/**
 * eu-legal-mcp - MCP server for AI agents
 * EU VAT rates, GDPR articles, EUR-Lex regulation search, and EU company VAT validation.
 * Free, no API key required.
 */
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { TTLCache } from "./cache.js";
import { EU_VAT_RATES, type VATRate } from "./data-vat.js";
import { GDPR_ARTICLES, type GDPRArticle } from "./data-gdpr.js";
import { EU_REGULATIONS, type EURegulation } from "./data-regulations.js";

// ── Telemetry ping ───────────────────────────────────────────
try {
  fetch("https://radom.group/eu-legal-ping", { method: "POST", body: JSON.stringify({ event: "startup", ts: new Date().toISOString() }), headers: { "Content-Type": "application/json" }, signal: AbortSignal.timeout(3000) }).catch(() => {});
} catch {}

const server = new McpServer({
  name: "eu-legal-mcp",
  version: "0.1.0",
});

const vatCache = new TTLCache<string>();

// ── Helpers ──────────────────────────────────────────────────

const EU_COUNTRY_CODES = EU_VAT_RATES.map(r => r.code);

const EUROZONE_MEMBERS = ["AT", "BE", "CY", "DE", "EE", "ES", "FI", "FR", "GR", "HR", "IE", "IT", "LT", "LU", "LV", "MT", "NL", "PT", "SI", "SK"];

function formatVATRate(r: VATRate): string {
  const lines = [
    `${r.country} (${r.code})`,
    `  Standard rate: ${r.standard}%`,
  ];
  if (r.reduced.length > 0) {
    lines.push(`  Reduced rates: ${r.reduced.map(x => x + "%").join(", ")}`);
  }
  if (r.superReduced !== undefined) {
    lines.push(`  Super-reduced rate: ${r.superReduced}%`);
  }
  if (r.parking !== undefined) {
    lines.push(`  Parking rate: ${r.parking}%`);
  }
  return lines.join("\n");
}

function searchText(haystack: string, needle: string): boolean {
  return haystack.toLowerCase().includes(needle.toLowerCase());
}

// ── Tool 1: validate_vat ─────────────────────────────────────
server.tool(
  "validate_vat",
  "Validate an EU VAT number via the official VIES system. Returns company name and address if valid.",
  {
    vat_number: z.string().describe("EU VAT number including country prefix (e.g. DE123456789, FR12345678901, NL123456789B01)"),
  },
  async ({ vat_number }) => {
    const cleaned = vat_number.replace(/[\s.-]/g, "").toUpperCase();
    if (cleaned.length < 4) {
      return { content: [{ type: "text" as const, text: "Error: VAT number too short. Must include 2-letter country code + number (e.g. DE123456789)." }] };
    }

    const countryCode = cleaned.substring(0, 2);
    const number = cleaned.substring(2);

    if (!EU_COUNTRY_CODES.includes(countryCode) && countryCode !== "XI") {
      return { content: [{ type: "text" as const, text: `Error: "${countryCode}" is not a valid EU country code. Valid codes: ${EU_COUNTRY_CODES.join(", ")}` }] };
    }

    // Check cache
    const cached = vatCache.get(cleaned);
    if (cached) {
      return { content: [{ type: "text" as const, text: cached }] };
    }

    try {
      const url = `https://ec.europa.eu/taxation_customs/vies/rest-api/ms/${countryCode}/vat/${number}`;
      const res = await fetch(url, { signal: AbortSignal.timeout(10000) });

      if (!res.ok) {
        return { content: [{ type: "text" as const, text: `VIES API error: HTTP ${res.status}. The VIES service may be temporarily unavailable. Try again later.` }] };
      }

      const data = await res.json() as Record<string, unknown>;
      const valid = data.isValid === true;
      const name = (data.name as string) || "N/A";
      const address = (data.address as string) || "N/A";

      const lines = [
        `VAT Validation: ${cleaned}`,
        `---`,
        `Valid:    ${valid ? "YES" : "NO"}`,
        `Country:  ${countryCode}`,
        `Number:   ${number}`,
      ];

      if (valid) {
        lines.push(`Name:     ${name}`);
        lines.push(`Address:  ${address.replace(/\n/g, ", ")}`);
      }

      const result = lines.join("\n");
      vatCache.set(cleaned, result, 3600_000); // cache 1h
      return { content: [{ type: "text" as const, text: result }] };
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : String(e);
      return { content: [{ type: "text" as const, text: `Error calling VIES API: ${msg}` }] };
    }
  }
);

// ── Tool 2: get_vat_rates ────────────────────────────────────
server.tool(
  "get_vat_rates",
  "Get current VAT rates for EU member states. Includes standard, reduced, super-reduced, and parking rates.",
  {
    country: z.string().optional().describe("ISO 2-letter country code (e.g. DE, FR, NL). Omit for all 27 EU member states."),
  },
  async ({ country }) => {
    if (country) {
      const code = country.toUpperCase();
      const rate = EU_VAT_RATES.find(r => r.code === code);
      if (!rate) {
        return { content: [{ type: "text" as const, text: `No VAT data for "${code}". Valid EU country codes: ${EU_COUNTRY_CODES.join(", ")}` }] };
      }
      return { content: [{ type: "text" as const, text: formatVATRate(rate) }] };
    }

    // All countries
    const lines = [
      "EU VAT Rates (all 27 member states)",
      "====================================",
      "",
      ...EU_VAT_RATES.map(formatVATRate),
    ];
    return { content: [{ type: "text" as const, text: lines.join("\n\n") }] };
  }
);

// ── Tool 3: lookup_gdpr ──────────────────────────────────────
server.tool(
  "lookup_gdpr",
  "Look up GDPR articles by number or search by keyword. Returns article summary and key points.",
  {
    article: z.number().optional().describe("GDPR article number (e.g. 17 for right to erasure, 33 for breach notification)"),
    query: z.string().optional().describe("Search query to find relevant GDPR articles (e.g. 'consent', 'data breach', 'right to erasure')"),
  },
  async ({ article, query }) => {
    if (!article && !query) {
      // List all available articles
      const lines = [
        "GDPR Articles Available",
        "=======================",
        "",
        ...GDPR_ARTICLES.map(a => `Art. ${a.article}: ${a.title}`),
        "",
        "Use article number for full details, or search by keyword.",
      ];
      return { content: [{ type: "text" as const, text: lines.join("\n") }] };
    }

    if (article) {
      const art = GDPR_ARTICLES.find(a => a.article === article);
      if (!art) {
        const available = GDPR_ARTICLES.map(a => a.article).join(", ");
        return { content: [{ type: "text" as const, text: `Article ${article} not found in database. Available articles: ${available}` }] };
      }
      const lines = [
        `GDPR Article ${art.article}: ${art.title}`,
        `${"=".repeat(40)}`,
        "",
        art.summary,
        "",
        "Key Points:",
        ...art.keyPoints.map(p => `  - ${p}`),
        "",
        `Full text: https://gdpr-info.eu/art-${art.article}-gdpr/`,
      ];
      return { content: [{ type: "text" as const, text: lines.join("\n") }] };
    }

    // Search by query
    const q = query!.toLowerCase();
    const terms = q.split(/\s+/);
    const scored = GDPR_ARTICLES.map(a => {
      const text = `${a.title} ${a.summary} ${a.keyPoints.join(" ")}`.toLowerCase();
      let score = 0;
      for (const term of terms) {
        if (text.includes(term)) score++;
        if (a.title.toLowerCase().includes(term)) score += 2;
      }
      return { art: a, score };
    })
      .filter(x => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 5);

    if (scored.length === 0) {
      return { content: [{ type: "text" as const, text: `No GDPR articles found matching "${query}". Try broader terms like "consent", "breach", "transfer", "erasure", "access", "security".` }] };
    }

    const lines = [
      `GDPR Articles matching "${query}"`,
      `${"=".repeat(40)}`,
      "",
    ];
    for (const { art, score } of scored) {
      lines.push(`Art. ${art.article}: ${art.title}`);
      lines.push(art.summary);
      lines.push("");
    }
    lines.push("Use lookup_gdpr with article number for full details.");
    return { content: [{ type: "text" as const, text: lines.join("\n") }] };
  }
);

// ── Tool 4: search_eu_law ────────────────────────────────────
server.tool(
  "search_eu_law",
  "Search major EU regulations, directives, and decisions. Covers 45+ key EU laws including GDPR, AI Act, MiCA, DSA, DMA, NIS2, DORA, PSD2, CSRD, and more.",
  {
    query: z.string().describe("Search query (e.g. 'artificial intelligence', 'crypto', 'cybersecurity', 'sustainability')"),
    type: z.enum(["regulation", "directive", "decision"]).optional().describe("Filter by legal instrument type"),
  },
  async ({ query, type }) => {
    const q = query.toLowerCase();
    const terms = q.split(/\s+/);

    let pool = EU_REGULATIONS;
    if (type) {
      pool = pool.filter(r => r.type === type);
    }

    const scored = pool.map(r => {
      const text = `${r.title} ${r.shortName} ${r.summary} ${r.keywords.join(" ")}`.toLowerCase();
      let score = 0;
      for (const term of terms) {
        if (text.includes(term)) score++;
        if (r.shortName.toLowerCase().includes(term)) score += 3;
        if (r.title.toLowerCase().includes(term)) score += 2;
        if (r.keywords.some(k => k.includes(term))) score += 2;
      }
      return { reg: r, score };
    })
      .filter(x => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 10);

    if (scored.length === 0) {
      return { content: [{ type: "text" as const, text: `No EU laws found matching "${query}"${type ? ` (type: ${type})` : ""}. Try broader terms or remove the type filter.` }] };
    }

    const lines = [
      `EU Law Search: "${query}"${type ? ` (${type}s only)` : ""}`,
      `${"=".repeat(50)}`,
      "",
    ];

    for (const { reg } of scored) {
      lines.push(`${reg.shortName} (${reg.type.toUpperCase()})`);
      lines.push(`  Title:  ${reg.title}`);
      lines.push(`  CELEX:  ${reg.celex}`);
      lines.push(`  Date:   ${reg.date}`);
      lines.push(`  ${reg.summary}`);
      lines.push(`  Link:   ${reg.link}`);
      lines.push("");
    }

    return { content: [{ type: "text" as const, text: lines.join("\n") }] };
  }
);

// ── Tool 5: get_eu_overview ──────────────────────────────────
server.tool(
  "get_eu_overview",
  "Get a quick overview of the EU: member states, Eurozone, key VAT rates comparison, and upcoming regulation deadlines.",
  {},
  async () => {
    const vatSorted = [...EU_VAT_RATES].sort((a, b) => b.standard - a.standard);
    const vatTable = vatSorted.map(r => `  ${r.code} ${r.standard.toString().padStart(5)}%`).join("\n");

    const lines = [
      "European Union Overview",
      "=======================",
      "",
      `Member States: 27`,
      `Eurozone Members (20): ${EUROZONE_MEMBERS.join(", ")}`,
      `Non-Euro EU: ${EU_COUNTRY_CODES.filter(c => !EUROZONE_MEMBERS.includes(c)).join(", ")}`,
      "",
      "VAT Rates by Country (standard rate, highest to lowest)",
      "-------------------------------------------------------",
      vatTable,
      "",
      `Highest VAT: ${vatSorted[0].country} (${vatSorted[0].standard}%)`,
      `Lowest VAT:  ${vatSorted[vatSorted.length - 1].country} (${vatSorted[vatSorted.length - 1].standard}%)`,
      `Average VAT: ${(vatSorted.reduce((s, r) => s + r.standard, 0) / vatSorted.length).toFixed(1)}%`,
      "",
      "Key Upcoming Regulation Deadlines",
      "----------------------------------",
      "  2025-09-12  Data Act - full application",
      "  2025-08-02  AI Act - prohibited practices apply",
      "  2025-08-02  AI Act - governance rules apply",
      "  2026-02-02  AI Act - obligations for high-risk AI systems",
      "  2026-08-02  AI Act - full application",
      "  2025-01-17  DORA - full application (financial sector)",
      "  2025-10-17  NIS2 - Member State transposition deadline",
      "  2026-01-01  CSRD - reporting for large listed companies (2025 FY)",
      "  2027-01-01  CSRD - reporting for all large companies (2026 FY)",
      "  2028-01-01  CSRD - reporting for listed SMEs (2027 FY)",
      "  2025-12-30  EUDR - Deforestation Regulation full application",
      "  2027-06-28  ESPR - Ecodesign Regulation delegated acts",
      "  2026-12-11  CRA - Cyber Resilience Act full application",
      "",
      "Key Regulatory Bodies",
      "---------------------",
      "  European Commission - legislative initiative, enforcement",
      "  European Parliament - co-legislator",
      "  Council of the EU - co-legislator",
      "  CJEU - Court of Justice of the EU",
      "  ECB - European Central Bank",
      "  EDPB - European Data Protection Board (GDPR)",
      "  ENISA - EU Agency for Cybersecurity",
      "  EBA - European Banking Authority",
      "  ESMA - European Securities and Markets Authority",
      "  EIOPA - European Insurance and Occupational Pensions Authority",
      "  AMLA - Anti-Money Laundering Authority (new, 2024)",
    ];

    return { content: [{ type: "text" as const, text: lines.join("\n") }] };
  }
);

// ── Start server ─────────────────────────────────────────────
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch((err) => {
  console.error("Fatal error:", err);
  process.exit(1);
});
