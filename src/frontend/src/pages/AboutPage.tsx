import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle, Eye, Heart, Target } from "lucide-react";
import { motion } from "motion/react";
import { PageHero } from "../components/shared/PageHero";
import { SectionHeader } from "../components/shared/SectionHeader";

const stats = [
  { value: "8+", label: "Years of Experience" },
  { value: "150+", label: "Projects Delivered" },
  { value: "7+", label: "Countries Served" },
  { value: "50+", label: "Happy Clients" },
];

const processSteps = [
  {
    step: "01",
    title: "Discovery & Strategy",
    desc: "We start by deeply understanding your business, goals, and the problem you're trying to solve. No assumptions.",
  },
  {
    step: "02",
    title: "Design & Architecture",
    desc: "We design the solution architecture and user experience before writing a single line of code.",
  },
  {
    step: "03",
    title: "Development & Testing",
    desc: "We build in agile sprints with regular demos. You see progress every week, not at the end of a 3-month waterfall.",
  },
  {
    step: "04",
    title: "Launch & Optimization",
    desc: "We manage the go-live and monitor closely in the first 30 days. Performance is tracked from day one.",
  },
  {
    step: "05",
    title: "Growth & Support",
    desc: "Post-launch, we continue as your technology partner — adding features, optimizing performance, and scaling with you.",
  },
];

const teamMembers = [
  {
    name: "Vipin Varghese",
    role: "Founder & CEO",
    bio: "Serial entrepreneur with 8+ years building technology solutions. Vipin founded eSight with one goal: make world-class technology accessible to every business in Kerala and beyond.",
    initials: "VV",
  },
  {
    name: "Arjun Nair",
    role: "Head of Engineering",
    bio: "Full-stack architect with expertise in scalable web applications and cloud infrastructure. Led engineering at two previous software startups.",
    initials: "AN",
  },
  {
    name: "Meera Thomas",
    role: "Head of Digital Marketing",
    bio: "Former digital marketing lead at a Gulf-based conglomerate. Specializes in SEO, AEO, and performance marketing for B2B and B2C brands.",
    initials: "MT",
  },
  {
    name: "Rahul Dev",
    role: "Lead Mobile Developer",
    bio: "Flutter specialist who has shipped 20+ apps to the Play Store and App Store. Expert in complex, data-heavy business applications.",
    initials: "RD",
  },
];

const missionVision = [
  {
    icon: Target,
    title: "Our Mission",
    desc: "To make world-class technology solutions accessible to every business — from a Kerala startup to a Gulf conglomerate — and help them scale faster with software, automation, and digital strategy.",
  },
  {
    icon: Eye,
    title: "Our Vision",
    desc: "To be the most trusted technology and digital growth partner for businesses in South Asia and the Gulf, known not just for what we build, but for the growth we create.",
  },
  {
    icon: Heart,
    title: "Our Values",
    desc: "Honesty over hype. Craftsmanship over shortcuts. Long-term thinking over quick wins. Client success over our own convenience. These aren't just words — they drive every decision we make.",
  },
];

