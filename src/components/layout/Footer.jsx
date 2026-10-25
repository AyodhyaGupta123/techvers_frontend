import { Phone, Mail, MapPin, ArrowUpRight, MessageCircle } from "lucide-react";
import { FaFacebookF, FaGithub, FaInstagram, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";

const companyLinks = [
  { label: "About Us", href: "/about" },
  { label: "Our Team", href: "/team" },
  { label: "Careers", href: "/contact" },
  { label: "Contact Us", href: "/contact" },
];

const serviceLinks = [
  { label: "Web Development", href: "/services/web-development" },
  { label: "Mobile App Development", href: "/services/mobile-app-development" },
  { label: "AI Solutions", href: "/services/ai-solutions" },
  { label: "WhatsApp Integration", href: "/services/whatsapp-integration" },
  { label: "Business Automation", href: "/services/business-automation" },
  { label: "AI Chatbots", href: "/services/ai-chatbots" },
  { label: "Website Maintenance", href: "/services/website-maintenance" },
];

const resourceLinks = [
  { label: "Portfolio", href: "/work" },
  { label: "Hire Developers", href: "/contact" },
  { label: "Case Studies", href: "/case-studies" },
];

const socialLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/144615037/admin/page-posts/published", icon: FaLinkedinIn },
  { label: "Instagram", href: "https://www.instagram.com/techvers.ig?stkn=MXB1aTdmZW9sOTFpcQ==", icon: FaInstagram },
  { label: "GitHub", href: "https://github.com/AyodhyaGupta123?tab=repositories", icon: FaGithub },
  { label: "Facebook", href: "https://www.facebook.com/share/1BxzaNWK4L/", icon: FaFacebookF },
  { label: "WhatsApp", href: "https://wa.me/919183079576?text=Hello%20TechVers%2C%20I%20want%20to%20discuss%20a%20project.", icon: FaWhatsapp },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-background text-foreground">
      <div className="mx-auto max-w-7xl px-6 pt-16 pb-12 lg:px-8">
        
        {/* Brand & Mission Statement Row */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-12 border-b border-white/10">
          <div className="flex items-center gap-4">
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-white/95 p-2 shadow-sm transition-transform hover:scale-105">
              <img src="/favicon.png" alt="TechVers" className="h-full w-full object-contain" />
            </div>
            <div>
              <span className="font-display text-xl font-bold tracking-tight">TechVers</span>
              <p className="text-xs text-muted-foreground font-medium">Digital Innovation Studio</p>
            </div>
          </div>
          <p className="max-w-md text-sm text-muted-foreground leading-relaxed">
            We build production-grade web, mobile, and AI platforms for businesses that need 
            to scale fast without compromising on quality or performance.
          </p>
        </div>

        {/* Navigation Grid */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-10 md:grid-cols-5 md:gap-x-8 md:gap-y-12 lg:grid-cols-4 lg:gap-x-12 lg:gap-y-10 border-b border-white/10">
          
          {/* Company Column */}
          <div className="col-span-1 lg:col-span-1">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Company</h3>
            <ul className="mt-4 space-y-3 text-sm">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-muted-foreground hover:text-foreground transition-colors duration-200">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div className="col-span-1 md:col-span-1 lg:col-span-1">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Services</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-muted-foreground hover:text-foreground transition-colors duration-200">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Column */}
          <div className="col-span-1 md:col-span-1 lg:col-span-1">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Resources</h3>
            <ul className="mt-4 space-y-3 text-sm">
              {resourceLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-muted-foreground hover:text-foreground transition-colors duration-200">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information Column */}
          <div className="col-span-2 md:col-span-2 lg:col-span-1">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Get in Touch</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href="tel:+919183079576"
                  className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors duration-200"
                >
                  <Phone size={16} className="text-primary shrink-0" />
                  <span>+91 91830 79576</span>
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/919183079576?text=Hello%20TechVers%2C%20I%20want%20to%20discuss%20a%20project."
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors duration-200"
                >
                  <MessageCircle size={16} className="text-emerald-500 shrink-0" />
                  <span>WhatsApp Chat</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:official@techvers.in"
                  className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors duration-200"
                >
                  <Mail size={16} className="text-primary shrink-0" />
                  <span>official@techvers.in</span>
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar: Location & Social Links */}
        <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
            <MapPin size={16} className="text-primary" />
            <span>Pan India Presence</span>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">Follow Us</span>
            <div className="flex flex-wrap gap-2.5">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  title={label}
                  className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 bg-white/[0.03] text-muted-foreground transition-all duration-200 hover:-translate-y-1 hover:border-cyan-400/50 hover:bg-cyan-400/10 hover:text-cyan-400 shadow-sm"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* Copyright Bar */}
      <div className="border-t border-white/10 bg-black/20">
        <div className="mx-auto max-w-7xl px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground lg:px-8">
          <div>© {new Date().getFullYear()} TechVers. All rights reserved.</div>
          <div className="flex flex-wrap gap-6">
            <a href="/about" className="hover:text-foreground transition-colors">About</a>
            <a href="/services" className="hover:text-foreground transition-colors">Services</a>
            <a href="/work" className="hover:text-foreground transition-colors">Work</a>
            <a href="/contact" className="inline-flex items-center gap-1 hover:text-foreground transition-colors">
              Contact <ArrowUpRight size={12} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}