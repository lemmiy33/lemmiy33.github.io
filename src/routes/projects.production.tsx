import { createFileRoute } from "@tanstack/react-router";
import { ExperiencePage } from "@/components/ExperiencePage";
import { production } from "@/lib/experience";
import cameraImg from "@/assets/production-camera.jpg";
import briefingImg from "@/assets/production-briefing.jpg";

const title = "Film Production, Grip & DIT — Alim Nasrudin";
const desc =
  "Professional production experience: grip and camera support for TVS broadcasts and DIT data integrity work in Kuching, Sarawak.";

export const Route = createFileRoute("/projects/production")({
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
  component: ProductionPage,
});

function ProductionPage() {
  return (
    <ExperiencePage
      code="DIT / 02"
      title="Film Production, Grip & DIT"
      intro="Professional experience on broadcast and commercial film sets in Kuching, Sarawak (2021 – 2024)."
      items={production}
      images={[
        { src: cameraImg, alt: "Camera crew filming under arena lighting rigs" },
        { src: briefingImg, alt: "Crew reviewing the shot list beside a lighting truss" },
      ]}
    />
  );
}
