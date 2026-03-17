import { Button } from "@/components/ui/button";
import { Link, useParams } from "@tanstack/react-router";
import { ArrowRight, CheckCircle } from "lucide-react";
import * as LucideIcons from "lucide-react";
import { motion } from "motion/react";
import type React from "react";
import { PageHero } from "../components/shared/PageHero";
import { industries } from "../data/staticData";

export function IndustryDetailPage() {
  const { industrySlug } = useParams({ strict: false }) as {
    industrySlug: string;
  };
  const industry = industries.find((ind) => ind.slug === industrySlug);

  if (!industry) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface-1">
        <div className="text-center">
          <h1 className="font-display text-4xl font-black text-foreground mb-4 tracking-tight">
            Industry Not Found
          </h1>
          <Button
            asChild
            className="text-white rounded-full"
            style={{ background: "oklch(0.89 0.18 95)" }}
          >
            <Link to="/industries">Back to Industries</Link>
          </Button>
        </div>
      </div>
    );
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const IconComponent = (
    LucideIcons as unknown as Record<
      string,
      React.ComponentType<{ className?: string }>
    >
  )[industry.icon];

  return (
    <>
      <PageHero
        badge={industry.name}
        title={industry.tagline}
        titleHighlight=""
        description={industry.description}
        breadcrumbs={[
          { label: "Industries", href: "/industries" },
          { label: industry.name },
        ]}
      />

      <section
        className="py-20 lg:py-28 section-divider"
        style={{ background: "oklch(0.09 0.005 260)" }}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-10">
              {/* Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <div className="grid grid-cols-3 gap-4">
                  {industry.stats.map((stat, i) => (
                    <div
                      key={stat.label}
                      className="stripe-card bg-card p-5 text-center"
                      data-ocid={`industry_detail.stats.item.${i + 1}`}
                    >
                      <p
                        className="font-display text-2xl font-black mb-1"
                        style={{
                          color: "oklch(0.89 0.18 95)",
                          letterSpacing: "-0.025em",
                        }}
                      >
                        {stat.value}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Services */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <h2 className="font-display text-2xl font-black text-foreground mb-6 tracking-tight">
                  What We Build for {industry.name}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {industry.services.map((service) => (
                    <div
                      key={service}
                      className="flex items-center gap-3 p-4 rounded-lg bg-surface-2 border border-border"
                    >
                      <CheckCircle
                        className="w-4 h-4 flex-shrink-0"
                        style={{ color: "oklch(0.89 0.18 95)" }}
                      />
                      <span className="text-sm text-foreground/80 font-medium">
                        {service}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Why We're Different */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <h2 className="font-display text-2xl font-black text-foreground mb-4 tracking-tight">
                  Why eSight for {industry.name}?
                </h2>
                <div className="space-y-3 text-muted-foreground leading-relaxed">
                  <p>
                    We've worked with {industry.stats[2]?.value ?? "multiple"}{" "}
                    {industry.name.toLowerCase()} clients and built our
                    understanding of the industry's specific needs through
                    real-world projects — not assumptions.
                  </p>
                  <p>
                    Our team understands the workflow, the compliance
                    requirements, the user personas, and what makes software
                    work in the real world of {industry.name.toLowerCase()}.
                    This domain expertise is what separates our solutions from
                    generic software.
                  </p>
                  <p>
                    Every solution we've built for {industry.name.toLowerCase()}{" "}
                    clients has been designed to solve actual problems and
                    deliver measurable results. We track outcomes, not just
                    deliverables.
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Sidebar */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="stripe-card bg-card p-6 sticky top-24"
              >
                {IconComponent && (
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 text-brand-violet"
                    style={{ background: "oklch(0.55 0.22 275 / 0.08)" }}
                  >
                    <IconComponent className="w-6 h-6" />
                  </div>
                )}
                <h3 className="font-display font-bold text-foreground mb-2 tracking-tight">
                  Let's Talk About Your Project
                </h3>
                <p className="text-sm text-muted-foreground mb-5">
                  Free consultation. We'll understand your specific needs and
                  show you what we've built for similar businesses.
                </p>
                <Button
                  asChild
                  className="w-full text-white font-semibold rounded-full mb-3 transition-colors"
                  style={{ background: "oklch(0.89 0.18 95)" }}
                  data-ocid="industry_detail.primary_button"
                >
                  <Link to="/contact">
                    Get a Free Consultation{" "}
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="w-full border border-border rounded-full text-foreground hover:bg-surface-2 bg-transparent"
                  data-ocid="industry_detail.secondary_button"
                >
                  <Link to="/portfolio">See Our Work</Link>
                </Button>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
