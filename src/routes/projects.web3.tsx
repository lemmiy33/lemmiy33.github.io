import { createFileRoute } from "@tanstack/react-router";
import { ExperiencePage } from "@/components/ExperiencePage";
import { web3 } from "@/lib/experience";

const title = "Web3, On-Chain & Security — Alim Nasrudin";
const desc =
  "Layer-2 tokenomics forensics, multi-chain settlement architecture, and wallet and contract allowance security.";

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
      title="Web3, On-Chain & Security"
      intro="Hands-on work across Layer-2 gaming economies, multi-chain settlements, and wallet security hygiene."
      items={web3}
    />
  );
}
