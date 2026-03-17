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
import { Clock, Loader2, Mail, MapPin, Phone } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { SiWhatsapp } from "react-icons/si";
import { toast } from "sonner";
import { PageHero } from "../components/shared/PageHero";
import { useSubmitContact } from "../hooks/useQueries";

const services = [
  "Website Design & Development",
  "Web Applications & Custom Software",
  "eCommerce Development",
  "Mobile App Development",
  "AI Automation Solutions",
  "Digital Marketing & Growth",
  "WhatsApp Automation",
  "ERP & CRM Solutions",
  "Branding & Design",
  "Other / Not Sure",
];

const contactMethods = [
  {
    icon: Mail,
    label: "Email Us",
    value: "hello@esightbusiness.com",
    href: "mailto:hello@esightbusiness.com",
  },
  {
    icon: Phone,
    label: "Call Us",
    value: "+91 98765 43210",
    href: "tel:+919876543210",
  },
  {
    icon: SiWhatsapp,
    label: "WhatsApp",
    value: "Chat instantly on WhatsApp",
    href: "https://wa.me/919876543210",
  },
  {
    icon: MapPin,
    label: "Office",
    value: "Kochi, Kerala, India 682001",
    href: "#map",
  },
];

export function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const mutation = useSubmitContact();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in your name, email, and message.");
      return;
    }
    try {
      await mutation.mutateAsync(form);
      setSubmitted(true);
      toast.success("Message sent! We'll respond within 24 hours.");
    } catch {
      toast.error("Something went wrong. Try WhatsApp for instant response.");
    }
  };

  return (
    <>
      <PageHero
        badge="Contact Us"
        title="Let's Build Something"
        titleHighlight="Together"
        description="Tell us about your project. We'll respond within 24 hours with our thoughts and a clear next step."
        breadcrumbs={[{ label: "Contact" }]}
      />

      <section className="py-20 lg:py-28 stripe-section-alt section-divider">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-2 space-y-6"
            >
              <div>
                <h2 className="font-display font-black text-2xl text-foreground mb-2 tracking-tight">
                  Get in Touch
                </h2>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  We respond to every genuine inquiry. Whether you have a clear
                  project or just an idea, we're happy to have a conversation.
                </p>
              </div>

              {/* Contact methods */}
              <div className="space-y-3">
                {contactMethods.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      item.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="stripe-card bg-card flex items-start gap-4 p-4 group"
                    data-ocid="contact.link"
                  >
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ background: "oklch(0.55 0.22 275 / 0.08)" }}
                    >
                      <item.icon
                        className="w-4 h-4"
                        style={{ color: "oklch(0.89 0.18 95)" }}
                      />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground font-medium">
                        {item.label}
                      </p>
                      <p className="text-sm font-medium text-foreground group-hover:text-brand-violet transition-colors">
                        {item.value}
                      </p>
                    </div>
                  </a>
                ))}
              </div>

              {/* Response time */}
              <div
                className="p-4 rounded-xl"
                style={{
                  background: "oklch(0.55 0.22 275 / 0.05)",
                  border: "1px solid oklch(0.55 0.22 275 / 0.12)",
                }}
              >
                <div className="flex items-center gap-2 mb-1">
                  <Clock
                    className="w-4 h-4"
                    style={{ color: "oklch(0.89 0.18 95)" }}
                  />
                  <p className="text-sm font-semibold text-foreground">
                    Response Time
                  </p>
                </div>
                <p className="text-xs text-muted-foreground">
                  We respond to all inquiries within{" "}
                  <span
                    className="font-medium"
                    style={{ color: "oklch(0.89 0.18 95)" }}
                  >
                    24 hours
                  </span>
                  . WhatsApp for instant response.
                </p>
              </div>

              {/* Map placeholder */}
              <div
                id="map"
                className="h-48 rounded-2xl bg-surface-2 border border-border overflow-hidden flex items-center justify-center"
              >
                <div className="text-center">
                  <MapPin className="w-8 h-8 text-brand-blue/30 mx-auto mb-2" />
                  <p className="text-xs text-muted-foreground">Kochi, Kerala</p>
                  <p className="text-xs text-muted-foreground">Kerala, India</p>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-3"
            >
              <div className="stripe-card bg-card p-8">
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-10"
                    data-ocid="contact.success_state"
                  >
                    <div
                      className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5"
                      style={{
                        background: "oklch(0.65 0.18 160 / 0.10)",
                        border: "1px solid oklch(0.65 0.18 160 / 0.20)",
                      }}
                    >
                      <span className="text-3xl">✓</span>
                    </div>
                    <h3 className="font-display font-black text-2xl text-foreground mb-3 tracking-tight">
                      Message Received!
                    </h3>
                    <p className="text-muted-foreground mb-5">
                      Thank you for reaching out. We'll review your message and
                      get back to you within 24 hours.
                    </p>
                    <Button
                      variant="outline"
                      onClick={() => {
                        setSubmitted(false);
                        setForm({
                          name: "",
                          email: "",
                          phone: "",
                          service: "",
                          message: "",
                        });
                      }}
                      className="border border-border rounded-full text-foreground hover:bg-surface-2 bg-transparent"
                      data-ocid="contact.secondary_button"
                    >
                      Send Another Message
                    </Button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <h2 className="font-display font-black text-xl text-foreground mb-1 tracking-tight">
                        Send Us a Message
                      </h2>
                      <p className="text-sm text-muted-foreground">
                        Fill in the details below and we'll get back to you.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <Label
                          htmlFor="contact-name"
                          className="text-sm font-medium text-foreground mb-1.5 block"
                        >
                          Full Name <span className="text-brand-red">*</span>
                        </Label>
                        <Input
                          id="contact-name"
                          placeholder="Your name"
                          value={form.name}
                          onChange={(e) =>
                            setForm({ ...form, name: e.target.value })
                          }
                          className="border-border focus:border-brand-blue"
                          required
                          data-ocid="contact.input"
                        />
                      </div>
                      <div>
                        <Label
                          htmlFor="contact-email"
                          className="text-sm font-medium text-foreground mb-1.5 block"
                        >
                          Email Address{" "}
                          <span className="text-brand-red">*</span>
                        </Label>
                        <Input
                          id="contact-email"
                          type="email"
                          placeholder="your@email.com"
                          value={form.email}
                          onChange={(e) =>
                            setForm({ ...form, email: e.target.value })
                          }
                          className="border-border focus:border-brand-blue"
                          required
                          data-ocid="contact.input"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <Label
                          htmlFor="contact-phone"
                          className="text-sm font-medium text-foreground mb-1.5 block"
                        >
                          Phone / WhatsApp
                        </Label>
                        <Input
                          id="contact-phone"
                          placeholder="+91 98765 43210"
                          value={form.phone}
                          onChange={(e) =>
                            setForm({ ...form, phone: e.target.value })
                          }
                          className="border-border focus:border-brand-blue"
                          data-ocid="contact.input"
                        />
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-foreground mb-1.5 block">
                          Service Interested In
                        </Label>
                        <Select
                          value={form.service}
                          onValueChange={(v) =>
                            setForm({ ...form, service: v })
                          }
                        >
                          <SelectTrigger
                            className="border-border"
                            data-ocid="contact.select"
                          >
                            <SelectValue placeholder="Select service" />
                          </SelectTrigger>
                          <SelectContent>
                            {services.map((s) => (
                              <SelectItem key={s} value={s}>
                                {s}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div>
                      <Label
                        htmlFor="contact-message"
                        className="text-sm font-medium text-foreground mb-1.5 block"
                      >
                        Your Message <span className="text-brand-red">*</span>
                      </Label>
                      <Textarea
                        id="contact-message"
                        placeholder="Tell us about your project — what you're building, what problem you're solving, your timeline, and any other relevant details..."
                        value={form.message}
                        onChange={(e) =>
                          setForm({ ...form, message: e.target.value })
                        }
                        className="border-border focus:border-brand-blue min-h-32 resize-none"
                        required
                        data-ocid="contact.textarea"
                      />
                    </div>

                    <Button
                      type="submit"
                      disabled={mutation.isPending}
                      className="w-full text-white font-semibold rounded-full h-11 transition-colors"
                      style={{ background: "oklch(0.89 0.18 95)" }}
                      data-ocid="contact.submit_button"
                    >
                      {mutation.isPending ? (
                        <>
                          <Loader2 className="mr-2 w-4 h-4 animate-spin" />{" "}
                          Sending...
                        </>
                      ) : (
                        "Send Message"
                      )}
                    </Button>
                    {mutation.isError && (
                      <p
                        className="text-sm text-destructive text-center"
                        data-ocid="contact.error_state"
                      >
                        Failed to send. Please try WhatsApp or email us
                        directly.
                      </p>
                    )}
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
