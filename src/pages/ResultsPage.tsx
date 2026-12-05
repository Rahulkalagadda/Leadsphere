import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, ExternalLink } from "lucide-react";
import { FaqAccordion } from "@/components/FaqAccordion";
import { PageCtaBanner } from "@/components/PageCtaBanner";
import { PageHero } from "@/components/PageHero";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { caseHighlights, impactMetrics } from "@/data/leadsphere";

export default function ResultsPage() {
  useEffect(() => {
    document.title = "Results & ROI — Transformation, Measured | LeadSphere AI";
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader activeId="results" />

      <main className="pt-28 pb-24">
        <PageHero
          badge="04 / PROOF IN THE NUMBERS • MEASURABLE OUTCOMES"
          title="Transformation,"
          accent="Measured."
          description="We define success in concrete operational numbers — automation rate, time-to-market, cost savings, and net revenue impact — before writing a line of code."
        />

        <section className="container mb-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {impactMetrics.map((metric, idx) => (
              <div
                key={metric.label}
                className="rounded-3xl border border-border bg-card p-7 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] font-mono font-bold text-primary tracking-widest">
                    0{idx + 1} / VERIFIED KPI
                  </span>
                  <div className="text-4xl md:text-5xl font-extrabold tracking-tight text-foreground mt-4 mb-2">
                    {metric.prefix}
                    {metric.value.toFixed(metric.decimals ?? 0)}
                    {metric.suffix}
                  </div>
                  <h2 className="text-sm font-bold text-foreground mb-2">{metric.label}</h2>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">{metric.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="container mb-20">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <span className="eyebrow mb-2">PRODUCTION OUTCOMES</span>
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
                Real Deployments. Measurable ROI.
              </h2>
            </div>
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
            >
              View All 7 Live Platforms <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {caseHighlights.map((item) => (
              <article
                key={item.title}
                className="rounded-3xl border border-border bg-card overflow-hidden shadow-sm flex flex-col"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-950 border-b border-border">
                  <img
                    src={item.image}
                    alt={`${item.title} preview`}
                    className="w-full h-full object-cover object-top"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                    <span className="text-[10px] font-mono font-bold tracking-wider text-white uppercase px-2.5 py-1 rounded bg-black/65 backdrop-blur-sm">
                      {item.industry}
                    </span>
                    <a
                      href={item.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-white bg-primary px-3 py-1 rounded-full shadow hover:bg-primary/90"
                    >
                      Live Demo <ExternalLink size={12} />
                    </a>
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-xl font-bold mb-1">
                    <a
                      href={item.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 hover:text-primary transition-colors"
                    >
                      {item.title}
                      <ArrowUpRight size={16} className="text-primary" />
                    </a>
                  </h3>
                  <p className="text-xs text-muted-foreground mb-4">{item.subtitle}</p>

                  <div className="p-4 rounded-2xl bg-accent/40 border border-border mb-4">
                    <div className="text-2xl font-extrabold text-primary">{item.number}</div>
                    <div className="text-xs text-foreground/85 font-medium">{item.metric}</div>
                  </div>

                  <div className="space-y-2 text-xs text-muted-foreground mt-auto">
                    <div>
                      <strong className="text-foreground">Challenge:</strong> {item.challenge}
                    </div>
                    <div>
                      <strong className="text-foreground">Solution:</strong> {item.solution}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="container">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="eyebrow justify-center mb-2">FREQUENT QUESTIONS</span>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
              Frequently Asked Questions
            </h2>
          </div>

          <FaqAccordion />
        </section>

        <PageCtaBanner
          eyebrow="PROVEN IMPACT"
          title="Ready to Benchmark Your AI ROI?"
          description="Share your current operational metrics and we will model expected efficiency gains and delivery milestones within 24 hours."
          primaryLabel="Book a Strategy Call"
          secondaryLabel="Explore Live Portfolio"
          secondaryTo="/portfolio"
        />
      </main>

      <SiteFooter />
    </div>
  );
}