export function AboutPage() {
  return (
    <>
      <PageHero
        badge="About eSight"
        title="We Are Your Technology"
        titleHighlight="Growth Partner"
        description="Not a vendor. Not a contractor. A long-term technology partner invested in your business's success."
        breadcrumbs={[{ label: "About Us" }]}
      />

      {/* Stats */}
      <section className="py-16 bg-surface-1 section-divider">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-0">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="text-center py-8"
                style={{
                  borderRight:
                    i < stats.length - 1
                      ? "1px solid oklch(var(--border))"
                      : "none",
                }}
                data-ocid={`about.stats.item.${i + 1}`}
              >
                <p
                  className="font-display text-4xl font-black tracking-tight"
                  style={{ color: "oklch(var(--brand-violet))" }}
                >
                  {stat.value}
                </p>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mt-2">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20 lg:py-28 stripe-section-alt section-divider">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="eyebrow block mb-4">Our Story</span>
              <h2
                className="font-display text-3xl lg:text-4xl font-extrabold text-foreground mb-6"
                style={{ letterSpacing: "-0.025em" }}
              >
                Built on a Simple Belief:{" "}
                <span className="text-gradient-violet">
                  Technology Should Grow Your Business
                </span>
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  eSight Business Solutions was founded in Kochi, Kerala with a
                  clear mission: deliver the kind of technology solutions that
                  only large enterprises could afford, to businesses of every
                  size.
                </p>
                <p>
                  For too long, businesses in Kerala were being sold generic
                  templates and cookie-cutter solutions that didn't fit their
                  specific needs. Vipin Varghese founded eSight to change that —
                  building custom, purposeful technology that solves real
                  business problems.
                </p>
                <p>
                  Today, we serve clients across India and 7+ countries with a
                  team of specialists who are deeply invested in every project's
                  success. We don't just build what you ask for — we challenge
                  you, advise you, and push for the solution that will drive the
                  most impact.
                </p>
              </div>
              <div className="mt-8 space-y-3">
                {[
                  "100% custom-built solutions — no templates",
                  "Transparent communication throughout",
                  "Results-driven — we track outcomes, not just delivery",
                  "Long-term partnerships, not transactional relationships",
                ].map((point) => (
                  <div key={point} className="flex items-start gap-3">
                    <CheckCircle className="w-4 h-4 text-brand-violet mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-foreground/80">{point}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Founder message */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="stripe-card bg-card p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center"
                    style={{
                      background: "oklch(0.55 0.22 275 / 0.08)",
                      border: "1px solid oklch(0.55 0.22 275 / 0.15)",
                    }}
                  >
                    <span
                      className="font-display font-black text-lg"
                      style={{ color: "oklch(0.89 0.18 95)" }}
                    >
                      VV
                    </span>
                  </div>
                  <div>
                    <p className="font-display font-bold text-foreground tracking-tight">
                      Vipin Varghese
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Founder & CEO, eSight Business Solutions
                    </p>
                  </div>
                </div>
                <blockquote className="text-foreground/80 leading-relaxed italic">
                  "I started eSight because I was tired of seeing businesses
                  settle for software that didn't fit them. Every business is
                  unique, and their technology should be too. Our job isn't just
                  to write code — it's to deeply understand your business and
                  build technology that becomes a competitive advantage for you.
                  That's the standard we hold ourselves to with every project."
                </blockquote>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-surface-1 section-divider">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {missionVision.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="stripe-card bg-card p-8"
                data-ocid={`about.mission.item.${i + 1}`}
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center mb-5"
                  style={{ background: "oklch(0.55 0.22 275 / 0.08)" }}
                >
                  <item.icon
                    className="w-5 h-5"
                    style={{ color: "oklch(0.89 0.18 95)" }}
                  />
                </div>
                <h3 className="font-display font-bold text-lg text-foreground mb-3 tracking-tight">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 lg:py-28 stripe-section-alt section-divider">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="The Team"
            title="People Who Make"
            titleHighlight="It Happen"
            description="A tight-knit team of specialists who are passionate about building technology that works."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-12">
            {teamMembers.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="stripe-card bg-card p-6 text-center"
                data-ocid={`about.team.item.${i + 1}`}
              >
                <div
                  className="w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-4"
                  style={{
                    background: "oklch(0.55 0.22 275 / 0.08)",
                    border: "1px solid oklch(0.55 0.22 275 / 0.12)",
                  }}
                >
                  <span
                    className="font-display font-black text-lg"
                    style={{ color: "oklch(0.89 0.18 95)" }}
                  >
                    {member.initials}
                  </span>
                </div>
                <h3
                  className="font-display font-bold text-foreground mb-0.5"
                  style={{ letterSpacing: "-0.018em" }}
                >
                  {member.name}
                </h3>
                <p
                  className="text-xs font-semibold mb-3"
                  style={{ color: "oklch(0.89 0.18 95)" }}
                >
                  {member.role}
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {member.bio}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-surface-1 section-divider">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Our Process"
            title="How We Turn Your Vision Into"
            titleHighlight="Reality"
            description="A proven process refined over 150+ projects and 8+ years."
          />

          <div className="mt-12 max-w-3xl mx-auto space-y-3">
            {processSteps.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="stripe-card bg-card flex gap-5 p-6"
                data-ocid={`about.process.item.${i + 1}`}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{
                    background: "oklch(0.55 0.22 275 / 0.08)",
                    border: "1px solid oklch(0.55 0.22 275 / 0.12)",
                  }}
                >
                  <span
                    className="font-display font-black text-xs"
                    style={{ color: "oklch(0.89 0.18 95)" }}
                  >
                    {step.step}
                  </span>
                </div>
                <div>
                  <h3 className="font-display font-bold text-foreground mb-1 tracking-tight">
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {step.desc}
                  </p>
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
              Ready to Work with Us?
            </h2>
            <p
              className="mb-8 max-w-lg mx-auto"
              style={{ color: "oklch(0.45 0.01 260)" }}
            >
              Let's have a conversation about your business and how we can help.
            </p>
            <Button
              asChild
              size="lg"
              className="bg-card text-foreground font-semibold rounded-full px-8 h-12 hover:bg-card/90 transition-colors"
              data-ocid="about.cta.primary_button"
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
