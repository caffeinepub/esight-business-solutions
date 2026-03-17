import { Button } from "@/components/ui/button";
import { Link, useParams } from "@tanstack/react-router";
import { ArrowRight, CheckCircle } from "lucide-react";
import * as LucideIcons from "lucide-react";
import { motion } from "motion/react";
import type React from "react";
import { PageHero } from "../components/shared/PageHero";
import { services } from "../data/staticData";

export function ServiceDetailPage() {
  const { serviceSlug } = useParams({ strict: false }) as {
    serviceSlug: string;
  };
  const service = services.find((s) => s.slug === serviceSlug);

  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface-1">
        <div className="text-center">
          <h1 className="font-display text-4xl font-black text-foreground mb-4 tracking-tight">
            Service Not Found
          </h1>
          <Button
            asChild
            className="text-white rounded-full"
            style={{ background: "oklch(0.89 0.18 95)" }}
          >
            <Link to="/services">Back to Services</Link>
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
  )[service.icon];

  return (
    <>
      <PageHero
        badge="eSight Services"
        title={service.title}
        titleHighlight={service.tagline}
        description={service.description}
        breadcrumbs={[
          { label: "Services", href: "/services" },
          { label: service.title },
        ]}
      />

      <section
        className="py-20 lg:py-28 section-divider"
        style={{ background: "oklch(0.09 0.005 260)" }}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main content */}
            <div className="lg:col-span-2 space-y-10">
              {/* What's included */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <h2 className="font-display text-2xl font-black text-foreground mb-6 tracking-tight">
                  What's Included
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {service.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-start gap-3 p-4 rounded-lg bg-surface-2 border border-border"
                    >
                      <CheckCircle
                        className="w-4 h-4 mt-0.5 flex-shrink-0"
                        style={{ color: "oklch(0.89 0.18 95)" }}
                      />
                      <span className="text-sm text-foreground/80">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Technologies */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <h2 className="font-display text-2xl font-black text-foreground mb-6 tracking-tight">
                  Technologies We Use
                </h2>
                <div className="flex flex-wrap gap-3">
                  {service.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-4 py-2 rounded-full text-sm font-medium"
                      style={{
                        background: "oklch(0.55 0.22 275 / 0.06)",
                        border: "1px solid oklch(0.55 0.22 275 / 0.15)",
                        color: "oklch(0.89 0.18 95)",
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>

              {/* Why Choose eSight for this service */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <h2 className="font-display text-2xl font-black text-foreground mb-6 tracking-tight">
                  Why Choose eSight
                </h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    When you hire eSight for {service.title.toLowerCase()},
                    you're not getting a generic template or a junior developer
                    following a checklist. You're getting a team that has
                    delivered this service across diverse industries and refined
                    our process over 8+ years.
                  </p>
                  <p>
                    We start every engagement with strategy — understanding your
                    business goals, your users, and what success actually looks
                    like. This ensures what we build is not just technically
                    correct but commercially effective.
                  </p>
                  <p>
                    After delivery, we stay engaged. We monitor performance, fix
                    issues proactively, and help you scale what's working. Our
                    clients don't just buy a project — they gain a technology
                    partner.
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Sidebar */}
            <div className="space-y-5">
              {/* Quick contact */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="stripe-card bg-card p-6 sticky top-24"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 text-brand-violet"
                  style={{ background: "oklch(0.55 0.22 275 / 0.08)" }}
                >
                  {IconComponent && <IconComponent className="w-5 h-5" />}
                </div>
                <h3 className="font-display font-bold text-foreground mb-2 tracking-tight">
                  Get a Quote
                </h3>
                <p className="text-sm text-muted-foreground mb-2">
                  Starting from:{" "}
                  <span className="text-brand-orange font-semibold">
                    {service.pricing}
                  </span>
                </p>
                <p className="text-sm text-muted-foreground mb-5">
                  Free consultation. We'll assess your needs and give you a
                  transparent quote.
                </p>
                <Button
                  asChild
                  className="w-full text-white font-semibold rounded-full mb-3 transition-colors"
                  style={{ background: "oklch(0.89 0.18 95)" }}
                  data-ocid="service_detail.primary_button"
                >
                  <Link to="/contact">
                    Start a Project <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="w-full border border-border rounded-full text-foreground hover:bg-surface-2 bg-transparent"
                  data-ocid="service_detail.secondary_button"
                >
                  <a
                    href="https://wa.me/919876543210"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Chat on WhatsApp
                  </a>
                </Button>

                <div className="mt-6 pt-5 border-t border-border">
                  <p className="text-xs text-muted-foreground text-center">
                    Trusted by 50+ businesses across India & the Gulf
                  </p>
                </div>
              </motion.div>

              {/* Other services */}
              <div className="stripe-card bg-card p-5">
                <h3 className="font-semibold text-sm text-foreground mb-3 tracking-tight">
                  Other Services
                </h3>
                <div className="space-y-2">
                  {services
                    .filter((s) => s.slug !== serviceSlug)
                    .slice(0, 5)
                    .map((s) => (
                      <Link
                        key={s.slug}
                        to="/services/$serviceSlug"
                        params={{ serviceSlug: s.slug }}
                        className="block text-sm text-muted-foreground hover:text-brand-violet transition-colors py-1"
                      >
                        → {s.title}
                      </Link>
                    ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
