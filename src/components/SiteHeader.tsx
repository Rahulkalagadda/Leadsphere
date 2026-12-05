import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Button } from "./ui/button";
import { ThemeToggle } from "./ThemeToggle";
import { WhatsAppIcon } from "./WhatsAppCta";
import { services, WHATSAPP_URL } from "@/data/leadsphere";

export function ArrowLabel({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <ArrowUpRight className="button-arrow" size={17} aria-hidden="true" />
    </>
  );
}

export function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <Link
      to="/#home"
      className={`logo-lockup ${inverted ? "logo-inverted" : ""}`}
      aria-label="LeadSphere Solutions, back to top"
    >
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
    </Link>
  );
}

export interface MobileNavItem {
  label: string;
  href: string;
  active?: boolean;
}

const mobilePracticeLabels: Record<string, string> = {
  "it-solutions": "IT Solutions",
  "hr-consulting": "HR Consulting",
  "learning-development": "Learning & Dev",
  "business-consulting": "Business Consulting",
};

interface MobileNavDrawerProps {
  open: boolean;
  onClose: () => void;
  items: readonly MobileNavItem[];
  onContact?: (() => void) | undefined;
}

export function MobileNavDrawer({ open, onClose, items, onContact }: MobileNavDrawerProps) {
  const { pathname, hash } = useLocation();
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    onCloseRef.current();
  }, [pathname, hash]);

  useEffect(() => {
    if (!open) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onCloseRef.current();
      }
    };

    const mediaQuery = window.matchMedia("(min-width: 901px)");
    const onResize = (event: MediaQueryListEvent) => {
      if (event.matches) onCloseRef.current();
    };

    window.addEventListener("keydown", onKeyDown);
    mediaQuery.addEventListener("change", onResize);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
      mediaQuery.removeEventListener("change", onResize);
    };
  }, [open]);

  return (
    <>
      {open && <div className="mobile-nav-backdrop" aria-hidden="true" onClick={onClose} />}
      <div
        id="mobile-nav-drawer"
        className={`mobile-nav ${open ? "mobile-nav-open" : ""}`}
        aria-hidden={!open}
      >
        <nav aria-label="Mobile navigation">
          <div className="mobile-nav-list">
            {items.map((item, index) => {
              const linkClass = `mobile-nav-link ${item.active ? "mobile-nav-link-active" : ""}`;
              const content = (
                <>
                  <span className="mobile-nav-item-main">
                    <span className="mobile-nav-num">0{index + 1}</span>
                    <span>{item.label}</span>
                  </span>
                  <ArrowUpRight size={16} className="mobile-nav-arrow" aria-hidden="true" />
                </>
              );

              return item.href.startsWith("#") ? (
                <a key={item.label} href={item.href} className={linkClass} onClick={onClose}>
                  {content}
                </a>
              ) : (
                <Link key={item.label} to={item.href} className={linkClass} onClick={onClose}>
                  {content}
                </Link>
              );
            })}
          </div>

          <div className="mobile-nav-practices">
            <span className="mobile-nav-section-label">CORE PRACTICES</span>
            <div className="mobile-nav-pills">
              {services.map((service) => (
                <Link
                  key={service.id}
                  to={`/services/${service.id}`}
                  className={`mobile-nav-pill ${
                    pathname === `/services/${service.id}` ? "mobile-nav-pill-active" : ""
                  }`}
                  onClick={onClose}
                >
                  {mobilePracticeLabels[service.id] ?? service.title}
                </Link>
              ))}
            </div>
          </div>

          <div className="mobile-nav-actions">
            {onContact ? (
              <Button
                variant="brand"
                className="mobile-nav-cta-btn"
                onClick={() => {
                  onClose();
                  onContact();
                }}
              >
                <ArrowLabel>Book a Strategy Call</ArrowLabel>
              </Button>
            ) : (
              <Button variant="brand" className="mobile-nav-cta-btn" asChild>
                <Link to="/contact" onClick={onClose}>
                  <ArrowLabel>Book a Strategy Call</ArrowLabel>
                </Link>
              </Button>
            )}

            <Button
              variant="brand"
              className="mobile-nav-whatsapp-btn !bg-[#25D366] hover:!bg-[#20bd5a] !border-white/20 !text-white"
              asChild
            >
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" onClick={onClose}>
                <WhatsAppIcon size={16} /> Chat on WhatsApp
              </a>
            </Button>
          </div>
        </nav>
      </div>
    </>
  );
}

const navItems = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Process", href: "/process" },
  { label: "Contact", href: "/contact" },
] as const;

interface SiteHeaderProps {
  onContact?: () => void;
  activeId?: string;
}

export function SiteHeader({ onContact, activeId = "" }: SiteHeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const closeMenu = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const mobileItems: MobileNavItem[] = navItems.map((item) => ({
    label: item.label,
    href: item.href,
    active: activeId === item.label.toLowerCase(),
  }));

  return (
    <header className={`site-header ${scrolled || open ? "site-header-scrolled" : ""}`}>
      <div className="container nav-inner">
        <Logo />

        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map((item) => (
            <Link
              key={item.label}
              className={`nav-link ${activeId === item.label.toLowerCase() ? "nav-link-active" : ""}`}
              to={item.href}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="nav-actions">
          <ThemeToggle />
          {onContact ? (
            <Button variant="brand" className="nav-cta" onClick={onContact}>
              <ArrowLabel>Book a Strategy Call</ArrowLabel>
            </Button>
          ) : (
            <Button variant="brand" className="nav-cta" asChild>
              <Link to="/contact">
                <ArrowLabel>Book a Strategy Call</ArrowLabel>
              </Link>
            </Button>
          )}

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
