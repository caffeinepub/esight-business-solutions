import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  Briefcase,
  CheckCircle,
  ChevronDown,
  Clock,
  Loader2,
  MapPin,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { PageHero } from "../components/shared/PageHero";
import { SectionHeader } from "../components/shared/SectionHeader";
import { staticJobOpenings } from "../data/staticData";
import { useSubmitCareerApplication } from "../hooks/useQueries";

interface ApplicationFormProps {
  positions: string[];
  defaultPosition?: string;
  onClose: () => void;
}

function ApplicationForm({
  positions,
  defaultPosition,
  onClose,
}: ApplicationFormProps) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    position: defaultPosition ?? "",
    message: "",
  });
  const mutation = useSubmitCareerApplication();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.position) {
      toast.error("Please fill in all required fields.");
      return;
    }
    try {
      await mutation.mutateAsync(form);
      toast.success(
        "Application submitted! We'll be in touch within 48 hours.",
      );
      onClose();
    } catch {
      toast.error(
        "Something went wrong. Please try WhatsApp or email us directly.",
      );
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <Label
            htmlFor="career-name"
            className="text-sm font-medium text-foreground mb-1.5 block"
          >
            Full Name <span className="text-brand-red">*</span>
          </Label>
          <Input
            id="career-name"
            placeholder="Your name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="border-border focus:border-brand-blue"
            required
            data-ocid="careers.input"
          />
        </div>
        <div>
          <Label
            htmlFor="career-email"
            className="text-sm font-medium text-foreground mb-1.5 block"
          >
            Email Address <span className="text-brand-red">*</span>
          </Label>
          <Input
            id="career-email"
            type="email"
            placeholder="your@email.com"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="border-border focus:border-brand-blue"
            required
            data-ocid="careers.input"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <Label
            htmlFor="career-phone"
            className="text-sm font-medium text-foreground mb-1.5 block"
          >
            Phone Number
          </Label>
          <Input
            id="career-phone"
            placeholder="+91 98765 43210"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="border-border focus:border-brand-blue"
            data-ocid="careers.input"
          />
        </div>
        <div>
          <Label className="text-sm font-medium text-foreground mb-1.5 block">
            Position <span className="text-brand-red">*</span>
          </Label>
          <Select
            value={form.position}
            onValueChange={(v) => setForm({ ...form, position: v })}
          >
            <SelectTrigger className="border-border" data-ocid="careers.select">
              <SelectValue placeholder="Select position" />
            </SelectTrigger>
            <SelectContent>
              {positions.map((p) => (
                <SelectItem key={p} value={p}>
                  {p}
                </SelectItem>
              ))}
              <SelectItem value="Other">Other / General Application</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div>
        <Label
          htmlFor="career-message"
          className="text-sm font-medium text-foreground mb-1.5 block"
        >
          Cover Letter / Message
        </Label>
        <Textarea
          id="career-message"
          placeholder="Tell us about yourself, your experience, and why you want to join eSight..."
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="border-border focus:border-brand-blue min-h-28 resize-none"
          data-ocid="careers.textarea"
        />
      </div>

      <div className="flex gap-3 pt-2">
        <Button
          type="submit"
          disabled={mutation.isPending}
          className="text-white font-semibold rounded-full flex-1"
          style={{ background: "oklch(0.89 0.18 95)" }}
          data-ocid="careers.submit_button"
        >
          {mutation.isPending ? (
            <>
              <Loader2 className="mr-2 w-4 h-4 animate-spin" /> Submitting...
            </>
          ) : (
            "Submit Application"
          )}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={onClose}
          className="border border-border rounded-full text-foreground hover:bg-surface-2 bg-transparent"
          data-ocid="careers.cancel_button"
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}

