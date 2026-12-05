import { useEffect, useState } from "react";
import { CheckCircle2, Lock, ShieldCheck, Layers } from "lucide-react";
import { PageCtaBanner } from "@/components/PageCtaBanner";
import { PageHero } from "@/components/PageHero";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { processSteps } from "@/data/leadsphere";

const deliveryStandards = [
  {
    icon: Lock,
    title: "100% Client Ownership",
    detail:
      "Every repository, workflow, training asset, and deployment configuration belongs fully to your organization.",
  },
  {
    icon: Layers,
    title: "Cloud & Non-Cloud Flexibility",
    detail:
      "Seamless integration across AWS, Azure, Google Cloud, and hybrid on-premise enterprise ecosystems.",
  },
  {
    icon: ShieldCheck,
    title: "Steering & Quality Governance",
    detail:
      "Disciplined scope control, Change Control Board oversight, and continuous quality assurance from kickoff to scale.",
  },
];

export default function ProcessPage() {
  useEffect(() => {
    document.title = "Our Process — Delivery & Transformation Framework | LeadSphere Solutions";
  }, []);

  const [activeIndex, setActiveIndex] = useState(0);
  const activeStep = processSteps[activeIndex] ?? processSteps[0];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader activeId="process" />

      <main className="pt-28 pb-24">
        <PageHero
          badge="03 / OUR APPROACH • FIVE-STAGE DELIVERY"
          title="A Proven Path"
          accent="to Lasting Impact."
          description="From cross-functional discovery to continuous organizational scaling, every IT, HR, L&D, and Business Consulting engagement follows a disciplined five-stage framework."
        />

        <section className="container mb-16">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-8">
            {processSteps.map((step, index) => {
              const Icon = step.icon;
              const isSelected = index === activeIndex;
              return (
                <button
                  key={step.code}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={`text-left rounded-2xl border p-4 transition-all cursor-pointer ${
                    isSelected
                      ? "bg-primary text-primary-foreground border-primary shadow-lg"
                      : "bg-card border-border hover:border-primary/40 hover:bg-accent/40"
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className={`text-[10px] font-mono font-bold ${
                        isSelected ? "text-primary-foreground/80" : "text-primary"
                      }`}
                    >
                      STEP 0{index + 1}
                    </span>
                    <Icon size={16} />
                  </div>
                  <div className="text-sm font-extrabold tracking-tight">{step.title}</div>
                  <div
                    className={`text-[11px] mt-1 ${
                      isSelected ? "text-primary-foreground/85" : "text-muted-foreground"
                    }`}
                  >
                    {step.timeframe}
                  </div>
                </button>
              );
            })}
          </div>

          {activeStep && (
            <div className="rounded-3xl border border-border bg-card p-8 md:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <div className="flex items-center gap-3 text-xs font-mono font-bold text-primary">
                  <span>STEP 0{activeIndex + 1}</span>
                  <span>•</span>
                  <span>{activeStep.timeframe}</span>
                </div>
                <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">
                  {activeStep.focus}
                </h2>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                  {activeStep.description}
                </p>
              </div>

              <div className="lg:col-span-5 rounded-2xl bg-accent/40 border border-border p-6 space-y-3">
                <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-muted-foreground">
                  Stage Deliverables
                </div>
                {activeStep.artifacts.map((artifact) => (
                  <div
                    key={artifact}
                    className="flex items-start gap-2.5 text-xs font-medium text-foreground"
                  >
                    <CheckCircle2 size={15} className="text-primary shrink-0 mt-0.5" />
                    <span>{artifact}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        <section className="container">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="eyebrow justify-center mb-2">ENGINEERING GUARANTEES</span>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
              Built for Auditability &amp; Long-Term Leverage
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {deliveryStandards.map((standard) => {
              const Icon = standard.icon;
              return (
                <div
                  key={standard.title}
                  className="rounded-3xl border border-border bg-card p-7 shadow-sm"
                >
                  <div className="w-11 h-11 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-5">
                    <Icon size={21} />
                  </div>
                  <h3 className="text-lg font-bold mb-2">{standard.title}</h3>
                  <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
                    {standard.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        <PageCtaBanner
          eyebrow="LAUNCH YOUR ENGAGEMENT"
          title="Ready to Move from Discovery to Execution?"
          description="Book a scoping session with our leadership and consulting team to map discovery priorities, delivery governance, and measurable outcomes."
          primaryLabel="Schedule Discovery Call"
          secondaryLabel="Explore Services"
          secondaryTo="/services"
        />
      </main>

      <SiteFooter />
    </div>
  );
}
