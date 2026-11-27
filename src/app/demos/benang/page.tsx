import type { Metadata } from "next";
import { LookStudio } from "@/demos/benang/components/LookStudio";
import { BASE } from "@/demos/benang/content";

export const metadata: Metadata = {
  title: { absolute: "Benang (Demo) — Try the Look" },
  description:
    "Pick a look, see every piece and change the colours live — a fictional streetwear shop built by Nabilio Studio as a portfolio demonstration.",
  alternates: { canonical: BASE },
};

export default function BenangHome() {
  return <LookStudio />;
}
