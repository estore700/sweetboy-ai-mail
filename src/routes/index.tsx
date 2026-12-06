import { createFileRoute } from "@tanstack/react-router";
import { SweetboyLandingPage } from "@/components/sweetboy-landing-page";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "SweetBoy — Business Email, Reimagined" },
      {
        name: "description",
        content:
          "Discover SweetBoy, a professional business email service hosted within the SweetBoy platform.",
      },
      { property: "og:title", content: "SweetBoy — Business Email, Reimagined" },
      {
        property: "og:description",
        content:
          "A professional business mailbox with multiple mailbox management, Team Inbox, contacts, folders, attachments, and Private Vault.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "SweetBoy",
          applicationCategory: "CommunicationApplication",
          description:
            "A professional business email service hosted within the SweetBoy platform.",
          url: "/",
        }),
      },
    ],
  }),
});

function Index() {
  return <SweetboyLandingPage />;
}
