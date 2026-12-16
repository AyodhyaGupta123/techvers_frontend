import {
  ArrowRight,
  ArrowUpRight,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import {
  FaFacebookF,
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
  FaWhatsapp,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import services from "../../data/services";

const companyLinks = [
  { label: "About us", href: "/about" },
  { label: "Our team", href: "/team" },
  { label: "Careers", href: "/contact" },
];

const resourceLinks = [
  { label: "Portfolio", href: "/work" },
  { label: "Case studies", href: "/case-studies" },
  { label: "Our process", href: "/process" },
];

const featuredServiceSlugs = [
  "web-development",
  "mobile-app-development",
  "software-development",
  "ai-solutions",
  "meta-ads",
  "whatsapp-integration",
];
const featuredServices = services.filter((service) =>
  featuredServiceSlugs.includes(service.slug),
);

const socialLinks = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/144615037/admin/page-posts/published",
    icon: FaLinkedinIn,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/techvers.in/",
    icon: FaInstagram,
  },
  {
    label: "GitHub",
    href: "https://github.com/AyodhyaGupta123?tab=repositories",
    icon: FaGithub,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/share/1BxzaNWK4L/",
    icon: FaFacebookF,
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/919682780369?text=Hello%20TechVers%2C%20I%20want%20to%20discuss%20a%20project.",
    icon: FaWhatsapp,
  },
];

const linkClass =
  "text-sm text-muted-foreground transition-colors duration-200 hover:text-cyan";

function FooterColumn({ title, children }) {
  return (
    <div>
      <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-foreground/80">
        {title}
      </h3>
      <ul className="mt-5 space-y-3">{children}</ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="relative isolate overflow-hidden border-t border-white/[0.08] bg-[oklch(0.115_0.035_255)] text-foreground">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid opacity-[0.08]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-cyan/[0.06] blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-5 pt-12 sm:px-8 sm:pt-16 lg:px-10">
        <section className="relative isolate overflow-hidden rounded-2xl border border-cyan/15 bg-[linear-gradient(115deg,oklch(0.18_0.045_255/0.95),oklch(0.14_0.04_255/0.88))] p-6 sm:rounded-3xl sm:p-8 lg:flex lg:items-center lg:justify-between lg:gap-10 lg:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 -top-24 h-64 w-64 rounded-full bg-cyan/[0.09] blur-[80px]"
          />
          <div className="relative max-w-2xl">
            <p className="inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em] text-cyan sm:text-[10px]">
              <span className="h-px w-6 bg-cyan" />
              The next step starts here
            </p>
            <h2 className="mt-4 font-display text-2xl font-bold leading-tight sm:text-3xl lg:text-4xl">
              Have an idea worth building?
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
              Tell us what you&apos;re working toward. We&apos;ll help you shape
              a clear, practical way forward.
            </p>
          </div>
          <div className="relative mt-6 flex flex-col gap-3 sm:flex-row lg:mt-0 lg:shrink-0">
            <Link
              to="/contact#contact"
              className="btn-cyan group inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold"
            >
              Start a conversation
              <ArrowRight
                size={15}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
            <a
              href="https://wa.me/919682780369?text=Hello%20TechVers%2C%20I%20want%20to%20discuss%20a%20project."
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.035] px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-white/20 hover:bg-white/[0.07]"
            >
              <MessageCircle size={15} />
              WhatsApp
            </a>
          </div>
        </section>

        <div className="grid grid-cols-2 gap-x-6 gap-y-10 border-b border-white/[0.08] py-12 sm:gap-x-8 md:grid-cols-4 lg:grid-cols-[1.4fr_0.75fr_1.15fr_0.75fr_1.25fr] lg:gap-8 lg:py-14">
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <Link to="/" className="inline-flex items-center">
              <img
                src="/techverse_logo.png"
                alt="TechVers"
                className="h-9 w-36 object-contain object-left"
              />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              We bring technology, creative and growth together to build
              dependable digital experiences for ambitious businesses.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  title={label}
                  className="grid h-9 w-9 place-items-center rounded-lg border border-white/[0.09] bg-white/[0.025] text-muted-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan/30 hover:bg-cyan/[0.06] hover:text-cyan"
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          <FooterColumn title="Company">
            {companyLinks.map((link) => (
              <li key={link.label}>
                <Link to={link.href} className={linkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
          </FooterColumn>

          <FooterColumn title="Services">
            {featuredServices.map((service) => (
              <li key={service.slug}>
                <Link to={`/services/${service.slug}`} className={linkClass}>
                  {service.navLabel}
                </Link>
              </li>
            ))}
            <li className="pt-1">
              <Link
                to="/services"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan transition-colors hover:text-foreground"
              >
                All services <ArrowUpRight size={13} />
              </Link>
            </li>
          </FooterColumn>

          <FooterColumn title="Explore">
            {resourceLinks.map((link) => (
              <li key={link.label}>
                <Link to={link.href} className={linkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
          </FooterColumn>

          <FooterColumn title="Get in touch">
            <li>
              <a
                href="tel:+919682780369"
                className="group flex items-center gap-2.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                <Phone
                  size={15}
                  className="shrink-0 text-cyan/80 transition-colors group-hover:text-cyan"
                />
                +91 9682780369
              </a>
            </li>
            <li>
              <a
                href="mailto:official@techvers.in"
                className="group flex items-center gap-2.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                <Mail
                  size={15}
                  className="shrink-0 text-cyan/80 transition-colors group-hover:text-cyan"
                />
                official@techvers.in
              </a>
            </li>
            <li>
              <span className="flex items-center gap-2.5 text-sm text-muted-foreground">
                <MapPin size={15} className="shrink-0 text-cyan/80" />
                Pan India
              </span>
            </li>
          </FooterColumn>
        </div>

        <div className="flex flex-col gap-4 py-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} TechVers. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link to="/about" className="transition-colors hover:text-foreground">
              About
            </Link>
            <Link to="/services" className="transition-colors hover:text-foreground">
              Services
            </Link>
            <Link to="/work" className="transition-colors hover:text-foreground">
              Work
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-1 transition-colors hover:text-foreground"
            >
              Contact <ArrowUpRight size={12} />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
