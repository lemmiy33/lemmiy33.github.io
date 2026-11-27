import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, ArrowDown, Asterisk, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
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

const categories = ["All", "Full-Stack & AI", "Environmental", "SIA", "DIT & Systems"] as const;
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
    category: "Environmental" as Category,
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
    category: "SIA" as Category,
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
  "Full-Stack & AI": [{ heading: "Technical Skills", items: web3 }],
  Environmental: [{ heading: "Environmental Monitoring & Compliance", items: environmental }],
  SIA: [{ heading: "Socioeconomic & Social Impact Surveys", items: socioeconomic }],
  "DIT & Systems": [{ heading: "Film Production, Grip & DIT", items: production }],
};

function Index() {
  const [active, setActive] = useState<Category>("All");
  const visible = active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-inverse text-inverse-foreground">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-5 px-6 py-5 sm:px-10">
          <a href="#" className="text-sm font-extrabold">ALIM NASRUDIN<span className="text-coral">.</span></a>
          <nav className="hidden items-center gap-8 text-xs md:flex" aria-label="Main navigation">
            <a href="#projects" className="hover:text-coral">Selected work</a>
            <a href="#contact" className="hover:text-coral">Contact</a>
          </nav>
          <Button asChild variant="portfolio" size="sm"><a href="#contact">Get in touch <ArrowUpRight /></a></Button>
        </div>
      </header>

      <main>
        <section className="mx-auto max-w-6xl px-6 pb-16 pt-16 sm:px-10 sm:pb-12 sm:pt-16">
          <p className="mb-6 text-sm font-medium text-muted-foreground">Kuching, Sarawak / Software · Data · Production</p>
          <h1 className="max-w-4xl font-display text-4xl font-extrabold leading-[1.1] sm:text-6xl lg:text-7xl">
            Hello, I’m <span className="accent-text">Alim Nasrudin.</span><br />
            AI &amp; Full-Stack<br className="hidden sm:block" /> Trainee.
          </h1>
          <p className="mt-7 max-w-xl text-sm leading-7 text-muted-foreground">Bridging Machine Learning, Modern Frontend, and Rigorous Data Operations</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button asChild variant="portfolio" className="h-11 px-6 text-xs"><a href="#contact">Get in touch <ArrowUpRight /></a></Button>
            <Button asChild variant="outline" className="h-11 rounded-full border-foreground px-6 text-xs"><a href="#projects">View all works <ArrowDown /></a></Button>
          </div>
        </section>

        <div className="discipline-ribbon overflow-hidden border-y border-border py-5" aria-hidden="true">
          <div className="mx-auto flex w-max items-center gap-8 text-sm font-bold sm:text-base">
            {["Applied AI", "Full-Stack", "Environmental", "Social Impact", "Film & DIT", "Applied AI", "Full-Stack"].map((label, i) => <span key={i} className="flex items-center gap-8">{label}<Asterisk className="size-5 text-coral" /></span>)}
          </div>
        </div>

        <section id="projects" className="mx-auto max-w-6xl scroll-mt-8 px-6 py-16 sm:px-10 sm:py-20">
          <div className="grid gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:items-end">
            <div><p className="label-mono mb-3">01 / Selected work</p><h2 className="text-3xl font-extrabold sm:text-4xl">Projects &amp;<br />experience.</h2></div>
            <div className="flex flex-wrap gap-2 md:justify-end" role="group" aria-label="Project categories">
              {categories.map((c) => <Button key={c} onClick={() => setActive(c)} aria-pressed={active === c} variant={active === c ? "default" : "outline"} size="sm" className="rounded-full text-xs">{c}</Button>)}
            </div>
          </div>

          <div className="mt-10 grid gap-x-10 gap-y-12 md:grid-cols-2">
            {visible.map((p) => (
              <article key={p.code} className="min-w-0 border-b border-border pb-7">
                <Link to={p.href} className="group relative block overflow-hidden rounded-sm" aria-label={`View ${p.title.trim()}`}>
                  <img src={p.image} alt={p.imageAlt} loading="lazy" className="aspect-[16/10] w-full object-cover object-[center_40%] transition-transform duration-500 motion-safe:group-hover:scale-105" />
                  <span className="absolute bottom-3 left-3 bg-background px-3 py-1.5 font-mono text-xs">{p.code}</span>
                  <span className="absolute right-3 top-3 flex size-10 items-center justify-center rounded-full bg-[image:var(--gradient-accent)] text-accent-foreground"><ArrowUpRight className="size-5" /></span>
                </Link>
                <p className="label-mono mt-5">{p.category}</p>
                <h3 className="mt-2 text-2xl font-bold leading-tight">{p.title}</h3>
                <p className="mt-2 text-xs text-muted-foreground">{p.org}</p>
                <ul className="mt-4 space-y-2 text-sm leading-6 text-muted-foreground">{p.lines.map((l) => <li key={l}>{l}</li>)}</ul>
                <div className="mt-4 flex flex-wrap gap-3 font-mono text-xs text-muted-foreground">{p.tags.filter((t) => t.trim()).map((t) => <span key={t}>{t}</span>)}</div>
                <Button asChild variant="link" className="mt-4 h-auto p-0 text-xs"><Link to={p.href}>View full details <ArrowUpRight /></Link></Button>
              </article>
            ))}
          </div>
          {active !== "All" && details[active].map((d) => <div key={d.heading} className="mt-14"><h3 className="text-2xl font-bold">{d.heading}</h3><ExperienceList items={d.items} /></div>)}
        </section>

        <section id="contact" className="scroll-mt-8 bg-inverse text-inverse-foreground">
          <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 sm:px-10 sm:py-16 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
            <div className="min-w-0"><p className="label-mono mb-4 text-inverse-muted">02 / Contact</p><h2 className="max-w-xl text-3xl font-bold text-inverse-foreground sm:text-4xl">Let’s make<br />something useful.</h2><p className="mt-5 max-w-lg text-sm leading-6 text-inverse-muted">Open to thoughtful collaborations in software, applied AI, and systems that serve people well.</p></div>
            <Button asChild variant="portfolio" className="h-14 rounded-full px-7"><a href="mailto:lemmiy95@gmail.com">Request Technical CV <ArrowUpRight /></a></Button>
            <div className="flex min-w-0 flex-wrap gap-x-8 gap-y-4 text-sm text-inverse-muted md:col-span-2">
              <a href="mailto:lemmiy95@gmail.com" className="flex items-center gap-2 hover:text-inverse-foreground"><Mail className="size-4" />lemmiy95@gmail.com</a>
              <a href="tel:+60112131412" className="hover:text-inverse-foreground">+6011-2131-4121</a>
              <span>Kuching, Sarawak</span>
            </div>
          </div>
        </section>
      </main>
      <footer className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-6 py-8 text-xs text-muted-foreground sm:px-10 md:flex-row md:items-center">
        <p>© 2026 Alim Nasrudin. Made with care in Sarawak.</p>
        <div className="flex flex-wrap gap-5">
          <a href="https://github.com/lemmiy33" className="flex items-center gap-2 hover:text-foreground"><Github className="size-4" />GitHub — lemmiy33 <ArrowUpRight className="size-3" /></a>
          <a href="https://www.linkedin.com/in/lemmiy" className="flex items-center gap-2 hover:text-foreground"><Linkedin className="size-4" />LinkedIn — lemmiy <ArrowUpRight className="size-3" /></a>
        </div>
      </footer>
    </div>
  );
}
