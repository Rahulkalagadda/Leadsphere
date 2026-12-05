import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Building2, CheckCircle2, Layers } from "lucide-react";
import { PageCtaBanner } from "@/components/PageCtaBanner";
import { PageHero } from "@/components/PageHero";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { industriesServed, services, type ServiceItem } from "@/data/leadsphere";

const categories: Array<"All" | ServiceItem["category"]> = [
  "All",
  ...Array.from(new Set(services.map((service) => service.category))),
];
type ServiceCategory = (typeof categories)[number];

export default function ServicesPage() {
  useEffect(() => {
    document.title = "Services — AI, IT, HR, L&D & Business Consulting | LeadSphere Solutions";
  }, []);

  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory>("All");

  const filteredServices: ServiceItem[] =
    selectedCategory === "All"
      ? services
      : services.filter((service) => service.category === selectedCategory);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader activeId="services" />

      <main className="pt-28 pb-24">
        <PageHero
          badge="02 / WHAT WE DO • AI & CORE CONSULTING PRACTICES"
          title="AI, Technology &"
          accent="Consulting Services."
          description="LeadSphere Solutions combines practical AI engineering and automation with IT Solutions, HR Consulting, Learning & Development, and Business Consulting."
        />

        <section className="container mb-12">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  selectedCategory === category
                    ? "bg-primary text-primary-foreground shadow-md scale-105"
                    : "bg-card border border-border text-muted-foreground hover:text-foreground hover:bg-accent"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </section>

        <section className="container mb-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredServices.map((service, index) => {
              const Icon = service.icon;
              return (
                <article
                  key={service.id}
                  className="rounded-3xl border border-border bg-card p-7 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
                >
                  <div className="flex items-center justify-between text-xs font-mono text-muted-foreground mb-5">
                    <span>
                      0{index + 1} / 0{filteredServices.length}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-accent text-accent-foreground font-semibold">
                      <Layers size={12} /> {service.tag}
                    </span>
                  </div>

                  <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-5">
                    <Icon size={24} strokeWidth={1.6} />
                  </div>

                  <h2 className="text-xl font-bold tracking-tight mb-2">
                    <Link
                      to={`/services/${service.id}`}
                      className="hover:text-primary transition-colors"
                    >
                      {service.title}
                    </Link>
                  </h2>
                  <p className="text-xs md:text-sm text-muted-foreground leading-relaxed mb-5">
                    {service.description}
                  </p>

                  <div className="space-y-2.5 mb-6 flex-1">
                    {service.deliverables.map((item) => (
                      <div key={item} className="flex items-start gap-2 text-xs text-foreground/90">
                        <CheckCircle2 size={15} className="text-primary shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-border mt-auto flex items-center justify-between gap-3">
                    <span className="text-[11px] font-semibold text-muted-foreground">
                      {service.outcome}
                    </span>
                    <div className="flex items-center gap-4 shrink-0">
                      <Link
                        to={`/services/${service.id}`}
                        className="inline-flex items-center gap-1 text-xs font-bold text-foreground hover:text-primary hover:underline"
                      >
                        Details <ArrowRight size={13} />
                      </Link>
                      <Link
                        to="/contact"
                        className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline"
                      >
                        Consult <ArrowRight size={13} />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="container">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="eyebrow justify-center mb-2">SECTORS &amp; DOMAINS</span>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
              Industries Served
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {industriesServed.map((industry, idx) => (
              <div
                key={industry}
                className="rounded-2xl border border-border bg-card p-6 shadow-sm flex flex-col justify-between gap-4"
              >
                <div className="flex items-center justify-between text-xs font-mono font-bold text-primary">
                  <span>0{idx + 1}</span>
                  <Building2 size={16} />
                </div>
                <h3 className="text-sm font-bold leading-snug text-foreground">{industry}</h3>
              </div>
            ))}
          </div>
        </section>

        <PageCtaBanner
          eyebrow="START YOUR CONSULTATION"
          title="Need to Bridge Gaps Across IT, HR & Business?"
          description="Discover how LeadSphere Solutions can help your organization bridge operational gaps and thrive. Reach out to our team of experts for a personalized consultation."
          primaryLabel="Book a Strategy Call"
          secondaryLabel="Explore Live Portfolio"
        />
      </main>

      <SiteFooter />
    </div>
  );
}
