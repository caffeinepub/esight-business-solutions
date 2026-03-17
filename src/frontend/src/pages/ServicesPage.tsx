import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Bot,
  Code2,
  Database,
  Globe,
  MessageCircle,
  ShoppingCart,
  Smartphone,
  TrendingUp,
} from "lucide-react";
import { motion } from "motion/react";
import { PageHero } from "../components/shared/PageHero";

const services = [
  {
    icon: Globe,
    slug: "website-design",
    title: "Website Design & Development",
    description:
      "Corporate, portfolio, and dynamic websites built for SEO and conversions. Every site is custom-designed, mobile-first, and optimized for Google and AI search.",
    highlights: [
      "Corporate Websites",
      "Portfolio Sites",
      "Dynamic Web Apps",
      "SEO-Optimized Sites",
    ],
  },
  {
    icon: Code2,
    slug: "web-applications",
    title: "Web Applications & Custom Software",
    description:
      "ERP systems, CRM platforms, management dashboards, and internal business tools. We build software that fits your exact workflow.",
    highlights: [
      "ERP Systems",
      "CRM Platforms",
      "Business Dashboards",
      "Internal Tools",
    ],
  },
  {
    icon: ShoppingCart,
    slug: "ecommerce",
    title: "eCommerce Development",
    description:
      "Online stores built on Shopify, WooCommerce, or fully custom platforms — all designed to maximize conversions and average order value.",
    highlights: [
      "Shopify Stores",
      "WooCommerce",
      "Custom Platforms",
      "Multi-Vendor Markets",
    ],
  },
  {
    icon: Smartphone,
    slug: "mobile-apps",
    title: "Mobile App Development",
    description:
      "Android and iOS apps built with Flutter for native performance on both platforms. From B2B field tools to consumer-facing apps.",
    highlights: [
      "Flutter Apps",
      "Android & iOS",
      "Business Applications",
      "Consumer Apps",
    ],
  },
  {
    icon: Bot,
    slug: "ai-automation",
    title: "AI Automation Solutions",
    description:
      "AI chatbots, workflow automation, intelligent document processing, and AI-powered customer support systems that work 24/7.",
    highlights: [
      "AI Chatbots",
      "Workflow Automation",
      "AI Customer Support",
      "Process Automation",
    ],
  },
  {
    icon: TrendingUp,
    slug: "digital-marketing",
    title: "Digital Marketing & Growth",
    description:
      "Data-driven digital marketing focused on revenue. SEO, AEO, Google Ads, Meta Ads, Social Media Management, and Lead Generation campaigns.",
    highlights: [
      "SEO & AEO",
      "Google & Meta Ads",
      "Social Media",
      "Lead Generation",
    ],
  },
  {
    icon: MessageCircle,
    slug: "whatsapp-automation",
    title: "WhatsApp Automation Solutions",
    description:
      "WhatsApp Business API integration with intelligent chatbots, automated follow-up sequences, broadcast campaigns, and CRM integration.",
    highlights: [
      "Chatbot Development",
      "Broadcast Campaigns",
      "CRM Integration",
      "Multi-Agent Inbox",
    ],
  },
  {
    icon: Database,
    slug: "erp-crm",
    title: "ERP & CRM Solutions",
    description:
      "Complete business ERP and sales CRM systems with inventory management, HR modules, financial integration, and real-time dashboards.",
    highlights: [
      "Business ERP",
      "Sales CRM",
      "Inventory System",
      "Workflow Automation",
    ],
  },
];

export function ServicesPage() {
  return (
    <>
      <PageHero
        badge="Our Services"
        title="Full-Service Technology"
        titleHighlight="Solutions"
        description="From a lead-generating website to a complete business ERP — we deliver end-to-end technology and digital marketing solutions."
        breadcrumbs={[{ label: "Services" }]}
      />

      <section
        className="py-20 lg:py-28 section-divider"
        style={{ background: "oklch(0.09 0.005 260)" }}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-4">
            {services.map((service, i) => (
              <motion.div
                key={service.slug}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: Math.min(i * 0.06, 0.3) }}
                data-ocid={`services.item.${i + 1}`}
              >
                <div className="stripe-card bg-card p-8 group">
                  <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: "oklch(0.55 0.22 275 / 0.08)" }}
                    >
                      <service.icon
                        className="w-6 h-6"
                        style={{ color: "oklch(0.89 0.18 95)" }}
                      />
                    </div>
                    <div className="flex-1">
                      <h2
                        className="font-display font-bold text-xl text-foreground mb-2 group-hover:text-brand-violet transition-colors"
                        style={{ letterSpacing: "-0.02em" }}
                      >
                        {service.title}
                      </h2>
                      <p className="text-muted-foreground leading-relaxed mb-4 max-w-2xl">
                        {service.description}
                      </p>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {service.highlights.map((h) => (
                          <span
                            key={h}
                            className="px-2.5 py-1 rounded-full text-xs font-medium bg-surface-2 border border-border text-muted-foreground"
                          >
                            {h}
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
                          to="/services/$serviceSlug"
                          params={{ serviceSlug: service.slug }}
                        >
                          Learn More{" "}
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
        className="py-20 relative overflow-hidden noise-overlay gradient-mesh-animated"
        style={{ isolation: "isolate" }}
      >
        <div
          className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative"
          style={{ zIndex: 2 }}
        >
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2
              className="font-display text-3xl lg:text-4xl font-extrabold text-white mb-4"
              style={{ letterSpacing: "-0.025em" }}
            >
              Not Sure Which Service You Need?
            </h2>
            <p
              className="mb-8 max-w-lg mx-auto"
              style={{ color: "oklch(0.45 0.01 260)" }}
            >
              Tell us your business challenge and we'll recommend the right
              solution.
            </p>
            <Button
              asChild
              size="lg"
              className="bg-card text-foreground font-semibold rounded-full px-8 h-12 hover:bg-card/90 transition-colors"
              data-ocid="services.cta.primary_button"
            >
              <Link to="/contact">
                Book a Free Consultation <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </>
  );
}
