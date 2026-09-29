import { createFileRoute } from "@tanstack/react-router";
import { ExperiencePage } from "@/components/ExperiencePage";
import { socioeconomic } from "@/lib/experience";

const title = "Socioeconomic & Social Impact Surveys — Alim Nasrudin";
const desc =
  "SES, SIA and resettlement surveys in Sabah and Sarawak: stakeholder enumeration, baseline assessments and photographic documentation.";

export const Route = createFileRoute("/projects/socioeconomic")({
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
  component: SocioPage,
});

function SocioPage() {
  return (
    <ExperiencePage
      code="SIA / 04"
      title="Socioeconomic & Social Impact Surveys"
      intro="Community-facing survey work: socioeconomic enumeration, social impact assessment and resettlement documentation (2017 – 2023)."
      items={socioeconomic}
    />
  );
}
