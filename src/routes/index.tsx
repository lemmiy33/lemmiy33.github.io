import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import filmSetAsset from "@/assets/film-crew.jpg.asset.json";
import limbangMeetingAsset from "@/assets/limbang-meeting.jpg.asset.json";
import siaSurveyAsset from "@/assets/sia-survey.jpg.asset.json";
import { ExperienceList } from "@/components/ExperiencePage";
import { web3, production, environmental, socioeconomic } from "@/lib/experience";
import codingLaptopAsset from "@/assets/coding-laptop.jpg.asset.json";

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
    title: "AI , Cloud Pipelines & Systems Infrastructure\n",
    org: "CENTEXS / Gamelan Resources",
    lines: [
      "Cloud, Data & AI: MongoDB Atlas cluster deployment, vector search index configuration, and structured metadata schemas.",
      "Systems & Digital Operations: High-integrity data offload pipelines, MD5/xxHash checksum validation, and redundant backup systems (RAID/NAS/Cold storage)",
      "Web3 & Decentralized Tech: Blockchain network transaction analysis, wallet security architecture, and smart contract audit hygiene.",
      "Documentation & Compliance: System compliance auditing, technical reporting, baseline research, and operational process mapping.",
    ],
    tags: ["#NextJS", "#MongoDB", "\n"],
    href: "/projects/web3" as const,
    image: codingLaptopAsset.url,
    imageAlt: "Laptop showing JavaScript code in a code editor",
  },
  {
    code: "DIT / 02",
    category: "DIT & Systems" as Category,
    title: "Film Production, Grip & DIT",
    org: "Anak Kapal 47 (2022 – 2024) · 21 Ways Film (2021)",
    lines: [
      "DIT & Data Integrity: On-set checksum offloads, automated checksum verification, redundant storage management, and clip metadata ingestion.",
      "Camera & Grip: Camera rig setups, grip rigging, and specialized lighting support for TV broadcast productions.",
      "Production Logistics: On-set safety oversight, hardware handling, and mission-critical production gear logistics.",
    ],
    tags: ["#Grip", "#DIT", "#DataIntegrity", "#Broadcast"],
    href: "/projects/production" as const,
    image: filmSetAsset.url,
    imageAlt: "Film crew reviewing a shot on an outdoor location",
  },
  {
    code: "ENV / 03",
    category: "Environmental & SIA" as Category,
    title: "Environmental Monitoring & Compliance",
    org: "JPS · JBALB · Sri Datai Mining · ",
    lines: [
      "Integrated Shoreline Management (ISMP): Sarikei–Limbang shoreline reconnaissance and coastal baseline documentation for JPS Malaysia (2025)",
      "Environmental Management Plans (EMP): Field Officer for mixed development compliance audits, KCLD Kuching.",
      "Mining Compliance (EMR): Opencast environmental audit for MEM-B1 & Ulu Balingian coal concessions (2019, 2021)",
      "Hydrology & Infrastructure: Field feasibility monitoring for Sut Nikal Dam (Kapit) and runoff/hydrology assessments for BC3MW2 Coal Mine (Mukah)",
      "BC3MW2 Coal Mine, Mukah (2020) — hydrology & runoff inspection",
      "EMR BEM Coal Mining, Ulu Balingian (2019)",
    ],
    tags: ["#EMP", "#EMR", "#Hydrology", "#Compliance"],
    href: "/projects/environmental" as const,
    image: limbangMeetingAsset.url,
    imageAlt: "Project briefing at Pejabat Residen Bahagian Limbang",
  },
  {
    code: "SIA / 04",
    category: "Environmental & SIA" as Category,
    title: "Socioeconomic & Social Impact Surveys",
    org: "LCDA / PELITA · MINCO",
    lines: [
      "Infrastructure Feasibility: Field enumerator, socioeconomic surveyor, and site photographer for the Labuan–Sabah Bridge Study",
      "Urban Redevelopment (SIA): Social impact surveys and stakeholder enumeration for the Bukit Assek Redevelopment, Sibu (2021 – 2023)",
      "Community Resettlement: Baseline census, household interviews, and demographic verification for Kampung Dato Resettlement, Sibu (2017 – 2018).",
      "Data Governance: Stakeholder validation, ground-truth demographic analysis, and qualitative field reporting",
    ],
    tags: ["#SIA", "#SES", "#Resettlement", "#Survey"],
    href: "/projects/socioeconomic" as const,
    image: siaSurveyAsset.url,
    imageAlt: "Group photo from a lecture hall session",
  },
];

