import { useEffect } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Award, Building2, CheckCircle2, Linkedin } from "lucide-react";
import { PageCtaBanner } from "@/components/PageCtaBanner";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import {
  companyMission,
  industriesServed,
  teamMembers,
  valuePropositions,
  whyPartnerPoints,
} from "@/data/leadsphere";

export default function AboutPage() {
  useEffect(() => {
    document.title = "About Us — LeadSphere Solutions";
  }, []);
  const reduced = useReducedMotion();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader activeId="about" />

      <main className="pt-28 pb-24">
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-12 pb-20">
          <div className="hero-grid opacity-40" />
          <div className="container relative z-10 text-center max-w-4xl mx-auto">
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="hero-badge mx-auto mb-6"
            >
              <span className="badge-pulse" />
              FOUNDED 2025 <span className="badge-dot">•</span> IT &amp; CONSULTING VETERANS{" "}
              <span className="badge-dot">•</span> INTEGRATED TRANSFORMATION
            </motion.div>

            <motion.h1
              initial={reduced ? false : { opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-4xl md:text-6xl font-extrabold tracking-tight leading-[1.12]"
            >
              Bridging People,
              <br />
              <span className="gradient-text">Process &amp; Technology.</span>
            </motion.h1>

            <motion.p
              initial={reduced ? false : { opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-6 text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed"
            >
              Founded in 2025 by seasoned IT and consulting veterans, LeadSphere Solutions is a
              next-generation startup dedicated to empowering organizations through Information
              Technology, Human Resources, Learning &amp; Development, and Business Consulting.
            </motion.p>
          </div>
        </section>

        {/* Origin Story & Mission */}
        <section className="container mb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-3xl border border-border bg-card p-6 sm:p-8 md:p-12 shadow-sm">
            <div className="lg:col-span-7 space-y-5">
              <span className="eyebrow">ABOUT LEADSPHERE SOLUTIONS</span>
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
                Closing Operational Gaps Across IT, HR, Marketing &amp; L&amp;D.
              </h2>
              <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
                Our mission is to partner with corporates to bridge operational gaps between IT, HR,
                Marketing, and Learning &amp; Development, enabling businesses to thrive in a
                rapidly evolving landscape.
              </p>
              <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
                By uniting deep technology execution with human capital strategy, adaptive learning
                programs, and change management, we turn fragmented initiatives into cohesive,
                high-performing enterprise capability.
              </p>
              <div className="pt-2 flex flex-wrap gap-4 text-xs font-bold text-foreground">
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-primary" /> IT Solutions
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-primary" /> HR Consulting
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-primary" /> Learning &amp; Development
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-primary" /> Business Consulting
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 bg-accent/40 rounded-2xl p-7 border border-border flex flex-col justify-center text-center">
              <div className="text-[11px] font-mono font-bold tracking-widest uppercase text-primary mb-3">
                OUR MISSION
              </div>
              <p className="text-sm md:text-base font-bold text-foreground leading-relaxed mb-6">
                “{companyMission}”
              </p>
              <div className="pt-6 border-t border-border grid grid-cols-3 gap-2">
                <div>
                  <div className="text-2xl font-bold font-sans">2025</div>
                  <div className="text-[10px] text-muted-foreground font-semibold uppercase">
                    Founded
                  </div>
                </div>
                <div>
                  <div className="text-2xl font-bold font-sans">4</div>
                  <div className="text-[10px] text-muted-foreground font-semibold uppercase">
                    Core Practices
                  </div>
                </div>
                <div>
                  <div className="text-2xl font-bold font-sans">5</div>
                  <div className="text-[10px] text-muted-foreground font-semibold uppercase">
                    Key Industries
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Unique Value Proposition */}
        <section className="container mb-24">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="eyebrow justify-center mb-2">UNIQUE VALUE PROPOSITION</span>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">
              Why Organizations Choose Us
            </h2>
            <p className="text-sm text-muted-foreground mt-3">
              Four pillars guiding every technology, talent, and transformation engagement.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {valuePropositions.map((pillar, i) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-3xl border border-border bg-card p-8 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6">
                    <Icon size={24} />
                  </div>
                  <div className="text-xs font-mono font-bold text-muted-foreground mb-2">
                    PILLAR 0{i + 1}
                  </div>
                  <h3 className="text-xl font-bold mb-3">{pillar.title}</h3>
                  <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Our Team */}
        <section id="team" className="container mb-24">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="eyebrow justify-center mb-2">OUR TEAM</span>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
              Meet the LeadSphere Team
            </h2>
            <p className="text-sm text-muted-foreground mt-3">
              The leadership and core team driving technology, consulting, and delivery outcomes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {teamMembers.map((member, idx) => (
              <article
                key={member.name}
                className="rounded-3xl border border-border bg-card p-6 sm:p-8 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between space-y-5"
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="w-12 h-12 rounded-2xl bg-primary/10 text-primary font-extrabold text-sm flex items-center justify-center shrink-0">
                      {member.initials}
                    </span>
                    {member.badge ? (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent text-accent-foreground text-[11px] font-mono font-bold">
                        <Award size={12} /> {member.badge}
                      </span>
                    ) : (
                      <span className="text-xs font-mono font-bold text-muted-foreground">
                        0{idx + 1}
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 className="text-xl font-extrabold tracking-tight text-foreground">
                      {member.name}
                    </h3>
                    <p className="text-xs font-bold text-primary mt-1">{member.role}</p>
                  </div>

                  {member.bio && (
                    <p className="text-xs text-muted-foreground leading-relaxed pt-2 border-t border-border">
                      {member.bio}
                    </p>
                  )}
                </div>

                {member.linkedin && (
                  <div className="pt-3 border-t border-border mt-auto">
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
                    >
                      <Linkedin size={13} /> LinkedIn Profile <ArrowUpRight size={12} />
                    </a>
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* Industries Served & Why Partner */}
        <section className="container mb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 rounded-3xl border border-border bg-card p-8 shadow-sm">
              <span className="eyebrow mb-3">SECTORS WE SERVE</span>
              <h2 className="text-2xl font-extrabold tracking-tight mb-5">Industries Served</h2>
              <div className="space-y-3">
                {industriesServed.map((industry) => (
                  <div
                    key={industry}
                    className="flex items-center gap-3 p-3.5 rounded-xl bg-accent/40 border border-border text-xs font-bold text-foreground"
                  >
                    <Building2 size={16} className="text-primary shrink-0" />
                    <span>{industry}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 rounded-3xl border border-border bg-card p-8 shadow-sm">
              <span className="eyebrow mb-3">PARTNERSHIP ADVANTAGE</span>
              <h2 className="text-2xl font-extrabold tracking-tight mb-5">
                Why Partner with LeadSphere Solutions?
              </h2>
              <div className="space-y-3">
                {whyPartnerPoints.map((point) => (
                  <div
                    key={point}
                    className="flex items-start gap-3 p-3.5 rounded-xl bg-accent/30 border border-border text-xs md:text-sm text-foreground"
                  >
                    <CheckCircle2 size={16} className="text-primary shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <PageCtaBanner
          eyebrow="WORK WITH US"
          title="Partner with Seasoned IT & Consulting Veterans"
          description="Discover how LeadSphere Solutions can help your organization bridge gaps and thrive. Reach out to our team of experts for a personalized consultation."
          primaryLabel="Schedule Strategy Session"
          secondaryLabel="Explore Services"
          secondaryTo="/services"
        />
      </main>

      <SiteFooter />
    </div>
  );
}
