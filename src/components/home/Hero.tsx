import { ArrowRight, Check } from "lucide-react";
import { StudioScene } from "./StudioScene";
import { FadeIn } from "@/components/motion/FadeIn";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";

const assurances = ["Mobile-first & responsive", "SEO-ready foundations", "Clear, direct communication"];

export function Hero() {
  return (
    <section className="studio-hero relative isolate overflow-hidden bg-navy text-soft-white">
      <div className="studio-hero-atmosphere" aria-hidden />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 -z-10 h-px bg-linear-to-r from-transparent via-gold/40 to-transparent"
      />

      <Container className="studio-hero-layout pt-12 pb-14 sm:pt-16 sm:pb-20 lg:min-h-[calc(100svh-5rem)] lg:pt-16 lg:pb-20">
          <FadeIn className="studio-hero-copy">
            <Eyebrow onDark>
              Web Design &amp; Development<span className="hidden sm:inline"> · Malaysia</span>
            </Eyebrow>
          </FadeIn>
          <FadeIn delay={0.08} className="studio-hero-copy">
            <h1 className="mt-6 font-bold studio-hero-title">
              Professional Websites. <span className="text-gold">Lasting Impressions.</span>
            </h1>
          </FadeIn>
          <FadeIn delay={0.2} className="studio-scene-wrap relative mx-auto w-full max-w-xl lg:max-w-none">
            <StudioScene />
          </FadeIn>
          <FadeIn delay={0.16} className="studio-hero-copy">
            <p className="mt-6 max-w-xl text-lead text-on-navy-muted">
              We design and develop modern, responsive websites that help Malaysian businesses build credibility,
              showcase their services, and connect with more customers.
            </p>
          </FadeIn>
          <FadeIn delay={0.24} className="studio-hero-copy mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
            <ButtonLink href="/services" size="lg">
              Explore Our Services
              <ArrowRight
                className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
                aria-hidden
              />
            </ButtonLink>
            <ButtonLink href="/portfolio" size="lg" variant="outlineLight">
              View Our Work
            </ButtonLink>
          </FadeIn>
          <FadeIn delay={0.32} className="studio-hero-copy">
            <ul className="mt-12 flex flex-col gap-3 text-sm text-on-navy-muted sm:flex-row sm:flex-wrap sm:gap-x-8">
              {assurances.map((a) => (
                <li key={a} className="flex items-center gap-2.5">
                  <Check className="size-4 text-gold" aria-hidden />
                  {a}
                </li>
              ))}
            </ul>
          </FadeIn>

      </Container>
    </section>
  );
}
