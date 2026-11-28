import type { Metadata } from "next";
import "@/styles/wearables.css";
import Showcase from "@/components/showcase/Showcase";
import { wearables } from "@/lib/wearables";
import JsonLd from "@/components/site/JsonLd";
import { pageMetadata } from "@/lib/metadata";
import { pageGraph } from "@/lib/schema";
import { site } from "@/lib/site";

const seo = {
  title: `Wearables — ${site.name}`,
  description:
    "Twelve AI-connected wearables — smart glasses, EEG hardware, rings, insoles, exoskeletons and more — each paired with CAIPO for real-time insight into focus, recovery and wellbeing.",
  path: "/wearables",
} as const;

export const metadata: Metadata = pageMetadata({
  ...seo,
  socialDescription:
    "Smart glasses, EEG hardware, rings, insoles, exoskeletons and more — each paired with CAIPO for real-time insight into focus, recovery and wellbeing.",
});

export default function WearablesPage() {
  return (
    <>
      <JsonLd data={pageGraph({ ...seo, items: wearables })} />
      <div className="page-wear">
        <Showcase
          items={wearables}
          heading="Wearables"
          noun="wearable"
          nounPlural="All wearables"
          ariaLabel="Wearables showcase"
          detailLabel="Wearable details"
        />
      </div>
    </>
  );
}
