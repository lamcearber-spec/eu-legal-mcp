export interface GDPRArticle {
  article: number;
  title: string;
  summary: string;
  keyPoints: string[];
}

export const GDPR_ARTICLES: GDPRArticle[] = [
  {
    article: 5,
    title: "Principles relating to processing of personal data",
    summary: "Personal data must be processed lawfully, fairly and transparently. It must be collected for specified, explicit and legitimate purposes, be adequate, relevant and limited to what is necessary, accurate, kept no longer than necessary, and processed with appropriate security.",
    keyPoints: ["Lawfulness, fairness and transparency", "Purpose limitation", "Data minimisation", "Accuracy", "Storage limitation", "Integrity and confidentiality", "Accountability - controller must demonstrate compliance"]
  },
  {
    article: 6,
    title: "Lawfulness of processing",
    summary: "Processing is lawful only if at least one of six legal bases applies: consent, contract performance, legal obligation, vital interests, public interest/official authority, or legitimate interests (balanced against data subject rights).",
    keyPoints: ["Six legal bases for processing", "Consent must be freely given, specific, informed and unambiguous", "Legitimate interests requires balancing test", "Public authorities cannot rely on legitimate interests for their tasks", "Member States can add conditions for processing under legal obligation or public interest"]
  },
  {
    article: 7,
    title: "Conditions for consent",
    summary: "Where processing is based on consent, the controller must be able to demonstrate consent was given. Consent requests must be clearly distinguishable, in plain language. Data subjects can withdraw consent at any time, and withdrawal must be as easy as giving consent.",
    keyPoints: ["Burden of proof on controller to demonstrate consent", "Written declarations must be clearly distinguishable from other matters", "Right to withdraw consent at any time", "Withdrawal must be as easy as giving consent", "Consent is not freely given if performance of contract is conditional on unnecessary consent"]
  },
  {
    article: 12,
    title: "Transparent information, communication and modalities",
    summary: "Controllers must provide information in a concise, transparent, intelligible and easily accessible form, using clear and plain language. Information must be provided in writing or by electronic means. Controllers must respond to data subject requests without undue delay and within one month.",
    keyPoints: ["Information must be concise, transparent and plain language", "Response deadline: one month (extendable by two months for complex requests)", "Must facilitate exercise of data subject rights", "Cannot charge a fee unless requests are manifestly unfounded or excessive", "Can refuse manifestly unfounded or excessive requests"]
  },
  {
    article: 13,
    title: "Information to be provided where data collected from data subject",
    summary: "When collecting personal data directly from the data subject, the controller must provide: identity and contact details, DPO contact, purposes and legal basis, legitimate interests pursued, recipients, transfer details, retention period, and all data subject rights.",
    keyPoints: ["Must provide at time of data collection", "Identity of controller and DPO", "Purpose, legal basis, and legitimate interests", "Recipients and international transfer safeguards", "Retention period or criteria", "All data subject rights including right to complain"]
  },
  {
    article: 14,
    title: "Information to be provided where data not obtained from data subject",
    summary: "When personal data is not collected directly from the data subject, the controller must provide the same information as Article 13 plus the source of the data and categories of data. Must be provided within one month or at first communication.",
    keyPoints: ["Same requirements as Art. 13 plus source of data", "Must inform within one month of obtaining data", "Or at first communication if used for communication", "Or at first disclosure if disclosed to another recipient", "Exemptions for disproportionate effort, legal obligation, or professional secrecy"]
  },
  {
    article: 15,
    title: "Right of access by the data subject",
    summary: "Data subjects have the right to obtain confirmation of whether their data is being processed, and if so, access to the data and information including purposes, categories, recipients, retention period, rights, source, and automated decision-making details.",
    keyPoints: ["Right to confirm whether data is processed", "Right to access personal data", "Right to know purposes, categories, recipients", "Right to know retention period and source", "Right to know about automated decision-making including profiling", "First copy is free; additional copies may be charged"]
  },
  {
    article: 16,
    title: "Right to rectification",
    summary: "Data subjects have the right to have inaccurate personal data corrected without undue delay. They also have the right to have incomplete data completed, including by providing a supplementary statement.",
    keyPoints: ["Right to correction of inaccurate data", "Right to completion of incomplete data", "Must be carried out without undue delay"]
  },
  {
    article: 17,
    title: "Right to erasure (right to be forgotten)",
    summary: "Data subjects can request deletion of their personal data when: data is no longer necessary, consent is withdrawn, they object to processing, data was unlawfully processed, or legal obligation requires it. Does not apply if processing is necessary for freedom of expression, legal obligation, public health, archiving, or legal claims.",
    keyPoints: ["Six grounds for erasure", "Applies when data no longer necessary for original purpose", "Applies when consent withdrawn and no other legal basis", "Controller must inform other controllers processing the data", "Exemptions: freedom of expression, legal obligation, public health, archiving, legal claims"]
  },
  {
    article: 20,
    title: "Right to data portability",
    summary: "Data subjects have the right to receive their personal data in a structured, commonly used and machine-readable format, and to transmit it to another controller. Applies where processing is based on consent or contract and carried out by automated means.",
    keyPoints: ["Right to receive data in structured, machine-readable format", "Right to transmit data to another controller", "Only applies to consent-based or contract-based processing", "Only applies to automated processing", "Direct transmission between controllers where technically feasible"]
  },
  {
    article: 25,
    title: "Data protection by design and by default",
    summary: "Controllers must implement appropriate technical and organisational measures (like pseudonymisation, data minimisation) at the time of determining processing means and during processing itself. By default, only data necessary for each specific purpose should be processed.",
    keyPoints: ["Privacy by design: build in from the start", "Privacy by default: most privacy-friendly settings as default", "Consider state of the art, cost, nature, scope, context and purposes", "Implement pseudonymisation and data minimisation", "Approved certification mechanisms can demonstrate compliance"]
  },
  {
    article: 30,
    title: "Records of processing activities",
    summary: "Controllers (and processors) must maintain written records of processing activities including: name and contact details, purposes, categories of data subjects and data, recipients, transfers, retention periods, and security measures. Exempt for organisations with fewer than 250 employees unless processing is high-risk.",
    keyPoints: ["Written records required for all processing activities", "Must include purposes, data categories, recipients, transfers, retention", "Both controllers and processors must keep records", "Exempt under 250 employees unless high-risk processing", "Must be made available to supervisory authority on request"]
  },
  {
    article: 32,
    title: "Security of processing",
    summary: "Controllers and processors must implement appropriate technical and organisational security measures, considering the state of the art, costs, and risks. Measures include pseudonymisation, encryption, ensuring confidentiality/integrity/availability, resilience, and regular testing.",
    keyPoints: ["Pseudonymisation and encryption of personal data", "Ensure confidentiality, integrity, availability and resilience", "Ability to restore data after incident", "Regular testing and evaluation of measures", "Consider state of the art and implementation costs", "Risk-based approach"]
  },
  {
    article: 33,
    title: "Notification of a personal data breach to the supervisory authority",
    summary: "Controllers must notify the supervisory authority of a personal data breach within 72 hours of becoming aware, unless the breach is unlikely to result in a risk to rights and freedoms. The notification must describe the breach, contact point, consequences, and measures taken.",
    keyPoints: ["72-hour notification deadline", "Unless breach unlikely to risk rights and freedoms", "Must describe nature of breach and approximate numbers", "Must name DPO or other contact point", "Must describe likely consequences and mitigation measures", "Processor must notify controller without undue delay"]
  },
  {
    article: 34,
    title: "Communication of a personal data breach to the data subject",
    summary: "When a breach is likely to result in a high risk to rights and freedoms, the controller must communicate the breach to affected data subjects without undue delay, in clear and plain language. Not required if data was encrypted, risk has been mitigated, or it would involve disproportionate effort (public communication instead).",
    keyPoints: ["Required when breach likely results in high risk", "Must communicate without undue delay in clear language", "Not required if data was encrypted/unintelligible", "Not required if subsequent measures eliminated high risk", "Public communication if individual notification is disproportionate effort"]
  },
  {
    article: 35,
    title: "Data protection impact assessment (DPIA)",
    summary: "A DPIA is required before processing that is likely to result in a high risk to rights and freedoms, particularly when using new technologies. Required for: systematic profiling with significant effects, large-scale processing of special categories, and large-scale systematic monitoring of public areas.",
    keyPoints: ["Required before high-risk processing", "Must include: systematic description, necessity assessment, risk assessment, mitigation measures", "Required for profiling with significant effects", "Required for large-scale special category data processing", "Required for large-scale public area monitoring", "Must consult DPO", "Must consult supervisory authority if high risk cannot be mitigated"]
  },
  {
    article: 37,
    title: "Designation of the data protection officer",
    summary: "A DPO must be appointed when: processing is carried out by a public authority, core activities require large-scale regular and systematic monitoring, or core activities involve large-scale processing of special categories of data or criminal conviction data.",
    keyPoints: ["Mandatory for public authorities", "Mandatory for large-scale systematic monitoring", "Mandatory for large-scale special category data processing", "Can be a staff member or external service provider", "Groups of undertakings may appoint a single DPO", "Must be designated based on professional qualities and expert knowledge"]
  },
  {
    article: 38,
    title: "Position of the data protection officer",
    summary: "The DPO must be involved in all data protection matters, supported with resources, given access to data and processing operations, and must not receive instructions regarding their tasks. The DPO cannot be dismissed or penalised for performing their duties and must report to the highest management level.",
    keyPoints: ["Must be involved properly and in a timely manner", "Must be provided with necessary resources", "Must not receive instructions regarding task performance", "Cannot be dismissed or penalised for performing duties", "Reports directly to highest management level", "Data subjects may contact DPO on all related matters"]
  },
  {
    article: 39,
    title: "Tasks of the data protection officer",
    summary: "The DPO must: inform and advise on data protection obligations, monitor compliance, provide advice on DPIAs, cooperate with the supervisory authority, and act as contact point for the supervisory authority. The DPO must have regard to the risk associated with processing operations.",
    keyPoints: ["Inform and advise controller/processor and employees", "Monitor compliance with GDPR and other data protection laws", "Advise on and monitor DPIAs", "Cooperate with supervisory authority", "Act as contact point for supervisory authority", "Regard to risk in prioritising tasks"]
  },
  {
    article: 44,
    title: "General principle for transfers",
    summary: "Any transfer of personal data to a third country or international organisation may only take place if the controller and processor comply with the conditions in Chapter V (Articles 44-49). All provisions must be applied to ensure the level of protection is not undermined.",
    keyPoints: ["Transfers only under Chapter V conditions", "Level of protection must not be undermined", "Applies to onward transfers as well", "Conditions must be met by both controller and processor"]
  },
  {
    article: 45,
    title: "Transfers on the basis of an adequacy decision",
    summary: "The European Commission may determine that a third country ensures an adequate level of protection. Transfers to such countries do not require specific authorisation. The Commission assesses: rule of law, human rights, legislation, supervisory authority, and international commitments.",
    keyPoints: ["Commission decides adequacy of third country protection", "No specific authorisation needed for adequate countries", "Assessment includes rule of law, human rights, data protection law", "Must have independent supervisory authority", "Adequacy decisions reviewed at least every four years", "Commission can repeal adequacy decisions"]
  },
  {
    article: 46,
    title: "Transfers subject to appropriate safeguards",
    summary: "Without an adequacy decision, transfers may occur with appropriate safeguards including: binding corporate rules, standard contractual clauses (SCCs), approved codes of conduct, or approved certification mechanisms.",
    keyPoints: ["Standard contractual clauses (SCCs) adopted by Commission", "Binding corporate rules", "Approved codes of conduct with binding commitments", "Approved certification mechanisms", "Ad hoc contractual clauses authorised by supervisory authority", "Data subjects must have enforceable rights and effective remedies"]
  },
  {
    article: 49,
    title: "Derogations for specific situations",
    summary: "Without adequacy or safeguards, transfers may occur based on: explicit consent (after being informed of risks), contract performance, important public interest, legal claims, vital interests, or from a public register. Last resort: compelling legitimate interests for non-repetitive transfers of limited number of data subjects.",
    keyPoints: ["Explicit informed consent", "Necessary for contract performance", "Important reasons of public interest", "Establishment, exercise or defence of legal claims", "Vital interests of data subject", "Transfer from a public register", "Last resort: compelling legitimate interests (limited scope)"]
  },
  {
    article: 77,
    title: "Right to lodge a complaint with a supervisory authority",
    summary: "Every data subject has the right to lodge a complaint with a supervisory authority, in particular in the Member State of their habitual residence, place of work, or place of the alleged infringement. The supervisory authority must inform the complainant of progress and outcome within three months.",
    keyPoints: ["Right to complain to any EU supervisory authority", "Particularly in habitual residence, workplace, or place of infringement", "Authority must inform of progress within three months", "Without prejudice to other administrative or judicial remedies"]
  },
  {
    article: 83,
    title: "General conditions for imposing administrative fines",
    summary: "Supervisory authorities can impose fines up to EUR 10 million or 2% of global annual turnover (whichever is higher) for certain violations, and up to EUR 20 million or 4% of global annual turnover for more serious violations (e.g., breach of basic processing principles, data subject rights, or international transfer rules).",
    keyPoints: ["Tier 1: up to EUR 10M or 2% global turnover (e.g., controller/processor obligations)", "Tier 2: up to EUR 20M or 4% global turnover (e.g., basic principles, consent, data subject rights, transfers)", "Fines must be effective, proportionate and dissuasive", "Factors: nature, gravity, duration, intentional/negligent, mitigation, history, cooperation", "Non-compliance with supervisory authority order: Tier 2 fines", "Member States set rules for fines on public authorities"]
  },
];
