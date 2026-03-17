import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Building2,
  GraduationCap,
  Landmark,
  Rocket,
  Stethoscope,
} from "lucide-react";
import { motion } from "motion/react";
import { PageHero } from "../components/shared/PageHero";

const industryData = [
  {
    icon: Building2,
    slug: "real-estate",
    name: "Real Estate",
    tagline: "Technology for Realtors Who Refuse to Lose Leads",
    description:
      "CRM systems, property portals, and WhatsApp automation that help real estate businesses manage leads, automate follow-ups, and close deals faster.",
    services: [
      "Real Estate CRM",
      "Property Portal",
      "Lead Automation",
      "Broker Management",
    ],
  },
  {
    icon: Stethoscope,
    slug: "healthcare",
    name: "Healthcare",
    tagline: "Healthcare Software That Actually Works for Doctors",
    description:
      "Clinic management software, patient records, appointment systems, and billing solutions designed specifically for healthcare providers.",
    services: [
      "Clinic Management",
      "Patient Records",
      "Billing System",
      "Lab Management",
    ],
  },
  {
    icon: GraduationCap,
    slug: "education",
    name: "Education",
    tagline: "Transform Your Institution with Smart Technology",
    description:
      "Student information systems, fee management, timetable management, and parent communication platforms for schools, colleges, and coaching centers.",
    services: [
      "Student ERP",
      "Fee Management",
      "Attendance System",
      "Parent Portal",
    ],
  },
  {
    icon: Landmark,
    slug: "temple",
    name: "Religious Institutions",
    tagline: "Serving Devotees Better with Smart Temple Management",
    description:
      "Specialized temple management software for vazhipad booking, donation management, event coordination, and devotee communication.",
    services: [
      "Vazhipad Booking",
      "Donation Management",
      "Event Management",
      "Devotee Database",
    ],
  },
  {
    icon: Rocket,
    slug: "startups",
    name: "Startups",
    tagline: "The Tech Partner That Helps You Scale Fast",
    description:
      "MVP development, product strategy, technical architecture, and growth hacking for startups that need to move fast without breaking things.",
    services: [
      "MVP Development",
      "Product Strategy",
      "Technical Architecture",
      "Growth Hacking",
    ],
  },
];

export function IndustriesPage() {
  return (
    <>
      <PageHero
        badge="Industries"
        title="Deep Domain Expertise in"
        titleHighlight="Your Industry"
        description="We don't build generic solutions. We've worked deeply in each industry and understand the specific challenges, regulations, and workflows that matter."
        breadcrumbs={[{ label: "Industries" }]}
      />

      <section
        className="py-20 lg:py-28 section-divider"
        style={{ background: "oklch(0.09 0.005 260)" }}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-4">
            {industryData.map((industry, i) => (
              <motion.div
                key={industry.slug}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                data-ocid={`industries.item.${i + 1}`}
              >
                <div className="stripe-card bg-card p-8 group">
                  <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                    <div
                      className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: "oklch(0.55 0.22 275 / 0.08)" }}
                    >
                      <industry.icon
                        className="w-7 h-7"
                        style={{ color: "oklch(0.89 0.18 95)" }}
                      />
                    </div>
                    <div className="flex-1">
                      <h2
                        className="font-display font-extrabold text-xl text-foreground mb-1 group-hover:text-brand-violet transition-colors"
                        style={{ letterSpacing: "-0.02em" }}
                      >
                        {industry.name}
                      </h2>
                      <p
                        className="text-sm font-medium mb-3"
                        style={{ color: "oklch(0.89 0.18 95)" }}
                      >
                        {industry.tagline}
                      </p>
                      <p className="text-muted-foreground leading-relaxed mb-4 max-w-2xl">
                        {industry.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {industry.services.map((s) => (
                          <span
                            key={s}
                            className="px-2.5 py-1 rounded-full text-xs font-medium bg-surface-2 border border-border text-muted-foreground"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="flex-shrink-0">
                      <Button
                        asChild
                        variant="outline"
                        className="border border-border text-foreground rounded-full hover:bg-surface-2 bg-transparent group/btn"
                      >
                        <Link
                          to="/industries/$industrySlug"
                          params={{ industrySlug: industry.slug }}
                        >
                          Explore{" "}
                          <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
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
            Don't See Your Industry?
          </h2>
          <p
            className="mb-6 max-w-md mx-auto text-sm"
            style={{ color: "oklch(0.45 0.01 260)" }}
          >
            We've worked across many more sectors. Tell us about your business.
          </p>
          <Button
            asChild
            className="bg-card text-foreground font-semibold rounded-full px-8 hover:bg-card/90 transition-colors"
            data-ocid="industries.cta.primary_button"
          >
            <Link to="/contact">Talk to Us</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
