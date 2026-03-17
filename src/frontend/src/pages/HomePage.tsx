import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Award,
  Bot,
  Building2,
  CheckCircle,
  Code2,
  Database,
  Globe,
  GraduationCap,
  Landmark,
  MapPin,
  MessageCircle,
  Quote,
  Rocket,
  ShoppingCart,
  Smartphone,
  Star,
  Stethoscope,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import {
  AnimatePresence,
  type Variants,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { useEffect, useRef, useState } from "react";
import {
  SiFlutter,
  SiLaravel,
  SiNodedotjs,
  SiReact,
  SiWordpress,
} from "react-icons/si";
import { SectionHeader } from "../components/shared/SectionHeader";
import { useTestimonials } from "../hooks/useQueries";

/* ─── Data ──────────────────────────────────────────────────────────── */

const services = [
  {
    icon: Globe,
    title: "Website Design & Development",
    desc: "Corporate, portfolio, and dynamic websites built for SEO and conversions.",
    href: "/services/website-design",
  },
  {
    icon: Code2,
    title: "Web Applications & Custom Software",
    desc: "ERP, CRM, dashboards, and custom business tools built for scale.",
    href: "/services/web-applications",
  },
  {
    icon: ShoppingCart,
    title: "eCommerce Development",
    desc: "Shopify, WooCommerce, and custom platforms designed to sell.",
    href: "/services/ecommerce",
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    desc: "Android, iOS, and Flutter apps for business and consumer use.",
    href: "/services/mobile-apps",
  },
  {
    icon: Bot,
    title: "AI Automation Solutions",
    desc: "AI chatbots, workflow automation, and intelligent business systems.",
    href: "/services/ai-automation",
  },
  {
    icon: TrendingUp,
    title: "Digital Marketing & Growth",
    desc: "SEO, AEO, Google Ads, Meta Ads, Social Media, and Lead Gen.",
    href: "/services/digital-marketing",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp Automation",
    desc: "Turn WhatsApp into your #1 sales and customer service channel.",
    href: "/services/whatsapp-automation",
  },
  {
    icon: Database,
    title: "ERP & CRM Solutions",
    desc: "The operational backbone your growing business needs.",
    href: "/services/erp-crm",
  },
];

const industries = [
  { icon: Building2, name: "Real Estate", href: "/industries/real-estate" },
  { icon: Stethoscope, name: "Healthcare", href: "/industries/healthcare" },
  { icon: GraduationCap, name: "Education", href: "/industries/education" },
  {
    icon: Landmark,
    name: "Religious Institutions",
    href: "/industries/temple",
  },
  { icon: Rocket, name: "Startups", href: "/industries/startups" },
];

const technologies = [
  { Icon: SiLaravel, name: "Laravel" },
  { Icon: SiReact, name: "React" },
  { Icon: SiNodedotjs, name: "Node.js" },
  { Icon: SiFlutter, name: "Flutter" },
  { Icon: SiWordpress, name: "WordPress" },
];

const whyChooseUs = [
  {
    icon: Award,
    title: "8+ Years of Expertise",
    desc: "Over 8 years building technology solutions for businesses across India and the Gulf.",
  },
  {
    icon: MapPin,
    title: "7+ Countries Served",
    desc: "Clients in India, UAE, Saudi Arabia, Oman, UK, USA, and Australia trust our work.",
  },
  {
    icon: Zap,
    title: "AI & SEO Ready",
    desc: "Every website and software we build is optimized for Google and AI search engines.",
  },
  {
    icon: Users,
    title: "Dedicated Team",
    desc: "Your project gets a dedicated team — not freelancers juggling 20 projects at once.",
  },
  {
    icon: CheckCircle,
    title: "Custom Built, Always",
    desc: "We build exactly what your business needs — no templates, no compromises.",
  },
  {
    icon: Code2,
    title: "End-to-End Partner",
    desc: "From strategy to design, development, launch, and ongoing growth — we handle it all.",
  },
];

const stats = [
  { value: 8, suffix: "+", label: "Years Experience" },
  { value: 150, suffix: "+", label: "Projects Delivered" },
  { value: 7, suffix: "+", label: "Countries" },
  { value: 98, suffix: "%", label: "Client Satisfaction" },
];

const featuredProjects = [
  {
    title: "PropNest Real Estate CRM",
    category: "Software",
    result: "2x conversion rate",
    image: "/assets/generated/portfolio-software.dim_800x600.jpg",
  },
  {
    title: "Krishnan Clinic Management",
    category: "Healthcare Software",
    result: "4hrs saved daily",
    image: "/assets/generated/portfolio-mobile-app.dim_800x600.jpg",
  },
  {
    title: "Bloom & Co. eCommerce",
    category: "eCommerce",
    result: "₹50L monthly GMV",
    image: "/assets/generated/portfolio-ecommerce.dim_800x600.jpg",
  },
  {
    title: "Summit Education ERP",
    category: "ERP System",
    result: "3 campuses digitized",
    image: null,
  },
  {
    title: "Temple Management System",
    category: "Billing Software",
    result: "3000+ bookings/mo",
    image: null,
  },
];

/* ─── Animated counter ──────────────────────────────────────────────── */

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 1400;
    const increment = value / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <span
      ref={ref}
      className="font-display font-black tabular-nums"
      style={{
        color: "oklch(0.89 0.18 95)",
        fontSize: "clamp(2.5rem, 5vw, 3.5rem)",
        letterSpacing: "-0.04em",
        lineHeight: 1,
      }}
    >
      {count}
      {suffix}
    </span>
  );
}