const details: Record<Exclude<Category, "All">, { heading: string; items: typeof web3 }[]> = {
  "Full-Stack & AI": [{ heading: "AI, Cloud & Web3 Projects", items: web3 }],
  "Environmental & SIA": [
    { heading: "Environmental Monitoring & Compliance", items: environmental },
    { heading: "Socioeconomic & Social Impact Surveys", items: socioeconomic },
  ],
  "DIT & Systems": [{ heading: "Film Production, Grip & DIT", items: production }],
};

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
          <p className="label-mono !text-2xl sm:!text-3xl">Hi, I&apos;m Alim Nasrudin</p>
          <h1 className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-6xl">
            AI &amp; Full-Stack Trainee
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
          <p className="label-mono !text-2xl sm:!text-3xl">Projects / Selected Work</p>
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
                {"image" in p && p.image ? (
                  <div className="relative h-48 overflow-hidden rounded-md border border-border">
                    <img
                      src={p.image}
                      alt={"imageAlt" in p ? p.imageAlt : ""}
                      loading="lazy"
                      className="h-full w-full object-cover object-[center_40%]"
                    />
                    <span className="absolute bottom-2 left-3 rounded bg-background/80 px-2 py-0.5 font-mono text-sm tracking-[0.15em] text-primary">
                      {p.code}
                    </span>
                  </div>
                ) : (
                  <div className="panel-plate flex h-24 items-center px-5">
                    <span className="font-mono text-lg tracking-[0.15em] text-primary/80">
                      {p.code}
                    </span>
                  </div>
                )}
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
                {"href" in p && p.href && (
                  <Link
                    to={p.href}
                    className="mt-5 inline-block font-mono text-xs text-primary hover:underline"
                  >
                    View full details →
                  </Link>
                )}
              </article>
            ))}
          </div>

          {active !== "All" &&
            details[active].map((d) => (
              <div key={d.heading} className="mt-12">
                <h3 className="font-display text-xl font-semibold tracking-tight">{d.heading}</h3>
                <ExperienceList items={d.items} />
              </div>
            ))}
        </section>

        <section id="contact" className="py-16">
          <p className="label-mono !text-2xl sm:!text-3xl">02 / Contact</p>
          <h2 className="mt-5 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
            Let&apos;s make something useful.
          </h2>
          <p className="mt-4 max-w-xl text-sm text-muted-foreground">
            Open to thoughtful collaborations in software, applied AI, and systems that serve
            people well.
          </p>
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-2 text-xs text-muted-foreground">
            <a href="mailto:lemmiy95@gmail.com" className="hover:text-primary">
              lemmiy95@gmail.com
            </a>
            <span>Kuching, Sarawak</span>
            <a href="tel:+60112131412" className="hover:text-primary">
              +6011-2131-4121
            </a>
          </div>
          <div className="mt-4 flex flex-wrap gap-x-8 gap-y-2 text-xs text-muted-foreground">
            <a href="#" className="hover:text-primary">
              GitHub - https://github.com/lemmiy33
            </a>
            <a href="#" className="hover:text-primary">
              LinkedIn - https://www.linkedin.com/in/lemmiy
            </a>
            <span>{"\n"}</span>
          </div>
        </section>

        <footer className="border-t border-border py-8 text-[0.65rem] text-muted-foreground">
          © 2026 Alim Nasrudin. Made with care in Sarawak.
        </footer>
      </div>
    </div>
  );
}
