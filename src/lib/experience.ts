export type Experience = {
  title: string;
  meta?: string;
  scope?: string;
  focus?: string;
  bullets?: string[];
  credits?: string;
};

export const web3: Experience[] = [
  {
    title: "AI, Machine Learning & Deep Learning",
    bullets: ["Applied AI Model Implementation", "Machine Learning (ML)", "Deep Learning (DL)", "Vector Search Indexing", "Data Preprocessing & Validation"],
  },
  {
    title: "Frontend Engineering",
    bullets: ["Responsive UI/UX Design", "Modern JavaScript/TypeScript", "Component-Based Architecture", "State Management", "RESTful API Integration"],
  },
  {
    title: "Backend & Cloud Architecture",
    bullets: ["Backend API Development & Integration", "Cloud Computing Fundamentals", "MongoDB Atlas (Clustering, Indexing)", "Authentication & Middleware"],
  },
  {
    title: "Data Systems & Technical Operations",
    bullets: ["Digital Asset Ingestion", "Checksum Integrity Verification (MD5, xxHash)", "Broadcast Hardware & Rigging Configuration", "Redundant Storage Architectures", "Metadata Structuring", "Filesystem & Hardware Diagnostics"],
  },
  {
    title: "Web3 & Blockchain",
    bullets: ["Blockchain Explorers (Etherscan, BscScan)", "Smart Contract Security & Allowance Auditing", "Multi-Wallet Management", "Layer-2 Networks"],
  },
  {
    title: "Developer Tools",
    bullets: ["Git", "GitHub", "GitHub Copilot", "VS Code", "Linux/Bash Terminal"],
  },
];

export const production: Experience[] = [
  {
    title: "2nd Assistant Director / Grip / Production Assistant | Anak Kapal 47 (Kuching, Sarawak)",
    meta: "2022 – 2024",
    bullets: [
      "Served as 2nd Assistant Director on Christmas Mirage (TVS 2023), Mamayat (Malaysia MADANI TVC 2023), and Homecoming (TVS Gawai Short Film 2024).",
      "Configured, mounted, and balanced lighting and camera support systems across major broadcast and commercial productions.",
      "Enforced daily on-set safety protocols to safeguard equipment and crew in active production zones.",
      "Supervised end-to-end transport, packing, and location logistics for production equipment fleets.",
    ],
    credits:
      "Homecoming (TVS Gawai Short Film 2024), Perjuangan Kamek (TVS Hari Sarawak 2024), Mamayat (Malaysia MADANI TVC 2023), Christmas Mirage (TVS 2023), Kahwin Kontrak (TVS Telemovie Drama), Adventure of the Lens (TVS Documentary Series), Make It Happen! (TVS Game Show).",
  },
  {
    title: "Production Assistant / Digital Imaging Technician (DIT) | 21 Ways Film (Kuching, Sarawak)",
    meta: "2021",
    bullets: [
      "Implemented live footage data offloading, checksum integrity verification (MD5/hash check), and redundant multi-drive backups on location.",
      "Tagged footage with standardized metadata schemas to ensure frictionless asset handoff to post-production teams.",
      "Diagnosed and resolved technical file corruption, drive formatting errors, and peripheral connectivity issues on set.",
    ],
  },
];

export const environmental: Experience[] = [
  {
    title: "Integrated Shoreline Management Plan (ISMP) | Sarikei – Limbang (2025)",
    meta: "Client / Agency: Jabatan Pengairan dan Saliran (JPS) Malaysia",
    scope:
      "Executed field reconnaissance surveys and ground-truth site documentation to support shoreline management and erosion control planning along the Sarikei–Limbang coastal corridor.",
    focus: "Baseline field data gathering, coastal terrain mapping, and multi-point visual documentation.",
  },
  {
    title: "Environmental Management Plan (EMP) | Mixed Development (Lot 3472, Block 10, KCLD, Kuching)",
    meta: "Role: Environmental Field Officer | Client: Swasta DUBS Sarawak",
    scope:
      "Monitored on-site environmental compliance, audited site mitigation measures for mixed SOHO/hostel/commercial development, and supported statutory reporting deliverables.",
    focus: "On-site compliance auditing, regulatory reporting (EMP), and mitigation tracking.",
  },
  {
    title: "Environmental Monitoring Report (EMR) | Opencast Mining Project (MEM-B1, Mukah-Balingian) (2021)",
    meta: "Role: Environmental Field Reconnaissance / Photographer | Client: Sri Datai Mining Sdn Bhd",
    scope:
      "Executed scheduled environmental field inspections, audited mitigation controls, and compiled visual verification logs for statutory monitoring submissions.",
    focus: "Scheduled audit protocols, regulatory compliance logging (EMR), and photographic verification.",
  },
  {
    title: "Feasibility Study | Proposed Sut Nikal Dam, Kapit Division (2019 – 2021)",
    meta: "Role: Field Reconnaissance Surveyor / Photographer | Client: JBALB Sarawak",
    scope:
      "Supported catchment area reconnaissance, documented terrain and riverine baseline features, and assisted technical survey personnel in remote interior conditions.",
    focus: "Remote terrain field surveys, hydrology baseline recording, and technical data collection.",
  },
  {
    title: "BC3MW2 Coal Mine | Mukah (2020)",
    meta: "Role: Field Reconnaissance Surveyor / Photographer | Client: DID / JPS Sarawak",
    scope:
      "Carried out field reconnaissance and photographic inspection of drainage, hydrology, and perimeter conditions surrounding active mine parcels.",
    focus: "Hydrological observation, runoff inspection, and site integrity documentation.",
  },
  {
    title: "Environmental Monitoring Report (EMR) | BEM Coal Mining Operation (ML/1/2016/10D, Ulu Balingian) (2019)",
    meta: "Role: Environmental Field Reconnaissance Surveyor / Photographer | Client: Sri Datai Mining Sdn Bhd",
    scope:
      "Conducted on-site environmental monitoring surveys and photographic tracking of mining runoff and site rehabilitation areas.",
    focus: "Environmental monitoring, statutory reporting, and visual rehabilitation tracking.",
  },
];

export const socioeconomic: Experience[] = [
  {
    title: "Socio-Economic Survey (SES) | Kajian Jambatan Labuan – Sabah",
    meta: "Role: Enumerator / Field Reconnaissance Surveyor / Photographer",
    scope:
      "Administered quantitative socioeconomic survey instruments to community stakeholders, conducted systematic ground reconnaissance, and documented field conditions via technical photography.",
    focus: "Primary demographic data gathering, stakeholder enumeration, and data validation.",
  },
  {
    title: "Social Impact Assessment (SIA) | Redevelopment of Bukit Assek, Sibu (2021 – 2023)",
    meta: "Role: Field Reconnaissance Surveyor / Photographer | Client: LCDA / PELITA",
    scope:
      "Conducted baseline field assessments, community layout verification, and structured photographic surveys to assess social impacts for the urban redevelopment master plan.",
    focus: "Spatial ground verification, urban baseline data collection, and impact assessment support.",
  },
  {
    title: "Resettlement of Kampung Dato | Sibu, Sarawak (2017 – 2018)",
    meta: "Role: Field Reconnaissance Surveyor / Photographer | Client: LCDA / PELITA",
    scope:
      "Documented household relocations, surveyed target settlement zones, and cataloged physical site developments through comprehensive photographic records.",
    focus: "Longitudinal survey documentation, demographic tracking, and field asset cataloging.",
  },
];