/* ─── Scroll progress bar ───────────────────────────────────────────── */

function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return (
    <motion.div
      className="fixed top-0 left-0 right-0 z-[9999] h-[2px] origin-left"
      style={{
        scaleX,
        background: "oklch(0.89 0.18 95)",
      }}
    />
  );
}

/* ─── Hero variants ─────────────────────────────────────────────────── */

const heroVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const heroItemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
  },
};

/* ─── Main Component ─────────────────────────────────────────────────── */

export function HomePage() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const heroRef = useRef<HTMLElement>(null);
  const isHeroInView = useInView(heroRef, { once: false });
  const prefersReducedMotion = useReducedMotion();

  const { scrollY } = useScroll();
  const bgY = useTransform(
    scrollY,
    [0, 600],
    [0, prefersReducedMotion ? 0 : 80],
  );
  const contentOpacity = useTransform(scrollY, [0, 400], [1, 0]);
  const contentY = useTransform(
    scrollY,
    [0, 400],
    [0, prefersReducedMotion ? 0 : -30],
  );
  const chevronOpacity = useTransform(scrollY, [0, 100], [1, 0]);

  const { data: testimonials = [] } = useTestimonials();

  useEffect(() => {
    if (testimonials.length < 2) return;
    const t = setInterval(
      () => setCurrentTestimonial((p) => (p + 1) % testimonials.length),
      5000,
    );
    return () => clearInterval(t);
  }, [testimonials.length]);

  return (
    <>
      <ScrollProgressBar />

      {/* ─── HERO ────────────────────────────────────────────────────── */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center overflow-hidden"
        style={{ background: "oklch(0.07 0.005 260)" }}
      >
        {/* Grid lines background — parallax */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{ y: bgY }}
        >
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(oklch(1 0 0 / 0.04) 1px, transparent 1px), linear-gradient(90deg, oklch(1 0 0 / 0.04) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />
        </motion.div>

        {/* Yellow glow in corner */}
        <div
          className="absolute top-0 right-0 pointer-events-none"
          style={{
            width: "600px",
            height: "600px",
            background:
              "radial-gradient(ellipse at top right, oklch(0.89 0.18 95 / 0.07) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute bottom-0 left-0 pointer-events-none"
          style={{
            width: "400px",
            height: "400px",
            background:
              "radial-gradient(ellipse at bottom left, oklch(0.78 0.12 200 / 0.05) 0%, transparent 70%)",
          }}
        />

        {/* Yellow top line */}
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{
            background:
              "linear-gradient(90deg, transparent, oklch(0.89 0.18 95 / 0.6), transparent)",
          }}
        />

        <div
          className="container mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24 relative"
          style={{ zIndex: 2 }}
        >
          <motion.div
            className="max-w-5xl"
            variants={heroVariants}
            initial="hidden"
            animate="visible"
            style={{ opacity: contentOpacity, y: contentY }}
          >
            {/* Eyebrow */}
            <motion.p className="eyebrow mb-6" variants={heroItemVariants}>
              IT & Digital Growth Partner · Kerala, India
            </motion.p>

            {/* Massive headline */}
            <motion.h1
              className="font-display font-black text-white mb-8"
              style={{
                fontSize: "clamp(3rem, 9vw, 7rem)",
                lineHeight: 0.95,
                letterSpacing: "-0.04em",
              }}
              variants={heroItemVariants}
            >
              Transforming
              <br />
              Businesses with
              <br />
              <span style={{ color: "oklch(0.89 0.18 95)" }}>Technology</span>
            </motion.h1>

            {/* Sub-headline */}
            <motion.p
              className="text-lg mb-3 max-w-2xl leading-relaxed"
              style={{ color: "oklch(0.55 0.01 260)", fontWeight: 500 }}
              variants={heroItemVariants}
            >
              Custom Software • Websites • Mobile Apps • AI Automation • Digital
              Marketing
            </motion.p>

            <motion.p
              className="text-base mb-10 max-w-xl leading-relaxed"
              style={{ color: "oklch(0.40 0.01 260)" }}
              variants={heroItemVariants}
            >
              A full-service technology partner helping businesses across India
              and the Gulf scale faster with custom software, intelligent
              automation, and data-driven marketing.
            </motion.p>

            {/* CTAs */}
            <motion.div
              className="flex flex-wrap gap-3"
              variants={heroItemVariants}
            >
              <Button
                asChild
                size="lg"
                className="font-bold rounded px-8 h-12 transition-all duration-200"
                style={{
                  background: "oklch(0.89 0.18 95)",
                  color: "oklch(0.08 0 0)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background =
                    "oklch(0.95 0.12 80)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background =
                    "oklch(0.89 0.18 95)";
                }}
                data-ocid="hero.primary_button"
              >
                <Link to="/contact">
                  Start a Project <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded px-8 h-12 font-semibold transition-all duration-200"
                style={{
                  background: "transparent",
                  border: "1px solid oklch(0.3 0.005 260)",
                  color: "oklch(0.75 0.005 260)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor =
                    "oklch(0.89 0.18 95 / 0.5)";
                  (e.currentTarget as HTMLElement).style.color =
                    "oklch(0.97 0 0)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor =
                    "oklch(0.3 0.005 260)";
                  (e.currentTarget as HTMLElement).style.color =
                    "oklch(0.75 0.005 260)";
                }}
                data-ocid="hero.secondary_button"
              >
                <Link to="/portfolio">View Our Work</Link>
              </Button>
            </motion.div>

            {/* Stats row */}
            <div
              className="flex flex-wrap gap-x-10 gap-y-6 mt-20 pt-10"
              style={{ borderTop: "1px solid oklch(0.18 0.005 260)" }}
            >
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  className="flex items-center gap-8"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    type: "spring",
                    stiffness: 120,
                    damping: 22,
                    delay: i * 0.1,
                  }}
                >
                  <div>
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                    <p
                      className="text-sm mt-1"
                      style={{ color: "oklch(0.40 0.01 260)" }}
                    >
                      {stat.label}
                    </p>
                  </div>
                  {i < stats.length - 1 && (
                    <div
                      className="hidden sm:block w-px h-10"
                      style={{ background: "oklch(0.18 0.005 260)" }}
                    />
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Scroll chevron */}
        <AnimatePresence>
          {isHeroInView && (
            <motion.div
              className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1"
              style={{ opacity: chevronOpacity }}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ delay: 1.2, duration: 0.4 }}
            >
              <motion.div
                animate={prefersReducedMotion ? {} : { y: [0, 8, 0] }}
                transition={{
                  duration: 1.4,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                }}
                style={{ color: "oklch(0.89 0.18 95)" }}
              >
                <svg
                  aria-hidden="true"
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M8 3v10M3 8l5 5 5-5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* ─── Services ────────────────────────────────────────────────── */}
      <section
        className="py-24 lg:py-32 section-divider"
        style={{ background: "oklch(0.09 0.005 260)" }}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="What We Do"
            title="Full-Stack Technology"
            titleHighlight="Services"
            description="From a landing page to a full enterprise ERP — we build every layer of your digital infrastructure."
          />

          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px mt-14"
            style={{
              background: "oklch(0.18 0.005 260)",
              border: "1px solid oklch(0.18 0.005 260)",
              borderRadius: "0.5rem",
              overflow: "hidden",
            }}
          >
            {services.map((service, i) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                data-ocid={`services.item.${i + 1}`}
              >
                <Link
                  to={service.href}
                  className="group flex flex-col p-7 transition-colors"
                  style={{ background: "oklch(0.09 0.005 260)" }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.background =
                      "oklch(0.12 0.005 260)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.background =
                      "oklch(0.09 0.005 260)";
                  }}
                >
                  <div
                    className="w-10 h-10 rounded flex items-center justify-center mb-5 transition-colors"
                    style={{ background: "oklch(0.14 0.005 260)" }}
                  >
                    <service.icon
                      className="w-5 h-5 transition-colors"
                      style={{ color: "oklch(0.89 0.18 95)" }}
                    />
                  </div>
                  <h3
                    className="font-display font-bold text-white mb-2 text-base leading-snug"
                    style={{ letterSpacing: "-0.018em" }}
                  >
                    {service.title}
                  </h3>
                  <p
                    className="text-sm leading-relaxed mb-4 flex-1"
                    style={{ color: "oklch(0.45 0.01 260)" }}
                  >
                    {service.desc}
                  </p>
                  <span
                    className="flex items-center gap-1 text-sm font-medium transition-colors group-hover:gap-2"
                    style={{ color: "oklch(0.89 0.18 95)" }}
                  >
                    Learn more <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Industries ──────────────────────────────────────────────── */}
      <section
        className="py-20 section-divider"
        style={{ background: "oklch(0.07 0.005 260)" }}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-start lg:items-center gap-8 justify-between mb-12">
            <div>
              <p className="eyebrow mb-3">Industries We Serve</p>
              <h2
                className="font-display font-extrabold text-white"
                style={{
                  fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
                  letterSpacing: "-0.03em",
                }}
              >
                Specialized expertise
                <br />
                <span style={{ color: "oklch(0.89 0.18 95)" }}>
                  across sectors
                </span>
              </h2>
            </div>
            <Button
              asChild
              variant="outline"
              className="rounded font-medium border-white/10 text-white/60 hover:text-white hover:bg-white/5 bg-transparent flex-shrink-0"
              data-ocid="industries.secondary_button"
            >
              <Link to="/industries">
                All Industries <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {industries.map((industry, i) => (
              <motion.div
                key={industry.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                data-ocid={`industries.item.${i + 1}`}
              >
                <Link
                  to={industry.href}
                  className="group flex flex-col items-center justify-center p-6 rounded text-center transition-all"
                  style={{
                    background: "oklch(0.11 0.005 260)",
                    border: "1px solid oklch(0.18 0.005 260)",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor =
                      "oklch(0.89 0.18 95 / 0.35)";
                    (e.currentTarget as HTMLElement).style.background =
                      "oklch(0.13 0.005 260)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor =
                      "oklch(0.18 0.005 260)";
                    (e.currentTarget as HTMLElement).style.background =
                      "oklch(0.11 0.005 260)";
                  }}
                >
                  <div
                    className="w-12 h-12 rounded flex items-center justify-center mb-3"
                    style={{ background: "oklch(0.15 0.005 260)" }}
                  >
                    <industry.icon
                      className="w-5 h-5"
                      style={{ color: "oklch(0.89 0.18 95)" }}
                    />
                  </div>
                  <span
                    className="text-sm font-semibold text-white/80"
                    style={{ letterSpacing: "-0.01em" }}
                  >
                    {industry.name}
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Technology Stack ─────────────────────────────────────────── */}
      <section
        className="py-20 section-divider"
        style={{ background: "oklch(0.09 0.005 260)" }}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-12 justify-between">
            <div className="max-w-md">
              <p className="eyebrow mb-4">Our Stack</p>
              <h2
                className="font-display font-extrabold text-white mb-4"
                style={{
                  fontSize: "clamp(1.8rem, 3.5vw, 2.5rem)",
                  letterSpacing: "-0.03em",
                }}
              >
                Built on proven,
                <br />
                <span style={{ color: "oklch(0.89 0.18 95)" }}>
                  battle-tested
                </span>{" "}
                technology
              </h2>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "oklch(0.45 0.01 260)" }}
              >
                We use the right tool for the right job — modern frameworks that
                balance speed, reliability, and long-term maintainability.
              </p>
            </div>
            <div className="flex flex-wrap gap-4 justify-center lg:justify-end">
              {technologies.map(({ Icon, name }, i) => (
                <motion.div
                  key={name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: i * 0.08 }}
                  className="flex flex-col items-center gap-2 p-5 rounded"
                  style={{
                    background: "oklch(0.12 0.005 260)",
                    border: "1px solid oklch(0.2 0.005 260)",
                    minWidth: "90px",
                  }}
                >
                  <Icon
                    className="w-7 h-7"
                    style={{ color: "oklch(0.65 0.01 260)" }}
                  />
                  <span
                    className="text-xs font-medium"
                    style={{ color: "oklch(0.50 0.01 260)" }}
                  >
                    {name}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Featured Projects ───────────────────────────────────────── */}
      <section
        className="py-24 lg:py-32 section-divider"
        style={{ background: "oklch(0.07 0.005 260)" }}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="eyebrow mb-3">Featured Work</p>
              <h2
                className="font-display font-extrabold text-white"
                style={{
                  fontSize: "clamp(1.8rem, 4vw, 3rem)",
                  letterSpacing: "-0.03em",
                }}
              >
                Projects That
                <br />
                <span style={{ color: "oklch(0.89 0.18 95)" }}>
                  Delivered Results
                </span>
              </h2>
            </div>
            <Button
              asChild
              variant="outline"
              className="rounded font-medium border-white/10 text-white/60 hover:text-white hover:bg-white/5 bg-transparent flex-shrink-0"
              data-ocid="portfolio.secondary_button"
            >
              <Link to="/portfolio">
                View All Work <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
          </div>

          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px"
            style={{
              background: "oklch(0.18 0.005 260)",
              border: "1px solid oklch(0.18 0.005 260)",
              borderRadius: "0.5rem",
              overflow: "hidden",
            }}
          >
            {featuredProjects.map((project, i) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="group flex flex-col transition-colors"
                style={{ background: "oklch(0.09 0.005 260)" }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background =
                    "oklch(0.12 0.005 260)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background =
                    "oklch(0.09 0.005 260)";
                }}
                data-ocid={`portfolio.item.${i + 1}`}
              >
                {project.image ? (
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                ) : (
                  <div
                    className="aspect-[16/10] flex items-center justify-center"
                    style={{ background: "oklch(0.12 0.005 260)" }}
                  >
                    <span
                      className="font-display font-black text-4xl"
                      style={{ color: "oklch(0.89 0.18 95 / 0.15)" }}
                    >
                      {project.category.charAt(0)}
                    </span>
                  </div>
                )}
                <div className="p-6 flex-1 flex flex-col">
                  <p className="eyebrow text-[10px] mb-2">{project.category}</p>
                  <h3
                    className="font-display font-bold text-white mb-2 text-base leading-snug"
                    style={{ letterSpacing: "-0.018em" }}
                  >
                    {project.title}
                  </h3>
                  <div
                    className="mt-auto pt-4 flex items-center gap-2"
                    style={{ borderTop: "1px solid oklch(0.16 0.005 260)" }}
                  >
                    <span
                      className="text-xs font-bold"
                      style={{ color: "oklch(0.89 0.18 95)" }}
                    >
                      {project.result}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Why Choose Us ──────────────────────────────────────────── */}
      <section
        className="py-24 lg:py-32 section-divider"
        style={{ background: "oklch(0.09 0.005 260)" }}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Why eSight"
            title="We're Different From Every Other"
            titleHighlight="IT Company in Kerala"
            description="We measure our success by your business results. Not hours billed, not features delivered — actual, measurable growth."
          />

          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px mt-14"
            style={{
              background: "oklch(0.18 0.005 260)",
              border: "1px solid oklch(0.18 0.005 260)",
              borderRadius: "0.5rem",
              overflow: "hidden",
            }}
          >
            {whyChooseUs.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="p-8 flex flex-col"
                style={{ background: "oklch(0.09 0.005 260)" }}
                data-ocid={`why.item.${i + 1}`}
              >
                <div
                  className="w-10 h-10 rounded flex items-center justify-center mb-5"
                  style={{ background: "oklch(0.89 0.18 95 / 0.1)" }}
                >
                  <item.icon
                    className="w-5 h-5"
                    style={{ color: "oklch(0.89 0.18 95)" }}
                  />
                </div>
                <h3
                  className="font-display font-bold text-base text-white mb-2"
                  style={{ letterSpacing: "-0.018em" }}
                >
                  {item.title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "oklch(0.45 0.01 260)" }}
                >
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Team Section ───────────────────────────────────────────── */}
      <section
        className="py-24 section-divider"
        style={{ background: "oklch(0.07 0.005 260)" }}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ type: "spring", stiffness: 80, damping: 18 }}
            >
              <p className="eyebrow mb-4 block">Our Team</p>
              <h2
                className="font-display font-extrabold text-white leading-tight mb-5"
                style={{
                  fontSize: "clamp(2rem, 4vw, 2.8rem)",
                  letterSpacing: "-0.03em",
                }}
              >
                Meet the People Behind
                <br />
                <span style={{ color: "oklch(0.89 0.18 95)" }}>
                  Your Success
                </span>
              </h2>
              <p
                className="text-sm leading-relaxed mb-5"
                style={{ color: "oklch(0.45 0.01 260)" }}
              >
                Led by Vipin Varghese and a team of specialists across design,
                engineering, and digital marketing — we bring together the
                expertise your business needs to grow in a competitive digital
                landscape.
              </p>
              <p
                className="text-sm leading-relaxed mb-8"
                style={{ color: "oklch(0.40 0.01 260)" }}
              >
                With clients across India, the Gulf, the UK, the USA, and
                Australia, our team has built a reputation for precision, speed,
                and measurable results.
              </p>
              <Button
                asChild
                variant="outline"
                className="rounded font-semibold border-white/10 text-white/60 hover:text-white hover:bg-white/5 bg-transparent"
                data-ocid="team.secondary_button"
              >
                <Link to="/about">
                  Learn About Us <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                type: "spring",
                stiffness: 80,
                damping: 18,
                delay: 0.1,
              }}
              className="relative"
            >
              <div
                className="rounded overflow-hidden"
                style={{ boxShadow: "0 20px 60px oklch(0 0 0 / 0.5)" }}
              >
                <img
                  src="/assets/generated/about-team.dim_1200x700.jpg"
                  alt="eSight Business Solutions Team"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              {/* Floating stat card */}
              <motion.div
                className="absolute -bottom-5 -left-5 rounded p-4"
                style={{
                  background: "oklch(0.12 0.005 260)",
                  border: "1px solid oklch(0.22 0.005 260)",
                  boxShadow: "0 8px 24px oklch(0 0 0 / 0.4)",
                }}
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{
                  delay: 0.4,
                  type: "spring",
                  stiffness: 160,
                  damping: 18,
                }}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded flex items-center justify-center flex-shrink-0"
                    style={{ background: "oklch(0.89 0.18 95 / 0.1)" }}
                  >
                    <Users
                      className="w-5 h-5"
                      style={{ color: "oklch(0.89 0.18 95)" }}
                    />
                  </div>
                  <div>
                    <p
                      className="font-display font-black text-white text-sm"
                      style={{ letterSpacing: "-0.02em" }}
                    >
                      25+ Specialists
                    </p>
                    <p
                      className="text-xs"
                      style={{ color: "oklch(0.45 0.01 260)" }}
                    >
                      Across 4 departments
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── Testimonials ───────────────────────────────────────────── */}
      <section
        className="py-24 section-divider"
        style={{ background: "oklch(0.09 0.005 260)" }}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Client Stories"
            title="Trusted by Businesses"
            titleHighlight="Across the Globe"
            description="Real businesses. Real results. Here's what our clients say about working with eSight."
          />

          {testimonials.length > 0 && (
            <div className="mt-12 max-w-3xl mx-auto">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentTestimonial}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.35 }}
                  className="p-8 lg:p-12 text-center rounded"
                  style={{
                    background: "oklch(0.11 0.005 260)",
                    border: "1px solid oklch(0.18 0.005 260)",
                  }}
                >
                  <Quote
                    className="w-8 h-8 mx-auto mb-6"
                    style={{ color: "oklch(0.89 0.18 95 / 0.5)" }}
                  />
                  <p className="text-lg leading-relaxed font-medium mb-8 text-white">
                    “{testimonials[currentTestimonial].message}”
                  </p>
                  <div className="flex items-center justify-center gap-1 mb-4">
                    {Array.from(
                      {
                        length: Number(testimonials[currentTestimonial].rating),
                      },
                      (_, i) => `star-${i}`,
                    ).map((starKey) => (
                      <Star
                        key={starKey}
                        className="w-4 h-4"
                        style={{
                          fill: "oklch(0.89 0.18 95)",
                          color: "oklch(0.89 0.18 95)",
                        }}
                      />
                    ))}
                  </div>
                  <p className="font-display font-bold text-white tracking-tight">
                    {testimonials[currentTestimonial].clientName}
                  </p>
                  <p
                    className="text-sm"
                    style={{ color: "oklch(0.45 0.01 260)" }}
                  >
                    {testimonials[currentTestimonial].role},{" "}
                    {testimonials[currentTestimonial].company}
                  </p>
                </motion.div>
              </AnimatePresence>

              <div className="flex items-center justify-center gap-2 mt-6">
                {testimonials.map((t, i) => (
                  <button
                    type="button"
                    key={t.clientName}
                    onClick={() => setCurrentTestimonial(i)}
                    className="rounded-full transition-all duration-300"
                    style={{
                      width: i === currentTestimonial ? "1.5rem" : "0.5rem",
                      height: "0.5rem",
                      background:
                        i === currentTestimonial
                          ? "oklch(0.89 0.18 95)"
                          : "oklch(0.22 0.005 260)",
                    }}
                    aria-label={`View testimonial ${i + 1}`}
                    data-ocid="testimonials.toggle"
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ─── CTA Section ────────────────────────────────────────────── */}
      <section
        className="py-24 relative overflow-hidden section-divider"
        style={{ background: "oklch(0.07 0.005 260)" }}
      >
        {/* Grid lines */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(oklch(1 0 0 / 0.025) 1px, transparent 1px), linear-gradient(90deg, oklch(1 0 0 / 0.025) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        {/* Yellow glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at 50% 100%, oklch(0.89 0.18 95 / 0.06) 0%, transparent 70%)",
          }}
        />

        <div
          className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative"
          style={{ zIndex: 2 }}
        >
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
            className="max-w-2xl mx-auto"
          >
            <p className="eyebrow mb-4 block">Ready to Start?</p>
            <h2
              className="font-display font-black text-white leading-tight mb-4"
              style={{
                fontSize: "clamp(2.5rem, 6vw, 5rem)",
                letterSpacing: "-0.04em",
              }}
            >
              Let’s Build Something{" "}
              <span style={{ color: "oklch(0.89 0.18 95)" }}>Powerful</span>
            </h2>
            <p
              className="mb-10 text-base"
              style={{ color: "oklch(0.45 0.01 260)" }}
            >
              Tell us about your business challenge. We’ll tell you how we’d
              solve it.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Button
                asChild
                size="lg"
                className="font-bold rounded px-8 h-12 transition-colors"
                style={{
                  background: "oklch(0.89 0.18 95)",
                  color: "oklch(0.08 0 0)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background =
                    "oklch(0.95 0.12 80)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background =
                    "oklch(0.89 0.18 95)";
                }}
                data-ocid="cta.primary_button"
              >
                <Link to="/contact">Start a Project</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded px-8 h-12 font-semibold transition-colors"
                style={{
                  background: "transparent",
                  border: "1px solid oklch(0.3 0.005 260)",
                  color: "oklch(0.65 0.005 260)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor =
                    "oklch(0.89 0.18 95 / 0.5)";
                  (e.currentTarget as HTMLElement).style.color =
                    "oklch(0.97 0 0)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor =
                    "oklch(0.3 0.005 260)";
                  (e.currentTarget as HTMLElement).style.color =
                    "oklch(0.65 0.005 260)";
                }}
                data-ocid="cta.secondary_button"
              >
                <Link to="/case-studies">See Case Studies</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