export function CareersPage() {
  const [expandedJob, setExpandedJob] = useState<number | null>(null);
  const [applyingFor, setApplyingFor] = useState<string | null>(null);
  const positions = staticJobOpenings.map((j) => j.title);

  return (
    <>
      <PageHero
        badge="Careers"
        title="Build Something Great"
        titleHighlight="With Us"
        description="Join a team of passionate technologists and creatives helping businesses across India and the Gulf grow through technology."
        breadcrumbs={[{ label: "Careers" }]}
      />

      {/* Culture */}
      <section className="py-14 bg-surface-1 section-divider">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { value: "Hybrid / Remote", label: "Work Mode", icon: "🏡" },
              { value: "Flat Structure", label: "Organization", icon: "🤝" },
              { value: "Learning Budget", label: "Growth", icon: "📚" },
              { value: "Kochi, Kerala", label: "HQ Location", icon: "📍" },
            ].map((item) => (
              <div key={item.label} className="text-center">
                <p className="text-2xl mb-1">{item.icon}</p>
                <p className="font-display font-bold text-foreground text-sm tracking-tight">
                  {item.value}
                </p>
                <p className="text-xs text-muted-foreground">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Job Openings */}
      <section className="py-20 lg:py-28 stripe-section-alt section-divider">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Open Roles"
            title="Current"
            titleHighlight="Openings"
            description="We're a small, focused team. Every hire matters. We're looking for people who care deeply about their craft."
          />

          <div className="mt-12 space-y-3">
            {staticJobOpenings.map((job, i) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
                className="stripe-card bg-card overflow-hidden"
                data-ocid={`careers.item.${i + 1}`}
              >
                {/* Job header */}
                <button
                  type="button"
                  onClick={() =>
                    setExpandedJob(expandedJob === job.id ? null : job.id)
                  }
                  className="w-full text-left p-6 flex items-start sm:items-center justify-between gap-4 hover:bg-surface-2 transition-colors"
                >
                  <div className="flex-1">
                    <h3 className="font-display font-bold text-lg text-foreground mb-2 tracking-tight">
                      {job.title}
                    </h3>
                    <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" /> {job.type}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" /> {job.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Briefcase className="w-3.5 h-3.5" /> {job.experience}
                      </span>
                    </div>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-muted-foreground flex-shrink-0 transition-transform ${expandedJob === job.id ? "rotate-180" : ""}`}
                  />
                </button>

                {/* Expanded details */}
                <AnimatePresence>
                  {expandedJob === job.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 space-y-6 border-t border-border pt-5">
                        <p className="text-muted-foreground leading-relaxed">
                          {job.description}
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                          <div>
                            <p className="text-sm font-semibold text-foreground mb-3">
                              Requirements
                            </p>
                            <ul className="space-y-2">
                              {job.requirements.map((req) => (
                                <li
                                  key={req}
                                  className="flex items-start gap-2 text-sm text-muted-foreground"
                                >
                                  <CheckCircle
                                    className="w-4 h-4 mt-0.5 flex-shrink-0"
                                    style={{ color: "oklch(0.89 0.18 95)" }}
                                  />
                                  {req}
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-foreground mb-3">
                              Nice to Have
                            </p>
                            <ul className="space-y-2">
                              {job.niceToHave.map((item) => (
                                <li
                                  key={item}
                                  className="flex items-start gap-2 text-sm text-muted-foreground"
                                >
                                  <span className="w-4 h-4 mt-0.5 flex-shrink-0 text-brand-orange text-xs">
                                    →
                                  </span>
                                  {item}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        {applyingFor === job.title ? (
                          <div className="pt-4 border-t border-border">
                            <p className="font-display font-bold text-foreground mb-4 tracking-tight">
                              Apply for: {job.title}
                            </p>
                            <ApplicationForm
                              positions={positions}
                              defaultPosition={job.title}
                              onClose={() => setApplyingFor(null)}
                            />
                          </div>
                        ) : (
                          <Button
                            onClick={() => setApplyingFor(job.title)}
                            className="text-white font-semibold rounded-full"
                            style={{ background: "oklch(0.89 0.18 95)" }}
                            data-ocid="careers.primary_button"
                          >
                            Apply for This Role
                          </Button>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>

          {/* General application */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mt-6 p-8 rounded-2xl border-2 border-dashed border-border/50 text-center"
          >
            <p className="font-display font-bold text-foreground mb-2 tracking-tight">
              Don't See a Fit?
            </p>
            <p className="text-sm text-muted-foreground mb-4">
              We're always interested in exceptional people. Send us a general
              application.
            </p>
            {applyingFor === "general" ? (
              <ApplicationForm
                positions={positions}
                onClose={() => setApplyingFor(null)}
              />
            ) : (
              <Button
                variant="outline"
                onClick={() => setApplyingFor("general")}
                className="border border-border rounded-full text-foreground hover:bg-surface-2 bg-transparent"
                data-ocid="careers.secondary_button"
              >
                Send General Application
              </Button>
            )}
          </motion.div>
        </div>
      </section>
    </>
  );
}
