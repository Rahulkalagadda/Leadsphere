import { useEffect, useState } from "react";
import { MorphingInfinity } from "@/components/morphing-infinity";

export function PageLoader({ label = "Loading..." }: { label?: string }) {
  return (
    <div
      className="min-h-[70vh] flex flex-col items-center justify-center gap-4 px-4 text-center"
      role="status"
      aria-live="polite"
    >
      <MorphingInfinity className="size-24 text-primary" />
      <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-muted-foreground">
        {label}
      </span>
    </div>
  );
}

export function InitialPageLoader() {
  const [phase, setPhase] = useState<"visible" | "fading" | "hidden">("visible");

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setPhase("hidden");
      return undefined;
    }

    let fadeTimer = 0;
    let hideTimer = 0;

    const beginExit = () => {
      fadeTimer = window.setTimeout(() => {
        setPhase("fading");
        hideTimer = window.setTimeout(() => setPhase("hidden"), 350);
      }, 900);
    };

    if (document.readyState === "complete") {
      beginExit();
    } else {
      window.addEventListener("load", beginExit, { once: true });
    }

    const fallbackTimer = window.setTimeout(() => {
      setPhase("fading");
      hideTimer = window.setTimeout(() => setPhase("hidden"), 350);
    }, 2400);

    return () => {
      window.removeEventListener("load", beginExit);
      window.clearTimeout(fadeTimer);
      window.clearTimeout(hideTimer);
      window.clearTimeout(fallbackTimer);
    };
  }, []);

  if (phase === "hidden") return null;

  return (
    <div
      aria-hidden={phase === "fading"}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center gap-4 bg-background transition-opacity duration-300 ${
        phase === "fading" ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <MorphingInfinity className="size-24 text-primary" />
      <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-muted-foreground">
        LeadSphere Solutions
      </span>
    </div>
  );
}
