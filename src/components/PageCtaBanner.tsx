import { Link } from "react-router-dom";
import { ArrowLabel } from "@/components/SiteHeader";
import { WhatsAppIcon } from "@/components/WhatsAppCta";
import { Button } from "@/components/ui/button";
import { WHATSAPP_URL } from "@/data/leadsphere";

interface PageCtaBannerProps {
  eyebrow: string;
  title: string;
  description: string;
  primaryLabel: string;
  primaryTo?: string;
  secondaryLabel: string;
  secondaryTo?: string;
}

export function PageCtaBanner({
  eyebrow,
  title,
  description,
  primaryLabel,
  primaryTo = "/contact",
  secondaryLabel,
  secondaryTo = "/portfolio",
}: PageCtaBannerProps) {
  return (
    <section className="container mt-20">
      <div className="cta-banner-box relative rounded-3xl p-6 sm:p-8 md:p-14 overflow-hidden text-center shadow-2xl">
        <div className="cta-grid-bg opacity-30" />
        <div className="relative z-10 max-w-2xl mx-auto">
          <span className="eyebrow eyebrow-light justify-center mb-3">{eyebrow}</span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4 text-white">
            {title}
          </h2>
          <p className="text-slate-300 text-sm md:text-base mb-8 leading-relaxed">{description}</p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button variant="brand" className="button-large w-full sm:w-auto" asChild>
              <Link to={primaryTo}>
                <ArrowLabel>{primaryLabel}</ArrowLabel>
              </Link>
            </Button>
            <Button
              variant="brand"
              className="button-large w-full sm:w-auto !bg-[#25D366] hover:!bg-[#20bd5a] !border-white/20 !text-white"
              asChild
            >
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon size={17} /> Chat on WhatsApp
              </a>
            </Button>
            <Button variant="darkOutline" className="button-large w-full sm:w-auto" asChild>
              {secondaryTo.startsWith("mailto:") ? (
                <a href={secondaryTo}>{secondaryLabel}</a>
              ) : (
                <Link to={secondaryTo}>{secondaryLabel}</Link>
              )}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
