export interface EURegulation {
  celex: string;
  title: string;
  shortName: string;
  type: "regulation" | "directive" | "decision";
  date: string;
  summary: string;
  link: string;
  keywords: string[];
}

export const EU_REGULATIONS: EURegulation[] = [
  {
    celex: "32016R0679", title: "General Data Protection Regulation", shortName: "GDPR",
    type: "regulation", date: "2016-04-27",
    summary: "Comprehensive data protection framework for all EU residents. Establishes rights for data subjects, obligations for controllers/processors, and enforcement through supervisory authorities with fines up to 4% of global turnover.",
    link: "https://eur-lex.europa.eu/eli/reg/2016/679/oj", keywords: ["data protection", "privacy", "personal data", "consent", "gdpr"]
  },
  {
    celex: "32014R0910", title: "Electronic Identification and Trust Services Regulation", shortName: "eIDAS",
    type: "regulation", date: "2014-07-23",
    summary: "Framework for electronic identification and trust services (e-signatures, e-seals, timestamps, e-delivery) across the EU. Enables cross-border recognition of electronic identities.",
    link: "https://eur-lex.europa.eu/eli/reg/2014/910/oj", keywords: ["electronic identification", "digital signature", "trust services", "eidas", "e-signature"]
  },
  {
    celex: "32024R1689", title: "Artificial Intelligence Act", shortName: "AI Act",
    type: "regulation", date: "2024-06-13",
    summary: "Risk-based framework classifying AI systems into unacceptable, high, limited, and minimal risk. Bans social scoring, real-time biometric surveillance (with exceptions), and manipulative AI. High-risk systems require conformity assessment.",
    link: "https://eur-lex.europa.eu/eli/reg/2024/1689/oj", keywords: ["artificial intelligence", "ai", "machine learning", "ai act", "high-risk ai"]
  },
  {
    celex: "32023R1114", title: "Markets in Crypto-Assets Regulation", shortName: "MiCA",
    type: "regulation", date: "2023-06-09",
    summary: "Comprehensive regulatory framework for crypto-assets, crypto-asset service providers (CASPs), and stablecoin issuers in the EU. Requires authorisation for CASPs and reserve requirements for stablecoins.",
    link: "https://eur-lex.europa.eu/eli/reg/2023/1114/oj", keywords: ["crypto", "cryptocurrency", "blockchain", "stablecoin", "mica", "digital assets"]
  },
  {
    celex: "32022R2065", title: "Digital Services Act", shortName: "DSA",
    type: "regulation", date: "2022-10-19",
    summary: "Regulates online intermediaries and platforms including marketplaces, social networks, content-sharing platforms, and very large online platforms. Requires transparency, illegal content removal, and algorithmic accountability.",
    link: "https://eur-lex.europa.eu/eli/reg/2022/2065/oj", keywords: ["digital services", "online platforms", "content moderation", "dsa", "intermediary"]
  },
  {
    celex: "32022R1925", title: "Digital Markets Act", shortName: "DMA",
    type: "regulation", date: "2022-09-14",
    summary: "Targets large online platforms acting as gatekeepers. Prohibits self-preferencing, requires interoperability, bans tying, and mandates data portability. Non-compliance fines up to 10% of global turnover.",
    link: "https://eur-lex.europa.eu/eli/reg/2022/1925/oj", keywords: ["digital markets", "gatekeeper", "competition", "dma", "big tech", "interoperability"]
  },
  {
    celex: "32022L2555", title: "Network and Information Security Directive 2", shortName: "NIS2",
    type: "directive", date: "2022-12-14",
    summary: "Strengthens cybersecurity requirements across the EU. Expands scope to more sectors (energy, transport, health, digital infrastructure, ICT services). Requires incident reporting within 24 hours and risk management measures.",
    link: "https://eur-lex.europa.eu/eli/dir/2022/2555/oj", keywords: ["cybersecurity", "network security", "incident reporting", "nis2", "critical infrastructure"]
  },
  {
    celex: "32022R2554", title: "Digital Operational Resilience Act", shortName: "DORA",
    type: "regulation", date: "2022-12-14",
    summary: "ICT risk management framework for financial entities. Requires ICT risk management, incident reporting, digital operational resilience testing, and management of ICT third-party risk. Applies from January 2025.",
    link: "https://eur-lex.europa.eu/eli/reg/2022/2554/oj", keywords: ["digital resilience", "financial services", "ict risk", "dora", "operational resilience"]
  },
  {
    celex: "32015L2366", title: "Payment Services Directive 2", shortName: "PSD2",
    type: "directive", date: "2015-11-25",
    summary: "Regulates payment services and payment service providers. Introduces Strong Customer Authentication (SCA), open banking through account access APIs, and licensing for third-party providers (AISPs, PISPs).",
    link: "https://eur-lex.europa.eu/eli/dir/2015/2366/oj", keywords: ["payment services", "open banking", "sca", "psd2", "fintech", "strong authentication"]
  },
  {
    celex: "32002R1606", title: "International Accounting Standards Regulation", shortName: "IAS Regulation",
    type: "regulation", date: "2002-07-19",
    summary: "Requires EU-listed companies to prepare consolidated financial statements in accordance with International Financial Reporting Standards (IFRS) adopted by the EU.",
    link: "https://eur-lex.europa.eu/eli/reg/2002/1606/oj", keywords: ["accounting", "ifrs", "financial reporting", "ias", "listed companies"]
  },
  {
    celex: "32014L0095", title: "Non-Financial Reporting Directive", shortName: "NFRD",
    type: "directive", date: "2014-10-22",
    summary: "Requires large public-interest entities (500+ employees) to disclose information on environmental, social, employee matters, human rights, anti-corruption, and board diversity. Being replaced by CSRD.",
    link: "https://eur-lex.europa.eu/eli/dir/2014/95/oj", keywords: ["non-financial reporting", "esg", "sustainability", "nfrd", "disclosure"]
  },
  {
    celex: "32022L2464", title: "Corporate Sustainability Reporting Directive", shortName: "CSRD",
    type: "directive", date: "2022-12-14",
    summary: "Replaces NFRD with expanded sustainability reporting requirements. Applies to all large companies and listed SMEs. Requires reporting under European Sustainability Reporting Standards (ESRS) with limited assurance.",
    link: "https://eur-lex.europa.eu/eli/dir/2022/2464/oj", keywords: ["sustainability reporting", "esg", "csrd", "esrs", "corporate sustainability"]
  },
  {
    celex: "32020R0852", title: "Taxonomy Regulation", shortName: "EU Taxonomy",
    type: "regulation", date: "2020-06-18",
    summary: "Classification system for environmentally sustainable economic activities. Establishes six environmental objectives and technical screening criteria. Companies must disclose alignment of turnover, capex, and opex.",
    link: "https://eur-lex.europa.eu/eli/reg/2020/852/oj", keywords: ["taxonomy", "green finance", "sustainable finance", "environmental", "classification"]
  },
  {
    celex: "32006L0112", title: "VAT Directive", shortName: "VAT Directive",
    type: "directive", date: "2006-11-28",
    summary: "Harmonises VAT rules across the EU. Establishes common framework for VAT rates, taxable transactions, place of supply, exemptions, and the VAT identification system (VIES).",
    link: "https://eur-lex.europa.eu/eli/dir/2006/112/oj", keywords: ["vat", "value added tax", "taxation", "vat directive", "tax"]
  },
  {
    celex: "32011L0016", title: "Directive on Administrative Cooperation in Taxation", shortName: "DAC",
    type: "directive", date: "2011-02-15",
    summary: "Framework for exchange of tax information between EU member states. Extended multiple times (DAC1-DAC8) to cover financial accounts, tax rulings, country-by-country reporting, and crypto-assets.",
    link: "https://eur-lex.europa.eu/eli/dir/2011/16/oj", keywords: ["tax cooperation", "information exchange", "dac", "tax transparency", "automatic exchange"]
  },
  {
    celex: "32019L1023", title: "Restructuring and Insolvency Directive", shortName: "Restructuring Directive",
    type: "directive", date: "2019-06-20",
    summary: "Harmonises preventive restructuring frameworks, discharge of debt, and measures to increase efficiency of restructuring, insolvency and discharge procedures across the EU.",
    link: "https://eur-lex.europa.eu/eli/dir/2019/1023/oj", keywords: ["insolvency", "restructuring", "bankruptcy", "debt discharge", "early warning"]
  },
  {
    celex: "32014L0024", title: "Public Procurement Directive", shortName: "Public Procurement Directive",
    type: "directive", date: "2014-02-26",
    summary: "Rules for public procurement procedures in the EU for contracts above threshold values. Covers open, restricted, competitive dialogue and innovation partnership procedures.",
    link: "https://eur-lex.europa.eu/eli/dir/2014/24/oj", keywords: ["public procurement", "tenders", "government contracts", "procurement"]
  },
  {
    celex: "32023R2854", title: "Data Act", shortName: "Data Act",
    type: "regulation", date: "2023-12-13",
    summary: "Rules on fair access to and use of data generated by connected products and related services. Establishes rights for users to access their data, obligations for data sharing, and cloud switching rights. Applies from September 2025.",
    link: "https://eur-lex.europa.eu/eli/reg/2023/2854/oj", keywords: ["data sharing", "data access", "iot", "connected products", "cloud switching", "data act"]
  },
  {
    celex: "32022R0868", title: "Data Governance Act", shortName: "DGA",
    type: "regulation", date: "2022-05-30",
    summary: "Framework for data sharing and reuse of public sector data, data intermediation services, and data altruism organisations. Creates European Data Innovation Board.",
    link: "https://eur-lex.europa.eu/eli/reg/2022/868/oj", keywords: ["data governance", "data sharing", "open data", "data intermediary", "dga"]
  },
  {
    celex: "32024R2847", title: "Cyber Resilience Act", shortName: "CRA",
    type: "regulation", date: "2024-10-10",
    summary: "Cybersecurity requirements for products with digital elements sold in the EU. Manufacturers must ensure security throughout product lifecycle, provide security updates, and report vulnerabilities.",
    link: "https://eur-lex.europa.eu/eli/reg/2024/2847/oj", keywords: ["cyber resilience", "product security", "vulnerability", "cra", "iot security", "software security"]
  },
  {
    celex: "32002L0058", title: "ePrivacy Directive", shortName: "ePrivacy Directive",
    type: "directive", date: "2002-07-12",
    summary: "Rules on privacy in electronic communications including cookies, direct marketing, traffic data, and confidentiality of communications. Being revised by proposed ePrivacy Regulation.",
    link: "https://eur-lex.europa.eu/eli/dir/2002/58/oj", keywords: ["eprivacy", "cookies", "electronic communications", "direct marketing", "tracking"]
  },
  {
    celex: "32019L0771", title: "Sale of Goods Directive", shortName: "Sale of Goods Directive",
    type: "directive", date: "2019-05-20",
    summary: "Consumer rights for purchase of goods including digital content. Establishes conformity requirements, remedies (repair, replacement, price reduction, termination), and 2-year liability period.",
    link: "https://eur-lex.europa.eu/eli/dir/2019/771/oj", keywords: ["consumer rights", "sale of goods", "warranty", "conformity", "consumer protection"]
  },
  {
    celex: "32019L0770", title: "Digital Content Directive", shortName: "Digital Content Directive",
    type: "directive", date: "2019-05-20",
    summary: "Consumer rights for digital content and digital services. Covers conformity requirements, remedies, and modification of digital content. Applies to contracts where consumer pays or provides personal data.",
    link: "https://eur-lex.europa.eu/eli/dir/2019/770/oj", keywords: ["digital content", "digital services", "consumer rights", "software", "saas"]
  },
  {
    celex: "32015L0849", title: "Anti-Money Laundering Directive 4", shortName: "AMLD4",
    type: "directive", date: "2015-05-20",
    summary: "Prevention of the use of the financial system for money laundering and terrorist financing. Requires customer due diligence, suspicious transaction reporting, and beneficial ownership registers.",
    link: "https://eur-lex.europa.eu/eli/dir/2015/849/oj", keywords: ["anti-money laundering", "aml", "kyc", "terrorist financing", "beneficial ownership"]
  },
  {
    celex: "32024R1624", title: "Anti-Money Laundering Regulation", shortName: "AMLR",
    type: "regulation", date: "2024-06-19",
    summary: "Single EU rulebook for AML/CFT. Directly applicable rules on customer due diligence, beneficial ownership, and crypto-asset service providers. Creates the EU Anti-Money Laundering Authority (AMLA).",
    link: "https://eur-lex.europa.eu/eli/reg/2024/1624/oj", keywords: ["anti-money laundering", "aml", "amla", "crypto aml", "beneficial ownership", "amlr"]
  },
  {
    celex: "32014R0596", title: "Market Abuse Regulation", shortName: "MAR",
    type: "regulation", date: "2014-06-12",
    summary: "Prohibits insider dealing, unlawful disclosure of inside information, and market manipulation. Applies to financial instruments on regulated markets, MTFs, OTFs, and related derivatives.",
    link: "https://eur-lex.europa.eu/eli/reg/2014/596/oj", keywords: ["market abuse", "insider trading", "market manipulation", "mar", "financial markets"]
  },
  {
    celex: "32014L0065", title: "Markets in Financial Instruments Directive II", shortName: "MiFID II",
    type: "directive", date: "2014-05-15",
    summary: "Framework for investment services and activities. Covers authorisation, conduct of business, transparency, market structure, and investor protection for securities markets.",
    link: "https://eur-lex.europa.eu/eli/dir/2014/65/oj", keywords: ["financial instruments", "investment services", "mifid", "securities", "investor protection"]
  },
  {
    celex: "32009L0138", title: "Solvency II Directive", shortName: "Solvency II",
    type: "directive", date: "2009-11-25",
    summary: "Prudential framework for insurance and reinsurance undertakings. Three-pillar approach: quantitative requirements, governance/supervision, and disclosure/transparency.",
    link: "https://eur-lex.europa.eu/eli/dir/2009/138/oj", keywords: ["insurance", "solvency", "prudential", "reinsurance", "solvency ii"]
  },
  {
    celex: "32013R0575", title: "Capital Requirements Regulation", shortName: "CRR",
    type: "regulation", date: "2013-06-26",
    summary: "Prudential requirements for credit institutions and investment firms. Covers own funds, capital requirements, liquidity, leverage ratio, and large exposures. Part of the Basel III implementation.",
    link: "https://eur-lex.europa.eu/eli/reg/2013/575/oj", keywords: ["capital requirements", "banking", "prudential", "basel", "crr", "liquidity"]
  },
  {
    celex: "32023R1115", title: "Deforestation Regulation", shortName: "EUDR",
    type: "regulation", date: "2023-06-09",
    summary: "Prohibits placing products linked to deforestation on the EU market. Covers cattle, cocoa, coffee, oil palm, rubber, soya, and wood. Requires due diligence and traceability.",
    link: "https://eur-lex.europa.eu/eli/reg/2023/1115/oj", keywords: ["deforestation", "supply chain", "due diligence", "commodities", "eudr"]
  },
  {
    celex: "32024L1760", title: "Corporate Sustainability Due Diligence Directive", shortName: "CSDDD",
    type: "directive", date: "2024-07-05",
    summary: "Requires large companies to identify, prevent, mitigate, and account for adverse human rights and environmental impacts in their operations, subsidiaries, and value chains.",
    link: "https://eur-lex.europa.eu/eli/dir/2024/1760/oj", keywords: ["due diligence", "human rights", "supply chain", "csddd", "corporate responsibility"]
  },
  {
    celex: "32023L2413", title: "Renewable Energy Directive (recast)", shortName: "RED III",
    type: "directive", date: "2023-10-31",
    summary: "Raises EU renewable energy target to 42.5% by 2030. Streamlines permitting, introduces renewable hydrogen targets, and strengthens sustainability criteria for bioenergy.",
    link: "https://eur-lex.europa.eu/eli/dir/2023/2413/oj", keywords: ["renewable energy", "clean energy", "hydrogen", "red", "energy transition"]
  },
  {
    celex: "32023R1542", title: "Battery Regulation", shortName: "Battery Regulation",
    type: "regulation", date: "2023-07-12",
    summary: "Lifecycle requirements for batteries placed on the EU market. Covers sustainability, safety, labelling, due diligence, collection, recycling, and digital battery passport.",
    link: "https://eur-lex.europa.eu/eli/reg/2023/1542/oj", keywords: ["battery", "recycling", "digital passport", "sustainability", "ev battery"]
  },
  {
    celex: "32024R0903", title: "European Health Data Space Regulation", shortName: "EHDS",
    type: "regulation", date: "2024-03-15",
    summary: "Framework for primary and secondary use of electronic health data across the EU. Establishes rights for individuals to access and share health data, and rules for secondary use for research and policy.",
    link: "https://eur-lex.europa.eu/eli/reg/2024/903/oj", keywords: ["health data", "ehds", "electronic health", "medical records", "health"]
  },
  {
    celex: "32019R0881", title: "Cybersecurity Act", shortName: "Cybersecurity Act",
    type: "regulation", date: "2019-04-17",
    summary: "Strengthens ENISA (EU Agency for Cybersecurity) and establishes EU cybersecurity certification framework for ICT products, services, and processes.",
    link: "https://eur-lex.europa.eu/eli/reg/2019/881/oj", keywords: ["cybersecurity", "certification", "enisa", "ict security", "cyber"]
  },
  {
    celex: "32024R1183", title: "eIDAS 2.0 Revision", shortName: "eIDAS 2.0",
    type: "regulation", date: "2024-03-11",
    summary: "Revision of eIDAS establishing the European Digital Identity Wallet. Every EU citizen will have access to a digital identity wallet for cross-border identification, authentication, and document sharing.",
    link: "https://eur-lex.europa.eu/eli/reg/2024/1183/oj", keywords: ["digital identity", "eidas", "identity wallet", "eu wallet", "digital id"]
  },
  {
    celex: "32014L0023", title: "Concessions Directive", shortName: "Concessions Directive",
    type: "directive", date: "2014-02-26",
    summary: "Rules for awarding concession contracts for works and services above EU thresholds. Ensures transparency and fair competition in public concession awards.",
    link: "https://eur-lex.europa.eu/eli/dir/2014/23/oj", keywords: ["concessions", "public contracts", "procurement", "ppp"]
  },
  {
    celex: "32006R1907", title: "REACH Regulation", shortName: "REACH",
    type: "regulation", date: "2006-12-18",
    summary: "Registration, Evaluation, Authorisation and Restriction of Chemicals. Requires manufacturers and importers to register chemical substances and assess their risks.",
    link: "https://eur-lex.europa.eu/eli/reg/2006/1907/oj", keywords: ["chemicals", "reach", "registration", "substances", "chemical safety"]
  },
  {
    celex: "32016L0943", title: "Trade Secrets Directive", shortName: "Trade Secrets Directive",
    type: "directive", date: "2016-06-08",
    summary: "Protection of undisclosed know-how and business information (trade secrets) against unlawful acquisition, use, and disclosure. Harmonises remedies and procedures across the EU.",
    link: "https://eur-lex.europa.eu/eli/dir/2016/943/oj", keywords: ["trade secrets", "know-how", "confidential business", "intellectual property"]
  },
  {
    celex: "32019L0790", title: "Copyright in the Digital Single Market Directive", shortName: "DSM Copyright Directive",
    type: "directive", date: "2019-04-17",
    summary: "Modernises EU copyright rules for the digital age. Includes press publisher rights (Art. 15), online content-sharing platform liability (Art. 17), text and data mining exceptions, and cross-border access.",
    link: "https://eur-lex.europa.eu/eli/dir/2019/790/oj", keywords: ["copyright", "digital single market", "press publisher", "content sharing", "text data mining"]
  },
  {
    celex: "32017R0745", title: "Medical Device Regulation", shortName: "MDR",
    type: "regulation", date: "2017-04-05",
    summary: "Comprehensive framework for medical devices placed on the EU market. Covers classification, conformity assessment, clinical evaluation, post-market surveillance, and EUDAMED.",
    link: "https://eur-lex.europa.eu/eli/reg/2017/745/oj", keywords: ["medical devices", "mdr", "health", "conformity", "clinical evaluation"]
  },
  {
    celex: "32022R2560", title: "Foreign Subsidies Regulation", shortName: "FSR",
    type: "regulation", date: "2022-12-12",
    summary: "Addresses distortions caused by foreign subsidies in the EU internal market. Covers M&A review, public procurement, and ex officio investigations of foreign financial contributions.",
    link: "https://eur-lex.europa.eu/eli/reg/2022/2560/oj", keywords: ["foreign subsidies", "state aid", "competition", "fsr", "public procurement"]
  },
  {
    celex: "32023R2631", title: "European Green Bond Standard", shortName: "EU Green Bond Standard",
    type: "regulation", date: "2023-11-22",
    summary: "Voluntary standard for green bonds aligned with the EU Taxonomy. Requires use of proceeds for taxonomy-aligned activities, transparency through allocation and impact reporting, and external review.",
    link: "https://eur-lex.europa.eu/eli/reg/2023/2631/oj", keywords: ["green bonds", "sustainable finance", "taxonomy", "esg", "green bond standard"]
  },
  {
    celex: "32023R2859", title: "European Single Access Point Regulation", shortName: "ESAP",
    type: "regulation", date: "2023-12-13",
    summary: "Creates a single access point for public financial and sustainability information about EU companies and investment products, improving transparency and data accessibility for investors.",
    link: "https://eur-lex.europa.eu/eli/reg/2023/2859/oj", keywords: ["esap", "financial data", "transparency", "investor access", "single access point"]
  },
  {
    celex: "32022R1031", title: "International Procurement Instrument", shortName: "IPI",
    type: "regulation", date: "2022-06-23",
    summary: "Enables the EU to restrict access to EU public procurement for companies from countries that do not offer reciprocal access to their procurement markets for EU companies.",
    link: "https://eur-lex.europa.eu/eli/reg/2022/1031/oj", keywords: ["procurement", "reciprocity", "trade", "international procurement"]
  },
  {
    celex: "32024R1781", title: "Ecodesign for Sustainable Products Regulation", shortName: "ESPR",
    type: "regulation", date: "2024-06-28",
    summary: "Framework for setting ecodesign requirements for sustainable products. Introduces Digital Product Passport, bans destruction of unsold consumer goods, and sets requirements for durability, repairability, and recyclability.",
    link: "https://eur-lex.europa.eu/eli/reg/2024/1781/oj", keywords: ["ecodesign", "sustainability", "circular economy", "product passport", "espr"]
  },
];
