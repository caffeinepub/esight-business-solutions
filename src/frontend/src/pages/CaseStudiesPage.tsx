import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Building2,
  GraduationCap,
  ShoppingCart,
  Stethoscope,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { motion } from "motion/react";
import { PageHero } from "../components/shared/PageHero";
import { useCaseStudies } from "../hooks/useQueries";

const industryIcons: Record<string, LucideIcon> = {
  "Real Estate": Building2,
  Healthcare: Stethoscope,
  eCommerce: ShoppingCart,
  Education: GraduationCap,
};

export function CaseStudiesPage() {
  const { data: caseStudies = [] } = useCaseStudies();

  return (
    <>
      <PageHero
        badge="Case Studies"
        title="Real Problems."
        titleHighlight="Real Solutions. Real Results."
        description="Detailed breakdowns of how we helped businesses overcome technology and growth challenges."
        breadcrumbs={[{ label: "Case Studies" }]}
      />

      <section
        className="py-20 lg:py-28 section-divider"
        style={{ background: "oklch(0.09 0.005 260)" }}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {caseStudies.length === 0 ? (
            <div
              className="text-center py-20"
              data-ocid="case_studies.empty_state"
            >
              <p className="text-muted-foreground">Case studies coming soon.</p>
            </div>
          ) : (
            <div className="space-y-8">
              {caseStudies.map((study, i) => {
                const Icon = industryIcons[study.industry] || Building2;
                return (
                  <motion.article
                    key={study.title}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.08 }}
                    className="stripe-card bg-card p-8 lg:p-10"
                    data-ocid={`case_studies.item.${i + 1}`}
                  >
                    <div className="flex items-start gap-4 mb-6">
                      <div
                        className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={{ background: "oklch(0.55 0.22 275 / 0.08)" }}
                      >
                        <Icon
                          className="w-5 h-5"
                          style={{ color: "oklch(0.89 0.18 95)" }}
                        />
                      </div>
                      <div>
                        <Badge
                          variant="secondary"
                          className="text-xs mb-2 bg-surface-2 text-muted-foreground border-0 rounded-full"
                        >
                          {study.industry}
                        </Badge>
                        <h2
                          className="font-display font-extrabold text-xl lg:text-2xl text-foreground"
                          style={{ letterSpacing: "-0.022em" }}
                        >
                          {study.title}
                        </h2>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                      {/* Challenge */}
                      <div className="p-5 rounded-lg bg-surface-2 border border-border">
                        <p className="text-xs font-bold uppercase tracking-wider text-brand-red mb-3">
                          The Challenge
                        </p>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {study.challenge}
                        </p>
                      </div>

                      {/* Solution */}
                      <div className="p-5 rounded-lg bg-surface-2 border border-border">
                        <p className="text-xs font-bold uppercase tracking-wider text-brand-violet mb-3">
                          Our Solution
                        </p>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {study.solution}
                        </p>
                      </div>

                      {/* Results */}
                      <div
                        className="p-5 rounded-lg"
                        style={{
                          background: "oklch(0.65 0.18 160 / 0.06)",
                          border: "1px solid oklch(0.65 0.18 160 / 0.15)",
                        }}
                      >
                        <p className="text-xs font-bold uppercase tracking-wider text-brand-green mb-3">
                          The Results
                        </p>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {study.results}
                        </p>
                      </div>
                    </div>

                    {/* Technologies */}
                    <div className="mt-5 pt-5 border-t border-border flex flex-wrap gap-2 items-center">
                      <span className="text-xs text-muted-foreground font-medium">
                        Technologies:
                      </span>
                      {study.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded-full text-xs bg-surface-2 border border-border text-muted-foreground"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </motion.article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-16 relative overflow-hidden noise-overlay gradient-mesh-animated"
        style={{ isolation: "isolate" }}
      >
        <div
          className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative"
          style={{ zIndex: 2 }}
        >
          <h2
            className="font-display text-2xl font-extrabold text-white mb-3"
            style={{ letterSpacing: "-0.022em" }}
          >
            Want Results Like These?
          </h2>
          <p
            className="mb-6 text-sm max-w-md mx-auto"
            style={{ color: "oklch(0.45 0.01 260)" }}
          >
            Let's talk about your business challenge and how we can help.
          </p>
          <Button
            asChild
            className="bg-card text-foreground font-semibold rounded-full px-8 hover:bg-card/90 transition-colors"
            data-ocid="case_studies.cta.primary_button"
          >
            <Link to="/contact">
              Book a Consultation <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
