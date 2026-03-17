import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { SiFacebook, SiInstagram, SiLinkedin, SiX } from "react-icons/si";

const serviceLinks = [
  { label: "Website Design", href: "/services/website-design" },
  { label: "Web Applications", href: "/services/web-applications" },
  { label: "eCommerce", href: "/services/ecommerce" },
  { label: "Mobile Apps", href: "/services/mobile-apps" },
  { label: "AI Automation", href: "/services/ai-automation" },
  { label: "Digital Marketing", href: "/services/digital-marketing" },
  { label: "WhatsApp Automation", href: "/services/whatsapp-automation" },
  { label: "ERP & CRM", href: "/services/erp-crm" },
];

const companyLinks = [
  { label: "About Us", href: "/about" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Blog", href: "/blog" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

const industryLinks = [
  { label: "Real Estate", href: "/industries/real-estate" },
  { label: "Healthcare", href: "/industries/healthcare" },
  { label: "Education", href: "/industries/education" },
  { label: "Religious Institutions", href: "/industries/temple" },
  { label: "Startups", href: "/industries/startups" },
];

export function Footer() {
  const currentYear = new Date().getFullYear();
  const caffeineLinkUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`;

  return (
    <footer className="stripe-footer">
      {/* Main footer content */}
      <div
        className="container mx-auto px-4 sm:px-6 lg:px-8 py-16"
        style={{ borderBottom: "1px solid oklch(0.2 0.005 260)" }}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2.5 mb-5 group">
              <div
                className="w-8 h-8 rounded flex items-center justify-center"
                style={{ background: "oklch(0.89 0.18 95)" }}
              >
                <span
                  className="font-display font-black text-sm"
                  style={{ color: "oklch(0.08 0 0)" }}
                >
                  e
                </span>
              </div>
              <span className="font-display font-bold text-base text-white tracking-tight">
                eSight
              </span>
            </Link>
            <p
              className="text-sm leading-relaxed mb-6 max-w-xs"
              style={{ color: "oklch(0.50 0.01 260)" }}
            >
              Technology and digital growth company helping businesses scale
              through custom software, AI automation, and strategic digital
              marketing.
            </p>
            <div className="space-y-3">
              <a
                href="mailto:hello@esightbusiness.com"
                className="flex items-center gap-2.5 text-sm transition-colors group"
                style={{ color: "oklch(0.45 0.01 260)" }}
              >
                <Mail
                  className="w-4 h-4 flex-shrink-0"
                  style={{ color: "oklch(0.89 0.18 95)" }}
                />
                <span className="group-hover:text-white transition-colors">
                  hello@esightbusiness.com
                </span>
              </a>
              <a
                href="tel:+919876543210"
                className="flex items-center gap-2.5 text-sm transition-colors group"
                style={{ color: "oklch(0.45 0.01 260)" }}
              >
                <Phone
                  className="w-4 h-4 flex-shrink-0"
                  style={{ color: "oklch(0.89 0.18 95)" }}
                />
                <span className="group-hover:text-white transition-colors">
                  +91 98765 43210
                </span>
              </a>
              <div
                className="flex items-start gap-2.5 text-sm"
                style={{ color: "oklch(0.45 0.01 260)" }}
              >
                <MapPin
                  className="w-4 h-4 mt-0.5 flex-shrink-0"
                  style={{ color: "oklch(0.89 0.18 95)" }}
                />
                <span>Kochi, Kerala, India 682001</span>
              </div>
            </div>
            {/* Social links */}
            <div className="flex items-center gap-2.5 mt-6">
              {[
                {
                  Icon: SiLinkedin,
                  href: "https://linkedin.com",
                  label: "LinkedIn",
                },
                {
                  Icon: SiInstagram,
                  href: "https://instagram.com",
                  label: "Instagram",
                },
                {
                  Icon: SiFacebook,
                  href: "https://facebook.com",
                  label: "Facebook",
                },
                { Icon: SiX, href: "https://x.com", label: "X" },
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-8 h-8 rounded flex items-center justify-center transition-all"
                  style={{
                    background: "oklch(0.15 0.005 260)",
                    border: "1px solid oklch(0.22 0.005 260)",
                    color: "oklch(0.45 0.01 260)",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.background =
                      "oklch(0.89 0.18 95)";
                    (e.currentTarget as HTMLElement).style.color =
                      "oklch(0.08 0 0)";
                    (e.currentTarget as HTMLElement).style.borderColor =
                      "oklch(0.89 0.18 95)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.background =
                      "oklch(0.15 0.005 260)";
                    (e.currentTarget as HTMLElement).style.color =
                      "oklch(0.45 0.01 260)";
                    (e.currentTarget as HTMLElement).style.borderColor =
                      "oklch(0.22 0.005 260)";
                  }}
                >
                  <Icon className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4
              className="font-display font-bold text-xs uppercase tracking-widest mb-5"
              style={{ color: "oklch(0.89 0.18 95)" }}
            >
              Services
            </h4>
            <ul className="space-y-2.5">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="flex items-center gap-1 text-sm transition-colors group"
                    style={{ color: "oklch(0.45 0.01 260)" }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.color =
                        "oklch(0.97 0 0)";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.color =
                        "oklch(0.45 0.01 260)";
                    }}
                  >
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity -ml-1 flex-shrink-0" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Industries */}
          <div>
            <h4
              className="font-display font-bold text-xs uppercase tracking-widest mb-5"
              style={{ color: "oklch(0.89 0.18 95)" }}
            >
              Industries
            </h4>
            <ul className="space-y-2.5">
              {industryLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="flex items-center gap-1 text-sm transition-colors group"
                    style={{ color: "oklch(0.45 0.01 260)" }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.color =
                        "oklch(0.97 0 0)";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.color =
                        "oklch(0.45 0.01 260)";
                    }}
                  >
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity -ml-1 flex-shrink-0" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4
              className="font-display font-bold text-xs uppercase tracking-widest mb-5"
              style={{ color: "oklch(0.89 0.18 95)" }}
            >
              Company
            </h4>
            <ul className="space-y-2.5">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="flex items-center gap-1 text-sm transition-colors group"
                    style={{ color: "oklch(0.45 0.01 260)" }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.color =
                        "oklch(0.97 0 0)";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.color =
                        "oklch(0.45 0.01 260)";
                    }}
                  >
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity -ml-1 flex-shrink-0" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-5">
        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-3 text-sm"
          style={{ color: "oklch(0.35 0.005 260)" }}
        >
          <p>
            © {currentYear} eSight Business Solutions Pvt Ltd. All rights
            reserved.
          </p>
          <p>
            Built with ❤️ using{" "}
            <a
              href={caffeineLinkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-white"
              style={{ color: "oklch(0.89 0.18 95)" }}
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
