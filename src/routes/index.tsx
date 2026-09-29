import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Alim Nasrudin — Full-Stack & Applied AI Developer" },
      {
        name: "description",
        content:
          "Portfolio of Alim Nasrudin: machine learning, modern frontend, and rigorous field data operations.",
      },
      { property: "og:title", content: "Alim Nasrudin — Full-Stack & Applied AI Developer" },
      {
        property: "og:description",
        content:
          "Selected projects across applied AI, environmental surveys, and data integrity systems.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const categories = ["All", "Full-Stack & AI", "Environmental & SIA", "DIT & Systems"] as const;
type Category = (typeof categories)[number];

const projects = [
  {
    code: "AI / 01",
    category: "Full-Stack & AI" as Category,
    title: "AI Predictive & Vector Pipeline",
    org: "CENTEXS / Industry Tech",
    lines: [
      "Frontend: Next.js responsive UI",
      "Backend: FastAPI + MongoDB Atlas",
      "ML: Vector search indexing",
    ],
    tags: ["#NextJS", "#MongoDB", "#PyTorch"],
  },
  {
    code: "DIT / 02",
    category: "DIT & Systems" as Category,
    title: "Checksum Ingestion & Asset Archival",
    org: "21 Ways Film (2021)",
    lines: [
      "MD5/xxHash checksum validation",
      "Zero-loss redundant multi-targets",
      "Filesystem corruption recovery",
    ],
    tags: ["#DataIntegrity", "#DIT", "#Storage"],
  },
  ...[
    {
      code: "ISMP",
      title: "Integrated Shoreline Management Plan — Sarikei–Limbang",
      org: "JPS Malaysia (2025) · Field Reconnaissance",
      lines: [
        "Field reconnaissance & ground-truth documentation for shoreline and erosion control planning",
        "Baseline field data gathering",
        "Coastal terrain mapping & multi-point visual documentation",
      ],
      tags: ["#Shoreline", "#FieldSurvey", "#Mapping"],
    },
    {
      code: "SES",
      title: "Socio-Economic Survey — Kajian Jambatan Labuan–Sabah",
      org: "Enumerator / Field Reconnaissance Surveyor / Photographer",
      lines: [
        "Quantitative socioeconomic surveys with community stakeholders",
        "Systematic ground reconnaissance & technical photography",
        "Demographic data gathering, enumeration & validation",
      ],
      tags: ["#SES", "#Enumeration", "#DataValidation"],
    },
    {
      code: "EMP",
      title: "Environmental Management Plan — Mixed Development, KCLD Kuching",
      org: "Swasta DUBS Sarawak · Environmental Field Officer",
      lines: [
        "On-site environmental compliance monitoring (Lot 3472, Block 10)",
        "Audited mitigation for SOHO/hostel/commercial development",
        "Statutory EMP reporting & mitigation tracking",
      ],
      tags: ["#EMP", "#Compliance", "#Audit"],
    },
    {
      code: "SIA",
      title: "Social Impact Assessment — Bukit Assek Redevelopment, Sibu",
      org: "LCDA / PELITA (2021 – 2023) · Surveyor / Photographer",
      lines: [
        "Baseline field assessments & community layout verification",
        "Structured photographic surveys for the master plan",
        "Spatial ground verification & impact assessment support",
      ],
      tags: ["#SIA", "#UrbanPlanning", "#Baseline"],
    },
    {
      code: "EMR",
      title: "Environmental Monitoring Report — Opencast Mine MEM-B1, Mukah-Balingian",
      org: "Sri Datai Mining Sdn Bhd (2021) · Field Reconnaissance / Photographer",
      lines: [
        "Scheduled environmental field inspections",
        "Audited mitigation controls & visual verification logs",
        "Regulatory compliance logging for statutory submissions",
      ],
      tags: ["#EMR", "#Mining", "#Compliance"],
    },
    {
      code: "FS",
      title: "Feasibility Study — Proposed Sut Nikal Dam, Kapit",
      org: "JBALB Sarawak (2019 – 2021) · Surveyor / Photographer",
      lines: [
        "Catchment area reconnaissance in remote interior",
        "Terrain & riverine baseline documentation",
        "Hydrology baseline recording & technical data collection",
      ],
      tags: ["#Hydrology", "#Dam", "#RemoteSurvey"],
    },
    {
      code: "MINE",
      title: "BC3MW2 Coal Mine — Mukah",
      org: "DID / JPS Sarawak (2020) · Surveyor / Photographer",
      lines: [
        "Drainage, hydrology & perimeter inspection around mine parcels",
        "Hydrological observation & runoff inspection",
        "Site integrity documentation",
      ],
      tags: ["#Hydrology", "#Runoff", "#Inspection"],
    },
    {
      code: "EMR",
      title: "Environmental Monitoring Report — BEM Coal Mining, Ulu Balingian",
      org: "Sri Datai Mining Sdn Bhd (2019) · Surveyor / Photographer",
      lines: [
        "On-site monitoring surveys (ML/1/2016/10D)",
        "Photographic tracking of mining runoff & rehabilitation",
        "Statutory reporting & visual rehabilitation tracking",
      ],
      tags: ["#EMR", "#Rehabilitation", "#Monitoring"],
    },
    {
      code: "RES",
      title: "Resettlement of Kampung Dato — Sibu",
      org: "LCDA / PELITA (2017 – 2018) · Surveyor / Photographer",
      lines: [
        "Documented household relocations & surveyed settlement zones",
        "Cataloged physical site developments photographically",
        "Longitudinal documentation & demographic tracking",
      ],
      tags: ["#Resettlement", "#Survey", "#Documentation"],
    },
  ].map((p, i) => ({
    ...p,
    code: `${p.code} / ${String(i + 3).padStart(2, "0")}`,
    category: "Environmental & SIA" as Category,
  })),
];

const navLinks = [
  { label: "Tech & AI", href: "#projects" },
  { label: "Field & Compliance", href: "#projects" },
  { label: "Media & DIT", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

function Index() {
  const [active, setActive] = useState<Category>("All");
  const visible = active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto w-full max-w-5xl px-6 sm:px-10">
        <header className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-7 sm:flex sm:justify-between">
          <span className="label-mono truncate">Alim Nasrudin</span>
          <nav className="hidden gap-7 text-xs text-muted-foreground sm:flex">
            {navLinks.map((l) => (
              <a key={l.label} href={l.href} className="transition-colors hover:text-primary">
                {l.label}
              </a>
            ))}
          </nav>
          <a href="#contact" className="text-xs text-muted-foreground sm:hidden">
            Contact
          </a>
        </header>

        <section className="border-b border-border py-16 sm:py-24">
          <p className="label-mono">Hi, I&apos;m Alim Nasrudin</p>
          <h1 className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-6xl">
            Full-Stack &amp; Applied AI Developer
          </h1>
          <p className="mt-6 max-w-xl text-sm text-muted-foreground">
            Bridging Machine Learning, Modern Frontend, and Rigorous Data Operations
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="rounded-md border border-border px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              Request Technical CV
            </a>
          </div>
        </section>

        <section id="projects" className="border-b border-border py-16">
          <p className="label-mono">Projects / Selected Work</p>
          <h2 className="mt-5 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
            Selected projects
          </h2>

          <div className="mt-7 flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setActive(c)}
                className={
                  "rounded-full px-4 py-1.5 text-xs transition-colors " +
                  (active === c
                    ? "bg-primary text-primary-foreground"
                    : "border border-border text-muted-foreground hover:text-primary")
                }
              >
                {c}
              </button>
            ))}
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {visible.map((p) => (
              <article
                key={p.code}
                className="rounded-lg border border-border bg-card p-4 transition-colors hover:border-primary/50"
              >
                <div className="panel-plate flex h-24 items-center px-5">
                  <span className="font-mono text-lg tracking-[0.15em] text-primary/80">
                    {p.code}
                  </span>
                </div>
                <p className="label-mono mt-5">{p.category}</p>
                <h3 className="mt-2 font-display text-lg font-semibold tracking-tight">
                  {p.title}
                </h3>
                <p className="mt-1 text-xs text-muted-foreground">{p.org}</p>
                <ul className="mt-4 space-y-1.5 text-xs text-muted-foreground">
                  {p.lines.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
                <div className="mt-4 flex flex-wrap gap-3 font-mono text-[0.65rem] text-primary/60">
                  {p.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="py-16">
          <p className="label-mono">02 / Contact</p>
          <h2 className="mt-5 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
            Let&apos;s make something useful.
          </h2>
          <p className="mt-4 max-w-xl text-sm text-muted-foreground">
            Open to thoughtful collaborations in software, applied AI, and systems that serve
            people well.
          </p>
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-2 text-xs text-muted-foreground">
            <a href="mailto:lammly96@gmail.com" className="hover:text-primary">
              lammly96@gmail.com
            </a>
            <span>Kuching, Sarawak</span>
            <a href="tel:+60112131412" className="hover:text-primary">
              +6011-2131-4121
            </a>
          </div>
          <div className="mt-4 flex flex-wrap gap-x-8 gap-y-2 text-xs text-muted-foreground">
            <a href="#" className="hover:text-primary">
              GitHub
            </a>
            <a href="#" className="hover:text-primary">
              LinkedIn
            </a>
            <span>MetaTrader 5 / Web3 Audit Log</span>
          </div>
        </section>

        <footer className="border-t border-border py-8 text-[0.65rem] text-muted-foreground">
          © 2026 Alim Nasrudin. Made with care in Sarawak.
        </footer>
      </div>
    </div>
  );
}
