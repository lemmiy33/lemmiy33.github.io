import { createFileRoute } from "@tanstack/react-router";
import { ExperiencePage } from "@/components/ExperiencePage";
import { environmental } from "@/lib/experience";

const title = "Environmental Monitoring & Compliance — Alim Nasrudin";
const desc =
  "Shoreline, dam, mining and development projects: field reconnaissance, EMP/EMR compliance and hydrology surveys in Sarawak.";

export const Route = createFileRoute("/projects/environmental")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: desc },
      { property: "og:title", content: title },
      { property: "og:description", content: desc },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: EnvPage,
});

function EnvPage() {
  return (
    <ExperiencePage
      code="ENV / 03"
      title="Environmental Monitoring & Compliance"
      intro="Environmental and socioeconomic consultancy work: field reconnaissance, compliance auditing and statutory monitoring across Sarawak (2019 – 2025)."
      items={environmental}
    />
  );
}
