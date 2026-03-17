import { Button } from "@/components/ui/button";
import { Link, useLocation } from "@tanstack/react-router";
import { ChevronDown, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "Home", href: "/" },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Website Design", href: "/services/website-design" },
      { label: "Web Applications", href: "/services/web-applications" },
      { label: "eCommerce", href: "/services/ecommerce" },
      { label: "Mobile Apps", href: "/services/mobile-apps" },
      { label: "AI Automation", href: "/services/ai-automation" },
      { label: "Digital Marketing", href: "/services/digital-marketing" },
      { label: "WhatsApp Automation", href: "/services/whatsapp-automation" },
      { label: "ERP & CRM", href: "/services/erp-crm" },
    ],
  },
  {
    label: "Industries",
    href: "/industries",
    children: [
      { label: "Real Estate", href: "/industries/real-estate" },
      { label: "Healthcare", href: "/industries/healthcare" },
      { label: "Education", href: "/industries/education" },
      { label: "Religious Institutions", href: "/industries/temple" },
      { label: "Startups", href: "/industries/startups" },
    ],
  },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Careers", href: "/careers" },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 8);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // biome-ignore lint/correctness/useExhaustiveDependencies: intentionally tracking pathname changes
  useEffect(() => {
    setIsMobileOpen(false);
    setOpenDropdown(null);
  }, [location.pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "energy-nav" : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[64px]">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2.5 group"
            data-ocid="nav.home_link"
          >
            <div
              className="w-8 h-8 rounded flex items-center justify-center flex-shrink-0"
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

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-0">
            {navLinks.map((link) => (
              <div
                key={link.href}
                className="relative"
                onMouseEnter={() =>
                  link.children && setOpenDropdown(link.label)
                }
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <Link
                  to={link.href}
                  className={`flex items-center gap-1 px-3.5 py-2 text-[13px] font-medium transition-colors ${
                    location.pathname === link.href ||
                    location.pathname.startsWith(`${link.href}/`)
                      ? "text-white"
                      : "text-white/55 hover:text-white/90"
                  }`}
                  data-ocid={`nav.${link.label.toLowerCase().replace(/\s+/g, "_")}_link`}
                >
                  {link.label}
                  {link.children && (
                    <ChevronDown
                      className={`w-3 h-3 transition-transform ${
                        openDropdown === link.label ? "rotate-180" : ""
                      }`}
                    />
                  )}
                </Link>

                {/* Dropdown */}
                {link.children && (
                  <AnimatePresence>
                    {openDropdown === link.label && (
                      <motion.div
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.12 }}
                        className="absolute top-full left-0 mt-1 w-56 overflow-hidden"
                        style={{
                          background: "oklch(0.12 0.005 260)",
                          border: "1px solid oklch(0.2 0.005 260)",
                          borderRadius: "0.5rem",
                          boxShadow: "0 16px 40px oklch(0 0 0 / 0.5)",
                        }}
                      >
                        <div className="py-1.5">
                          {link.children.map((child) => (
                            <Link
                              key={child.href}
                              to={child.href}
                              className="block px-4 py-2.5 text-[12.5px] font-medium transition-colors"
                              style={{ color: "oklch(0.60 0.01 260)" }}
                              onMouseEnter={(e) => {
                                (e.currentTarget as HTMLElement).style.color =
                                  "oklch(0.97 0 0)";
                                (
                                  e.currentTarget as HTMLElement
                                ).style.background = "oklch(0.16 0.005 260)";
                              }}
                              onMouseLeave={(e) => {
                                (e.currentTarget as HTMLElement).style.color =
                                  "oklch(0.60 0.01 260)";
                                (
                                  e.currentTarget as HTMLElement
                                ).style.background = "transparent";
                              }}
                            >
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-2">
            <Button
              asChild
              variant="ghost"
              size="sm"
              className="text-[13px] font-medium text-white/55 hover:text-white hover:bg-white/5 rounded px-4"
            >
              <Link to="/contact" data-ocid="nav.contact_link">
                Contact
              </Link>
            </Button>
            <Button
              asChild
              size="sm"
              className="font-bold rounded px-5 text-[13px] transition-colors"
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
              data-ocid="nav.start_project_button"
            >
              <Link to="/contact">Get in touch</Link>
            </Button>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className="lg:hidden p-2 rounded text-white/70 hover:text-white hover:bg-white/5 transition-colors"
            aria-label="Toggle menu"
            data-ocid="nav.mobile_toggle"
          >
            {isMobileOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden overflow-hidden"
            style={{
              background: "oklch(0.09 0.005 260)",
              borderTop: "1px solid oklch(0.2 0.005 260)",
            }}
          >
            <div className="container mx-auto px-4 py-4 space-y-0.5">
              {navLinks.map((link) => (
                <div key={link.href}>
                  <Link
                    to={link.href}
                    className="block px-4 py-2.5 rounded text-[13.5px] font-medium transition-colors text-white/60 hover:text-white hover:bg-white/5"
                    style={{
                      color:
                        location.pathname === link.href
                          ? "oklch(0.89 0.18 95)"
                          : undefined,
                    }}
                    data-ocid={`nav.${link.label.toLowerCase().replace(/\s+/g, "_")}_link`}
                  >
                    {link.label}
                  </Link>
                  {link.children && (
                    <div className="ml-4 mt-0.5 space-y-0.5">
                      {link.children.map((child) => (
                        <Link
                          key={child.href}
                          to={child.href}
                          className="block px-4 py-2 rounded text-xs transition-colors text-white/40 hover:text-white/80 hover:bg-white/5"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="pt-3 pb-2 flex gap-2">
                <Button
                  asChild
                  variant="outline"
                  className="flex-1 font-semibold rounded border-white/10 text-white/70 hover:text-white hover:bg-white/5 bg-transparent"
                >
                  <Link to="/contact" data-ocid="nav.mobile_contact_link">
                    Contact
                  </Link>
                </Button>
                <Button
                  asChild
                  className="flex-1 font-bold rounded"
                  style={{
                    background: "oklch(0.89 0.18 95)",
                    color: "oklch(0.08 0 0)",
                  }}
                  data-ocid="nav.mobile_start_button"
                >
                  <Link to="/contact">Get in touch</Link>
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
