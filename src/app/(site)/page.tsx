import type { Metadata } from "next";
import { JourneyHome } from "@/components/immersive/JourneyHome";
import { JsonLd } from "@/components/seo/JsonLd";
import { siteConfig } from "@/config/site";
import { businessSchema, websiteSchema } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: { absolute: `${siteConfig.name} — Web Design & Development in Malaysia` },
  description:
    "Nabilio Studio is a Malaysia-based web developer creating professional, mobile-friendly business websites for SMEs — landing pages, company profile websites, redesigns and ongoing website support.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={businessSchema()} />
      <JsonLd data={websiteSchema()} />
      <JourneyHome />
    </>
  );
}
