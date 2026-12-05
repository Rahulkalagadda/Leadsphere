import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, ArrowUpRight, ArrowUp, Check, ExternalLink, Linkedin, Mail, MapPin, Menu, Phone, Send, Workflow, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FaqAccordion } from "@/components/FaqAccordion";
import { LeadSphereScene } from "@/components/LeadSphereScene";
import { MobileNavDrawer, type MobileNavItem } from "@/components/SiteHeader";
import { ThemeToggle } from "@/components/ThemeToggle";
import { WhatsAppIcon } from "@/components/WhatsAppCta";
import {
  caseHighlights,
  companyMission,
  processSteps,
  services,
  valuePropositions,
  WHATSAPP_URL,
  whyPartnerPoints,
} from "@/data/leadsphere";


const nav = [
  ["Home", "#home"],
  ["About", "/about"],
  ["Services", "/services"],
  ["Portfolio", "/portfolio"],
  ["Process", "/process"],
  ["Contact", "/contact"],
] as const;

function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <a href="#home" className={`logo-lockup ${inverted ? "logo-inverted" : ""}`} aria-label="LeadSphere Solutions, back to top">
      <img
        src="/images/leadsphere-logo.jpg"
        alt="LeadSphere Solutions Logo"
        className="site-logo-img"
        width={36}
        height={36}
      />
      <span>
        Lead<span className="logo-weight">Sphere</span>
      </span>
    </a>
  );
}

function ArrowLabel({ children }: { children: React.ReactNode }) { return <>{children}<ArrowUpRight className="button-arrow" size={17} aria-hidden="true" /></>; }

function SectionHeading({ eyebrow, title, accent, description, light = false }: { eyebrow: string; title: string; accent?: string; description?: string; light?: boolean }) {
  return <div className={`section-heading reveal ${light ? "section-heading-light" : ""}`}><div className="eyebrow"><span className="eyebrow-line" />{eyebrow}</div><h2>{title}{accent && <><br /><span>{accent}</span></>}</h2>{description && <p>{description}</p>}</div>;
}

function Navbar({ onContact }: { onContact: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const closeMenu = useCallback(() => setOpen(false), []);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      const first = visible[0];
      if (first) setActive(first.target.id);
    }, { rootMargin: "-25% 0px -55% 0px", threshold: [0, 0.1, 0.3] });
    nav.forEach(([, href]) => {
      if (!href.startsWith("#")) return;
      const section = document.getElementById(href.slice(1));
      if (section) observer.observe(section);
    });
    return () => { window.removeEventListener("scroll", onScroll); observer.disconnect(); };
  }, []);
  const mobileItems: MobileNavItem[] = nav.map(([label, href]) => ({
    label,
    href,
    active: href.startsWith("#") && active === href.slice(1),
  }));
  return (
    <header className={`site-header ${scrolled || open ? "site-header-scrolled" : ""}`}>
      <div className="container nav-inner">
        <Logo />
        <nav className="desktop-nav" aria-label="Main navigation">
          {nav.map(([label, href]) =>
            href.startsWith("/") ? (
              <Link key={label} className="nav-link" to={href}>
                {label}
              </Link>
            ) : (
              <a
                key={label}
                className={`nav-link ${active === href.slice(1) ? "nav-link-active" : ""}`}
                href={href}
              >
                {label}
              </a>
            ),
          )}
        </nav>
        <div className="nav-actions">
          <ThemeToggle />
          <Button variant="brand" className="nav-cta" onClick={onContact}>
            <ArrowLabel>Book a Strategy Call</ArrowLabel>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className={`menu-toggle ${open ? "menu-toggle-open" : ""}`}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav-drawer"
            onClick={() => setOpen((prev) => !prev)}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>
      <MobileNavDrawer open={open} onClose={closeMenu} items={mobileItems} onContact={onContact} />
    </header>
  );
}

