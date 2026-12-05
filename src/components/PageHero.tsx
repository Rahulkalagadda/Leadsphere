import { motion, useReducedMotion } from "motion/react";

interface PageHeroProps {
  badge: string;
  title: string;
  accent: string;
  description: string;
}

export function PageHero({ badge, title, accent, description }: PageHeroProps) {
  const reduced = useReducedMotion();

  return (
    <section className="relative overflow-hidden pt-12 pb-16">
      <div className="hero-grid opacity-40" />
      <div className="container relative z-10 text-center max-w-4xl mx-auto">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="hero-badge mx-auto mb-6"
        >
          <span className="badge-pulse" />
          {badge}
        </motion.div>

        <motion.h1
          initial={reduced ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-4xl md:text-6xl font-extrabold tracking-tight leading-[1.12]"
        >
          {title}
          <br />
          <span className="gradient-text">{accent}</span>
        </motion.h1>

        <motion.p
          initial={reduced ? false : { opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-6 text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed"
        >
          {description}
        </motion.p>
      </div>
    </section>
  );
}
