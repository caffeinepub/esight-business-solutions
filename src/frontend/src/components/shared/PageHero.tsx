import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { motion } from "motion/react";

interface Breadcrumb {
  label: string;
  href?: string;
}

interface PageHeroProps {
  badge?: string;
  title: string;
  titleHighlight?: string;
  description?: string;
  breadcrumbs?: Breadcrumb[];
}

export function PageHero({
  badge,
  title,
  titleHighlight,
  description,
  breadcrumbs,
}: PageHeroProps) {
  return (
    <section
      className="relative pt-28 pb-16 lg:pt-32 lg:pb-20 overflow-hidden"
      style={{ background: "oklch(0.07 0.005 260)" }}
    >
      {/* Grid lines background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(oklch(1 0 0 / 0.03) 1px, transparent 1px), linear-gradient(90deg, oklch(1 0 0 / 0.03) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      {/* Yellow top accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, oklch(0.89 0.18 95 / 0.6), transparent)",
        }}
      />

      <div
        className="container mx-auto px-4 sm:px-6 lg:px-8 relative"
        style={{ zIndex: 2 }}
      >
        {/* Breadcrumbs */}
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav
            className="flex items-center gap-1 text-sm mb-6"
            style={{ color: "oklch(0.40 0.01 260)" }}
            aria-label="Breadcrumb"
          >
            <Link
              to="/"
              className="transition-colors hover:text-white"
              style={{ color: "oklch(0.40 0.01 260)" }}
            >
              Home
            </Link>
            {breadcrumbs.map((crumb) => (
              <span key={crumb.label} className="flex items-center gap-1">
                <ChevronRight className="w-3.5 h-3.5 opacity-40" />
                {crumb.href ? (
                  <Link
                    to={crumb.href}
                    className="hover:text-white transition-colors"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span style={{ color: "oklch(0.65 0.01 260)" }}>
                    {crumb.label}
                  </span>
                )}
              </span>
            ))}
          </nav>
        )}

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl"
        >
          {badge && <p className="eyebrow mb-5">{badge}</p>}
          <h1
            className="font-display font-extrabold text-white mb-4"
            style={{
              fontSize: "clamp(2.4rem, 6vw, 4.5rem)",
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
            }}
          >
            {title}
            {titleHighlight && (
              <>
                {" "}
                <span style={{ color: "oklch(0.89 0.18 95)" }}>
                  {titleHighlight}
                </span>
              </>
            )}
          </h1>
          {description && (
            <p
              className="text-lg leading-relaxed"
              style={{ color: "oklch(0.50 0.01 260)" }}
            >
              {description}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
