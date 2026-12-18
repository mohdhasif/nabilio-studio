import { ModelScene } from "@/components/interactive/ModelScene";
import { GeometricMark } from "@/components/brand/GeometricMark";
import { FadeIn } from "@/components/motion/FadeIn";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";

type PageHeroProps = {
  eyebrow: string;
  title: React.ReactNode;
  description: React.ReactNode;
  children?: React.ReactNode;
};

/** Navy introduction band used at the top of inner pages. */
export function PageHero({ eyebrow, title, description, children }: PageHeroProps) {
  const variant = eyebrow === "Services" ? "services" : eyebrow === "Portfolio" ? "portfolio" : eyebrow === "Contact" ? "contact" : "about";
  return (
    <section className="relative isolate overflow-hidden bg-navy text-soft-white">
      <GeometricMark className="absolute -top-20 -right-48 -z-10 size-140 text-gold/12 sm:-right-24" />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 -z-10 h-px bg-linear-to-r from-transparent via-gold/40 to-transparent"
      />
      <Container className="model-intro-grid pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
        <div className="max-w-3xl">
          <FadeIn>
            <Eyebrow onDark>{eyebrow}</Eyebrow>
          </FadeIn>
          <FadeIn delay={0.08}>
            <h1 className="mt-6 text-h1 font-bold">{title}</h1>
          </FadeIn>
          <FadeIn delay={0.16}>
            <p className="mt-6 max-w-2xl text-lead text-on-navy-muted">{description}</p>
          </FadeIn>
          {children && <FadeIn delay={0.24}>{children}</FadeIn>}
        </div>
        <ModelScene kind={variant} label={`Interactive 3D illustration — ${eyebrow}`} className="model-dark" />
      </Container>
    </section>
  );
}
