import type { Metadata } from "next";
import "@/styles/wearables.css";
import Showcase from "@/components/showcase/Showcase";
import { smartDevices } from "@/lib/smart-devices";
import JsonLd from "@/components/site/JsonLd";
import { pageMetadata } from "@/lib/metadata";
import { pageGraph } from "@/lib/schema";
import { site } from "@/lib/site";

const seo = {
  title: `Smart Devices — ${site.name}`,
  description:
    "AI Health Insights, Smart Scale, Smart Bottle and Smart Robots — connected devices that feed CAIPO for healthier, calmer, more productive days.",
  path: "/smart-devices",
} as const;

export const metadata: Metadata = pageMetadata({
  ...seo,
  socialDescription:
    "AI Health Insights, Smart Scale, Smart Bottle and Smart Robots — connected devices that feed CAIPO and MoodChanger.ai.",
});

export default function SmartDevicesPage() {
  return (
    <>
      <JsonLd data={pageGraph({ ...seo, items: smartDevices })} />
      <div className="page-wear">
        <Showcase
          items={smartDevices}
          heading="Smart Devices"
          noun="smart device"
          nounPlural="All smart devices"
          ariaLabel="Smart Devices showcase"
          detailLabel="Smart device details"
        />
      </div>
    </>
  );
}
