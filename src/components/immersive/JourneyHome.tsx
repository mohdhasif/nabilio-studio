import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, MessageCircle } from "lucide-react";
import { StudioJourney } from "./StudioJourney";
import { ButtonLink } from "@/components/ui/Button";
import { services } from "@/content/services";
import { conceptProjects } from "@/content/portfolio";
import { processSteps } from "@/content/process";
import { whatsappLink } from "@/config/site";
import type { ReactNode } from "react";

function Room({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return (
    <section id={id} data-journey-chapter className="journey-section" aria-labelledby={`${id}-heading`}>
      <div className="journey-copy">
        <p className="journey-kicker"><span />{label}</p>
        {children}
      </div>
    </section>
  );
}

export function JourneyHome() {
  const wa = whatsappLink();
  return (
    <StudioJourney>
      <Room id="entrance" label="Web Design & Development · Malaysia">
        <h1 id="entrance-heading" className="journey-title">Professional websites.<br/><em>Lasting impressions.</em></h1>
        <p className="journey-lead">We design and develop modern, responsive websites that help Malaysian businesses build credibility, showcase their services, and connect with more customers.</p>
        <div className="journey-actions">
          <ButtonLink href="#services" size="lg">Explore our studio <ArrowDown size={17} aria-hidden /></ButtonLink>
          <ButtonLink href="/portfolio" size="lg" variant="outlineLight">View our work <ArrowUpRight size={16} aria-hidden /></ButtonLink>
        </div>
        <p className="journey-scroll-hint"><ArrowDown size={15} aria-hidden /> Scroll to explore the 3D studio</p>
      </Room>
      <Room id="studio" label="About the studio">
        <h2 id="studio-heading" className="journey-heading">A boutique studio.<br/><em>Built on solid foundations.</em></h2>
        <p className="journey-lead">Nabilio Studio helps small and medium-sized businesses present themselves professionally online — with thoughtfully designed, properly built websites.</p>
        <ul className="journey-benefits">
          {["Malaysia-based, independent studio","Solid technical background in PHP, Laravel and MySQL","Work directly with the developer","Clean, maintainable code","Transparent scope and communication","Mobile-first, SEO-ready websites","Ongoing support after launch"].map(s=><li key={s}><Check size={15} aria-hidden />{s}</li>)}
        </ul>
        <ButtonLink href="/about" variant="outlineLight">About Nabilio <ArrowRight size={15} aria-hidden /></ButtonLink>
      </Room>
      <Room id="services" label="Services">
        <h2 id="services-heading" className="journey-heading">Designed around<br/><em>your business.</em></h2>
        <p className="journey-lead">Clear starting prices, with scope tailored to your needs.</p>
        <div className="journey-list">
          {services.map(s=><Link className="journey-list-item" key={s.slug} href={`/services#${s.slug}`}>
            <s.icon size={22} aria-hidden /><span><strong>{s.title}</strong><small>From {s.pricing.from}{s.pricing.unit?" "+s.pricing.unit:""}</small></span><ArrowUpRight size={17} aria-hidden />
          </Link>)}
        </div>
        <ButtonLink href="/services" variant="outlineLight">Explore all services <ArrowRight size={15} aria-hidden /></ButtonLink>
      </Room>
      <Room id="work" label="Selected work">
        <h2 id="work-heading" className="journey-heading">An evolving<br/><em>digital gallery.</em></h2>
        <p className="journey-lead">Concept websites across industries, built to demonstrate our design and development approach.</p>
        <div className="journey-projects">
          {conceptProjects.map(p=><Link className="journey-project" key={p.slug} href={p.demoUrl||"/portfolio"}><p.icon size={20} aria-hidden/><span><strong>{p.title}</strong><small>{p.category}</small></span><ArrowUpRight size={15} aria-hidden/></Link>)}
        </div>
        <p className="journey-note">Concept demonstrations only — not actual client projects.</p>
        <ButtonLink href="/portfolio" variant="outlineLight">Full portfolio <ArrowRight size={15} aria-hidden /></ButtonLink>
      </Room>
      <Room id="process" label="How we work">
        <h2 id="process-heading" className="journey-heading">From first idea<br/><em>to launch.</em></h2>
        <ol className="journey-process">
          {processSteps.map((p,i)=><li key={p.title}><span>{String(i+1).padStart(2,"0")}</span><div><strong>{p.title}</strong><p>{p.description}</p></div></li>)}
        </ol>
      </Room>
      <Room id="contact" label="Start a project">
        <h2 id="contact-heading" className="journey-title">Let’s build<br/><em>your next website.</em></h2>
        <p className="journey-lead">Tell us about your business and what you need. We will get back to you with clear next steps — no obligation.</p>
        <div className="journey-actions">
          <ButtonLink href="/contact" size="lg">Start a project <ArrowUpRight size={17} aria-hidden /></ButtonLink>
          {wa&&<ButtonLink href={wa} variant="outlineLight" size="lg"><MessageCircle size={18} aria-hidden /> WhatsApp</ButtonLink>}
        </div>
      </Room>
    </StudioJourney>
  );
}
