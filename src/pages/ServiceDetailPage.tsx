import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, CheckCircle2, Layers, Sparkles } from "lucide-react";
import { SiteHeader, ArrowLabel } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PageCtaBanner } from "@/components/PageCtaBanner";
import { WhatsAppIcon } from "@/components/WhatsAppCta";
import { Button } from "@/components/ui/button";
import NotFoundPage from "@/pages/NotFoundPage";
import { industriesServed, services, WHATSAPP_URL } from "@/data/leadsphere";

export default function ServiceDetailPage() {
  const { serviceId } = useParams<{ serviceId: string }>();
  const service = services.find((item) => item.id === serviceId);

  useEffect(() => {
    if (!service) return;
    const prevTitle = document.title;
    document.title = `${service.title} — LeadSphere Solutions`;
    return () => {
      document.title = prevTitle;
    };
  }, [service]);

  if (!service) {
    return <NotFoundPage />;
  }

  const Icon = service.icon;
  const serviceIndex = services.findIndex((item) => item.id === service.id);
  const otherServices = services.filter((item) => item.id !== service.id);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader activeId="services" />

      <main className="pt-28 pb-24">
        {/* Hero & Breadcrumb */}
        <section className="relative overflow-hidden pt-6 pb-16">
          <div className="hero-grid opacity-40" />
          <div className="container relative z-10">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
              <nav
                aria-label="Breadcrumb"
                className="flex items-center gap-2 text-xs text-muted-foreground"
              >
                <Link to="/" className="hover:text-foreground transition-colors">
                  Home
                </Link>
                <span>/</span>
                <Link to="/services" className="hover:text-foreground transition-colors">
                  Services
                </Link>
                <span>/</span>
                <span className="text-foreground font-semibold">{service.title}</span>
              </nav>

              <Link
                to="/services"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-primary transition-colors"
              >
                <ArrowLeft size={14} /> All Services
              </Link>
            </div>

            <div className="max-w-4xl">
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <div className="hero-badge">
                  <span className="badge-pulse" />
                  {service.tag}
                </div>
                <span className="text-xs font-mono text-muted-foreground">
                  0{serviceIndex + 1} / 0{services.length}
                </span>
              </div>

              <div className="flex items-center gap-4 mb-5">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                  <Icon size={28} strokeWidth={1.6} />
                </div>
                <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  {service.category} Practice
                </span>
              </div>

              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-[1.12]">
                {service.heroTitle}
                <br />
                <span className="gradient-text">{service.heroAccent}</span>
              </h1>

              <p className="mt-6 text-base md:text-lg text-muted-foreground max-w-3xl leading-relaxed">
                {service.overview}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Button variant="brand" className="button-large w-full sm:w-auto" asChild>
                  <Link to="/contact">
                    <ArrowLabel>Consult on {service.title}</ArrowLabel>
                  </Link>
                </Button>

                <Button variant="brandOutline" className="button-large w-full sm:w-auto" asChild>
                  <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                    <WhatsAppIcon size={17} /> Chat on WhatsApp
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Core Capabilities */}
        <section className="py-16 border-t border-border">
          <div className="container">
            <div className="max-w-2xl mb-10">
              <div className="eyebrow mb-3">
                <span className="eyebrow-line" /> CORE CAPABILITIES
              </div>
              <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight mb-3">
                What our <span className="gradient-text">{service.title}</span> practice covers
              </h2>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {service.capabilities.map((capability, index) => (
                <article
                  key={capability.title}
                  className="rounded-3xl border border-border bg-card p-7 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col"
                >
                  <div className="flex items-center justify-between text-xs font-mono text-muted-foreground mb-4">
                    <span>
                      0{index + 1} / 0{service.capabilities.length}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-accent text-accent-foreground font-semibold">
                      <Layers size={12} /> {service.category}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold tracking-tight mb-2">{capability.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {capability.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Key Deliverables & Expected Outcome */}
        <section className="py-16 bg-secondary/30 border-y border-border">
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7">
                <div className="eyebrow mb-3">
                  <span className="eyebrow-line" /> KEY DELIVERABLES
                </div>
                <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight mb-6">
                  Structured scope built for execution
                </h2>

                <div className="space-y-3">
                  {service.deliverables.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-3 rounded-2xl border border-border bg-card p-4 shadow-sm"
                    >
                      <CheckCircle2 size={18} className="text-primary shrink-0 mt-0.5" />
                      <span className="text-sm font-medium text-foreground">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-3xl border border-border bg-card p-7 shadow-sm space-y-5">
                  <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-primary">
                    <Sparkles size={15} /> Expected Outcome
                  </div>

                  <h3 className="text-xl font-bold tracking-tight leading-snug">
                    {service.outcome}
                  </h3>

                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Delivered with clear governance, milestone accountability, and close
                    collaboration across your technical, operational, and leadership stakeholders.
                  </p>

                  <div className="pt-2 flex flex-col gap-3">
                    <Button variant="brand" asChild>
                      <Link to="/contact">
                        <ArrowLabel>Request a Proposal</ArrowLabel>
                      </Link>
                    </Button>
                    <Button variant="brandOutline" asChild>
                      <Link to="/process">
                        <ArrowLabel>See Our Delivery Process</ArrowLabel>
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Industries Served */}
        <section className="py-16">
          <div className="container">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <div className="eyebrow mb-3">
                  <span className="eyebrow-line" /> INDUSTRIES WE SERVE
                </div>
                <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">
                  Tailored across sectors
                </h2>
              </div>
              <Link
                to="/process"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
              >
                Explore our delivery framework <ArrowRight size={15} />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {industriesServed.map((industry) => (
                <div
                  key={industry}
                  className="rounded-2xl border border-border bg-card p-4 text-xs font-semibold text-foreground/90 flex items-center"
                >
                  {industry}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Explore Other Services */}
        <section className="py-16 border-y border-border bg-secondary/20">
          <div className="container">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <div className="eyebrow mb-3">
                  <span className="eyebrow-line" /> INTEGRATED PRACTICES
                </div>
                <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">
                  Explore other LeadSphere services
                </h2>
              </div>
              <Link
                to="/services"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
              >
                View all services <ArrowRight size={15} />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {otherServices.map((other) => {
                const OtherIcon = other.icon;
                return (
                  <Link
                    key={other.id}
                    to={`/services/${other.id}`}
                    className="group rounded-3xl border border-border bg-card p-6 shadow-sm hover:shadow-xl hover:border-primary/40 transition-all duration-300 flex flex-col"
                  >
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                        <OtherIcon size={20} strokeWidth={1.6} />
                      </div>
                      <span className="text-[11px] font-mono text-muted-foreground">
                        {other.tag}
                      </span>
                    </div>

                    <h3 className="text-base font-bold tracking-tight mb-2 group-hover:text-primary transition-colors">
                      {other.title}
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed mb-5 flex-1">
                      {other.description}
                    </p>

                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-primary">
                      Explore service <ArrowRight size={13} />
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        <PageCtaBanner
          eyebrow="START AN ENGAGEMENT"
          title={`Ready to accelerate ${service.title}?`}
          description={`Partner with LeadSphere Solutions to align strategy, execution, and measurable delivery for your ${service.title} priorities.`}
          primaryLabel="Schedule a Consultation"
          secondaryLabel="View Case Platforms"
          secondaryTo="/portfolio"
        />
      </main>

      <SiteFooter />
    </div>
  );
}
