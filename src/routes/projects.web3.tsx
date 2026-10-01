import { createFileRoute } from "@tanstack/react-router";
import { ExperiencePage } from "@/components/ExperiencePage";
import { web3 } from "@/lib/experience";

const title = "Technical Skills — Alim Nasrudin";
const desc =
  "Technical skills across AI, frontend, backend & cloud, data systems, Web3 and developer tools.";

export const Route = createFileRoute("/projects/web3")({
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
  component: Web3Page,
});

function Web3Page() {
  return (
    <ExperiencePage
      code="AI / 01"
      title="Technical Skills"
      intro="AI, full-stack, data operations and Web3 skills."
      items={web3}
    />
  );
}
