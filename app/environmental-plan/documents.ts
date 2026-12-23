export type EnvDocument = {
  id: string;
  title: string;
  issuer: string;
  date: string;
  reference: string;
  pages: number;
  description: string;
  file: string;
};

export const environmentalDocuments: EnvDocument[] = [
  {
    id: "environmental-clearance",
    title: "Environmental Clearance",
    issuer: "SEIAA Maharashtra",
    date: "19 August 2024",
    reference: "EC24B038MH190853",
    pages: 9,
    description:
      "Environmental Clearance under the EIA Notification 2006 for the residential cum commercial development at Plot No. 90, Sector 11, Kharghar.",
    file: "/environmental/Environmental-Clearance-EC24B038MH190853.pdf",
  },
  {
    id: "consent-to-establish",
    title: "Consent to Establish",
    issuer: "Maharashtra Pollution Control Board",
    date: "28 September 2024",
    reference: "MPCB-CONSENT-0000196939",
    pages: 9,
    description:
      "Consent under the Water and Air Acts covering sewage treatment, solid waste, DG set and construction-phase conditions.",
    file: "/environmental/MPCB-Consent-to-Establish.pdf",
  },
  {
    id: "form-v",
    title: "Environmental Statement (Form V)",
    issuer: "Maharashtra Pollution Control Board",
    date: "21 May 2025",
    reference: "FY ending 31 March 2025",
    pages: 4,
    description:
      "Annual environmental audit report covering water consumption, effluent, solid waste and fuel use.",
    file: "/environmental/Form-V-Environmental-Statement-FY2024-25.pdf",
  },
  {
    id: "compliance-report",
    title: "Half-Yearly Compliance Report",
    issuer: "Escaso Ventures",
    date: "December 2026",
    reference: "EC24B038MH190853",
    pages: 92,
    description:
      "Point-wise compliance status against each Environmental Clearance condition, with monitoring reports and annexures.",
    file: "/environmental/Half-Yearly-Compliance-Report-December-2026.pdf",
  },
];