const heroPillarStyles = [
  { posClass: "float-card-a", iconClass: "float-icon-blue", shortTitle: "IT Solutions" },
  { posClass: "float-card-b", iconClass: "float-icon-violet", shortTitle: "HR Consulting" },
  { posClass: "float-card-c", iconClass: "float-icon-green", shortTitle: "Learning & Dev" },
  { posClass: "float-card-d", iconClass: "float-icon-cyan", shortTitle: "Business Consulting" },
] as const;

function Hero({ onContact }: { onContact: () => void }) {
  const reduced = useReducedMotion();
  return (
    <section id="home" className="hero">
      <div className="hero-grid" />
      <div className="hero-aura" />
      <div className="container hero-layout">
        <div className="hero-copy">
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="hero-badge"
          >
            <span className="badge-pulse" />
            IT SOLUTIONS <span className="badge-dot">•</span> HR CONSULTING{" "}
            <span className="badge-dot">•</span> L&amp;D <span className="badge-dot">•</span>{" "}
            BUSINESS CONSULTING
          </motion.div>
          <motion.h1
            initial={reduced ? false : { opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            Your Digital &amp;
            <br />
            AI Transformation
            <br />
            <span className="gradient-text">Partner.</span>
          </motion.h1>
          <motion.p
            initial={reduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="hero-description"
          >
            LeadSphere Solutions partners with corporates to bridge operational gaps across IT, HR,
            Marketing, and Learning &amp; Development — enabling people and technology to thrive
            together.
          </motion.p>
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="hero-actions"
          >
            <Button variant="brand" className="button-large" onClick={onContact}>
              <ArrowLabel>Start Your Transformation</ArrowLabel>
            </Button>
            <Button variant="brandOutline" className="button-large" asChild>
              <a href="#services">
                Explore Services <ArrowRight size={17} />
              </a>
            </Button>
          </motion.div>
        </div>

        <motion.div
          initial={reduced ? false : { opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="hero-visual"
        >
          <div className="hero-sphere-frame">
            <LeadSphereScene />
            <div className="sphere-orbit sphere-orbit-one" />
            <div className="sphere-orbit sphere-orbit-two" />
          </div>
          <div className="hero-pillars-grid">
            {services.map((service, index) => {
              const Icon = service.icon;
              const style = heroPillarStyles[index] ?? heroPillarStyles[0];
              return (
                <Link
                  key={service.id}
                  to={`/services/${service.id}`}
                  aria-label={`Explore ${service.title}`}
                  className={`float-card float-pillar ${style.posClass}`}
                >
                  <span className={`float-icon ${style.iconClass}`}>
                    <Icon size={15} strokeWidth={1.8} />
                  </span>
                  <span className="float-pillar-copy">
                    <small>
                      0{index + 1} · {service.tag}
                    </small>
                    <strong className="float-pillar-title">
                      {style.shortTitle}
                      <ArrowUpRight size={13} className="float-pillar-arrow" aria-hidden="true" />
                    </strong>
                  </span>
                </Link>
              );
            })}
          </div>
          <div className="visual-caption">
            <span className="caption-pulse" /> THE INTELLIGENCE BEHIND TRANSFORMATION{" "}
            <span>— AI 001</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

const benefitLinks = [
  { stageIndex: 0, ctaLabel: "Meet our leadership team", to: "/about" },
  { stageIndex: 2, ctaLabel: "Explore integrated services", to: "/services" },
  { stageIndex: 1, ctaLabel: "See our delivery process", to: "/process" },
  { stageIndex: 4, ctaLabel: "Start an engagement", to: "/contact" },
] as const;

function About() {
  const [activeStage, setActiveStage] = useState(0);
  const [activeBenefit, setActiveBenefit] = useState<number | null>(0);
  const reduced = useReducedMotion();
  const currentStep = processSteps[activeStage] ?? processSteps[0];

  if (!currentStep) return null;

  return (
    <section id="about" className="section about-section">
      <div className="container">
        <div className="about-top">
          <SectionHeading
            eyebrow="01 / THE PLATFORM"
            title="Global Reach."
            accent="Engineered for Impact."
          />
          <p className="section-intro reveal">
            Founded in 2025 by seasoned IT and consulting veterans, LeadSphere Solutions empowers
            organizations through Information Technology, Human Resources, Learning &amp; Development,
            and Business Consulting.
          </p>
        </div>
        <div className="about-grid">
          <div className="journey-panel reveal">
            <div className="panel-head">
              <span className="panel-kicker">
                <span className="status-dot" /> LIVE FRAMEWORK
              </span>
              <span className="panel-icon">
                <Workflow size={19} />
              </span>
            </div>
            <div className="journey-heading">
              From operational gaps
              <br />
              to cohesive impact.
            </div>

            <div className="journey-list" role="tablist" aria-label="Transformation stages">
              {processSteps.map((step, i) => {
                const isSelected = i === activeStage;
                const displayTitle = `${step.title.charAt(0)}${step.title.slice(1).toLowerCase()}`;
                return (
                  <button
                    key={step.code}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className={`journey-step ${isSelected ? "journey-step-active" : ""}`}
                    onClick={() => setActiveStage(i)}
                  >
                    <span className="journey-index">0{i + 1}</span>
                    <span className="journey-node">
                      <span />
                    </span>
                    <span className="journey-label">{displayTitle}</span>
                    {isSelected ? (
                      <Check size={16} className="journey-check" aria-hidden="true" />
                    ) : (
                      <ArrowRight size={15} className="journey-arrow" aria-hidden="true" />
                    )}
                  </button>
                );
              })}
            </div>

            <motion.div
              key={currentStep.code}
              initial={reduced ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="journey-stage-detail"
              role="tabpanel"
              aria-label={`${currentStep.title} stage details`}
            >
              <div className="journey-stage-meta">
                <span>{currentStep.timeframe}</span>
                <span>{currentStep.focus}</span>
              </div>
              <p>{currentStep.description}</p>
              <div className="journey-stage-chips">
                {currentStep.artifacts.slice(0, 2).map((artifact) => (
                  <span key={artifact}>{artifact}</span>
                ))}
              </div>
            </motion.div>

            <div className="journey-footer">
              <span>YOUR TRANSFORMATION, CONNECTED</span>
              <Link to="/process" className="journey-footer-link">
                05 STAGES <ArrowUpRight size={12} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="benefits-list">
            {valuePropositions.map(({ title, description }, i) => {
              const isExpanded = activeBenefit === i;
              const meta = benefitLinks[i] ?? benefitLinks[0];
              return (
                <div
                  className={`benefit reveal ${isExpanded ? "benefit-active" : ""}`}
                  key={title}
                >
                  <button
                    type="button"
                    className="benefit-trigger"
                    aria-expanded={isExpanded}
                    onClick={() => {
                      setActiveBenefit(isExpanded ? null : i);
                      setActiveStage(meta.stageIndex);
                    }}
                  >
                    <span className="benefit-number">0{i + 1}</span>
                    <span className="benefit-body">
                      <h3>{title}</h3>
                      <p>{description}</p>
                    </span>
                    <ArrowUpRight size={19} className="benefit-arrow" aria-hidden="true" />
                  </button>
                  {isExpanded && (
                    <div className="benefit-extra">
                      <Link to={meta.to} className="benefit-cta">
                        {meta.ctaLabel} <ArrowRight size={14} aria-hidden="true" />
                      </Link>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="section services-section">
      <div className="container">
        <div className="section-heading-row">
          <SectionHeading
            eyebrow="02 / WHAT WE DO"
            title="AI, Technology &"
            accent="Consulting Services."
          />
          <p className="section-intro reveal">
            End-to-end AI engineering paired with IT, HR, L&amp;D, and Business Consulting to
            bridge operational gaps across your organization.
          </p>
        </div>
        <div className="services-grid">
          {services.map(({ id, title, description, icon: Icon }, i) => (
            <Link to={`/services/${id}`} className="service-card reveal" key={title}>
              <div className="service-card-top">
                <span>
                  0{i + 1} / 0{services.length}
                </span>
                <ArrowUpRight size={18} className="service-top-arrow" />
              </div>
              <div className="service-icon">
                <Icon size={28} strokeWidth={1.5} />
              </div>
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
              <div className="service-link">
                Explore <ArrowRight size={16} />
              </div>
            </Link>
          ))}
        </div>
        <div className="text-center mt-10 reveal">
          <Button variant="brandOutline" className="button-large" asChild>
            <Link to="/services">
              <ArrowLabel>Explore All Services &amp; Industries</ArrowLabel>
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section id="process" className="section process-section">
      <div className="container">
        <SectionHeading
          eyebrow="03 / OUR APPROACH"
          title="A Proven Path"
          accent="to Production Impact."
          description="From initial assessment to continuous enterprise scaling, a disciplined engineering and consulting framework."
        />
        <div className="process-track">
          {processSteps.map(({ title, description, icon: Icon }, i) => (
            <div
              className="process-step reveal"
              key={title}
              style={{ transitionDelay: `${i * 90}ms` }}
            >
              <div className="process-node">
                <Icon size={21} strokeWidth={1.6} />
              </div>
              <span className="process-number">STEP 0{i + 1}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          ))}
        </div>
        <div className="text-center mt-12 reveal">
          <Button variant="brandOutline" className="button-large" asChild>
            <Link to="/process">
              <ArrowLabel>Explore Full 5-Phase Process &amp; Deliverables</ArrowLabel>
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

function CaseStudies() {
  return (
    <section id="cases" className="section cases-section">
      <div className="container">
        <div className="section-heading-row">
          <SectionHeading
            eyebrow="04 / PROVEN IMPACT"
            title="Real Deployments."
            accent="Measurable ROI."
          />
          <p className="section-intro reveal">
            Real enterprise software shipped to production. Click any deployment to test the live application.
          </p>
        </div>
        <div className="cases-grid">
          {caseHighlights.map((item, i) => (
            <article className={`case-card reveal ${item.className} group`} key={item.title}>
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-950 border-b border-border/80">
                <img
                  src={item.image}
                  alt={`${item.title} preview`}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-70" />
                <div className="case-card-top !absolute top-0 left-0 right-0 z-10 !p-3.5 bg-gradient-to-b from-black/60 to-transparent flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold tracking-widest text-white uppercase px-2.5 py-1 rounded bg-black/60 backdrop-blur-sm">
                    {item.industry}
                  </span>
                  <a
                    href={item.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-white bg-primary px-3 py-1 rounded-full shadow-md hover:bg-primary/90 transition-all hover:scale-105"
                    aria-label={`Open live demo for ${item.title}`}
                  >
                    <span>Live Demo</span>
                    <ExternalLink size={12} />
                  </a>
                </div>
              </div>

              <div className="case-card-content !pt-4">
                <h3 className="text-xl font-bold tracking-tight mb-1 text-foreground">
                  <a
                    href={item.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary transition-colors inline-flex items-center gap-1.5"
                  >
                    {item.title}
                    <ArrowUpRight size={16} className="text-primary shrink-0" />
                  </a>
                </h3>
                <span className="text-xs text-muted-foreground mb-3 block">
                  {item.subtitle}
                </span>

                <div className="case-result !my-2">
                  <strong>{item.number}</strong>
                  <span>{item.metric}</span>
                </div>

                <div className="case-details">
                  <div>
                    <small>CHALLENGE</small>
                    <p>{item.challenge}</p>
                  </div>
                  <div>
                    <small>SOLUTION</small>
                    <p>{item.solution}</p>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-border flex items-center justify-between">
                  <span className="text-[10px] font-mono text-muted-foreground font-semibold">0{i + 1} / 07</span>
                  <a
                    href={item.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline"
                  >
                    Launch App <ArrowRight size={13} />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center mt-12 reveal">
          <Button variant="brand" className="button-large" asChild>
            <Link to="/portfolio">
              <ArrowLabel>Explore All 7 Live Platforms &amp; Architecture Details</ArrowLabel>
            </Link>
          </Button>
        </div>

        <p className="case-disclaimer mt-6">
          Verified live production platforms developed and orchestrated by LeadSphere.
        </p>
      </div>
    </section>
  );
}

function Why() { return <section className="section why-section"><div className="container why-grid"><div className="why-art reveal"><div className="why-art-grid" /><div className="why-radar why-radar-outer" /><div className="why-radar why-radar-mid" /><div className="why-radar why-radar-inner" /><div className="why-center"><span className="logo-mark"><span className="logo-core" /></span></div><div className="why-point why-point-1" /><div className="why-point why-point-2" /><div className="why-point why-point-3" /><div className="why-point why-point-4" /><div className="why-art-label">SYSTEMS THAT<br />CREATE MOMENTUM <span>↗</span></div></div><div className="why-content"><SectionHeading eyebrow="05 / THE DIFFERENCE" title="Why Partner with" accent="LeadSphere Solutions." description={companyMission} /><div className="why-list">{whyPartnerPoints.map((feature, i) => <div className="why-feature reveal" key={feature} style={{ transitionDelay: `${i * 65}ms` }}><span className="why-check"><Check size={15} /></span><span>{feature}</span><span className="why-feature-num">0{i + 1}</span></div>)}</div></div></div></section>; }

function FAQs() {
  return (
    <section id="faq" className="section testimonials-section">
      <div className="container">
        <div className="section-heading-row">
          <SectionHeading
            eyebrow="06 / FREQUENT QUESTIONS"
            title="Frequently Asked"
            accent="Questions."
          />
          <p className="section-intro reveal">
            Clear answers about our IT Solutions, AI engineering, HR Consulting, Learning &amp;
            Development, and Business Consulting engagements.
          </p>
        </div>
        <div className="reveal">
          <FaqAccordion />
        </div>
      </div>
    </section>
  );
}

function CTA({ onContact }: { onContact: () => void }) {
  return (
    <section id="contact" className="cta-section">
      <div className="cta-grid-bg" />
      <div className="container cta-content reveal">
        <div className="eyebrow eyebrow-light">
          <span className="eyebrow-line" /> LET&apos;S BUILD WHAT&apos;S NEXT
        </div>
        <h2>
          Ready to Lead
          <br />
          with <span>Enterprise AI?</span>
        </h2>
        <p>
          Tell us where you want to go. We&apos;ll map the fastest, most responsible path to get
          there — and ship it with you.
        </p>
        <div className="cta-actions flex-wrap justify-center">
          <Button variant="brand" className="button-large" onClick={onContact}>
            <ArrowLabel>Book a Strategy Call</ArrowLabel>
          </Button>
          <Button
            variant="brand"
            className="button-large !bg-[#25D366] hover:!bg-[#20bd5a] !border-white/20 !text-white"
            asChild
          >
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon size={17} /> Chat on WhatsApp
            </a>
          </Button>
          <Button variant="darkOutline" className="button-large" asChild>
            <a href="mailto:ceo@lspheres.com">
              Email Our Architects <ArrowRight size={17} />
            </a>
          </Button>
        </div>
        <div className="cta-bottom-line">
          <span>WE REPLY WITHIN ONE BUSINESS DAY</span>
          <span>LEADSPHERE © 2026</span>
        </div>
      </div>
    </section>
  );
}

function Footer({ onContact }: { onContact: () => void }) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Logo inverted />
            <p>
              Your Digital &amp; AI Transformation Partner.
              <br />
              From strategy to deployed models that move your numbers.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://www.linkedin.com/in/amitk1"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                aria-label="Amit K on LinkedIn"
              >
                in <ArrowUpRight size={13} />
              </a>
              <span className="text-xs text-muted-foreground flex items-center gap-1.5 font-medium">
                <MapPin size={13} className="text-primary shrink-0" /> Mumbai, India
              </span>
            </div>
          </div>
          <div className="footer-links">
            <div>
              <h3>COMPANY</h3>
              <Link to="/about">About Us</Link>
              <Link to="/services">Services</Link>
              <Link to="/portfolio">Portfolio</Link>
              <Link to="/process">Our Approach</Link>
            </div>
            <div>
              <h3>RESOURCES</h3>
              <a href="#cases">Case Studies</a>
              <a href="#faq">FAQs</a>
              <Link to="/contact">Contact &amp; SLA</Link>
            </div>
            <div>
              <h3>CONTACT</h3>
              <a href="mailto:ceo@lspheres.com">
                <Mail size={14} /> ceo@lspheres.com
              </a>
              <a href="tel:+919821751538">
                <Phone size={14} /> +91 9821751538
              </a>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon size={14} /> WhatsApp Chat <ArrowUpRight size={12} />
              </a>
              <a
                href="https://www.linkedin.com/in/amitk1"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin size={14} /> LinkedIn Profile <ArrowUpRight size={12} />
              </a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 LeadSphere Solutions. All rights reserved.</span>
          <span>
            ENGINEERED FOR IMPACT <span className="footer-star">✳</span>
          </span>
          <a href="#home">
            Back to top <ArrowUp size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}

function ContactDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => { const el = dialog.current; if (!el) return; if (open && !el.open) el.showModal(); else if (!open && el.open) el.close(); }, [open]);
  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`LeadSphere AI Transformation Request — ${data.get("name")}`);
    const body = encodeURIComponent(`Name: ${data.get("name")}\nEmail: ${data.get("email")}\nCompany: ${data.get("company")}\nProject Goals:\n${data.get("message")}`);
    window.location.href = `mailto:ceo@lspheres.com?subject=${subject}&body=${body}`;
    onClose();
  }
  return <dialog ref={dialog} className="contact-dialog" onClose={onClose}><div className="dialog-inner"><Button variant="ghost" size="icon" className="dialog-close" onClick={onClose} aria-label="Close contact form"><X /></Button><div className="eyebrow"><span className="eyebrow-line" /> LET'S TALK TRANSFORMATION</div><h2>Let's architect your<br /><span>next AI breakthrough.</span></h2><p>Tell us where you want to go. We'll map the fastest, most responsible path to get there — and reply within one business day.</p><form onSubmit={submit}><div className="form-pair"><label>Your name<input name="name" required placeholder="Your name" autoComplete="name" /></label><label>Work email<input name="email" type="email" required placeholder="you@company.com" autoComplete="email" /></label></div><label>Company<input name="company" placeholder="Company name" autoComplete="organization" /></label><label>What are you looking to improve?<textarea name="message" required rows={3} placeholder="Tell us about your systems, goals, or AI initiatives..." /></label><Button variant="brand" type="submit" className="dialog-submit">Prepare email to ceo@lspheres.com <Send size={16} /></Button><small>Direct to ceo@lspheres.com · Tel: +91 9821751538 · Mumbai, India · Replies within 1 business day.</small></form></div></dialog>;
}

export default function HomePage() {
  useEffect(() => {
    document.title = "LeadSphere AI — Your Digital & AI Transformation Partner";
  }, []);
  const [contactOpen, setContactOpen] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => { entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); } }); }, { threshold: 0.08, rootMargin: "0px 0px -35px 0px" });
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return <><Navbar onContact={() => setContactOpen(true)} /><main><Hero onContact={() => setContactOpen(true)} /><About /><Services /><Process /><CaseStudies /><Why /><FAQs /><CTA onContact={() => setContactOpen(true)} /></main><Footer onContact={() => setContactOpen(true)} /><ContactDialog open={contactOpen} onClose={() => setContactOpen(false)} /></>;
}
