import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import services from "../../data/services";

const links = [
  { label: "About", href: "/about" },
  { label: "Work", href: "/work" },
  { label: "Process", href: "/process" },
  { label: "Team", href: "/team" },
  // { label: "Leader", href: "/leader" }, // Temporarily hidden from navigation
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const servicesActive = location.pathname.startsWith("/services");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "glossy-divider border-b bg-[oklch(0.11_0.04_258/0.88)] shadow-[0_12px_38px_-18px_rgba(0,0,0,0.85)] backdrop-blur-2xl"
          : "bg-transparent"
      }`}
    >
      <div
        className={`mx-auto flex items-center justify-between transition-all duration-500 ${
          scrolled
            ? "max-w-7xl px-5 py-3 sm:px-7"
            : "max-w-[1400px] px-6 py-5 sm:px-10"
        }`}
      >
        <Link to="/" className="flex shrink-0 items-center gap-3">
          <span className="grid h-10 w-36 place-items-center rounded-lg bg-white px-2 py-1 shadow-[0_8px_28px_-16px_rgba(255,255,255,0.5)]">
            <img
              className="h-auto max-h-8 w-32 object-contain"
              src="/techverse_logo.png"
              alt="TechVers"
            />
          </span>
        </Link>

        <nav
          aria-label="Main navigation"
          className={`hidden items-center gap-1 rounded-full transition-all duration-500 md:flex ${
            scrolled
              ? "border border-white/10 bg-background/70 px-2 py-1.5 shadow-[0_8px_40px_-12px_rgba(0,0,0,0.6)] backdrop-blur-2xl"
              : "bg-transparent px-2 py-1.5"
          }`}
        >
          <div className="group relative">
            <Link
              to="/services"
              aria-current={servicesActive ? "page" : undefined}
              className="relative inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-sm font-medium"
            >
              {servicesActive && (
                <span
                  className="absolute inset-0 rounded-full"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.72 0.19 48), oklch(0.82 0.16 72))",
                  }}
                />
              )}
              <span
                className={`relative z-10 ${
                  servicesActive
                    ? "text-[oklch(0.16_0.05_255)]"
                    : "text-muted-foreground transition-colors group-hover:text-foreground"
                }`}
              >
                Services
              </span>
              <ChevronDown
                aria-hidden="true"
                size={14}
                className={`relative z-10 text-muted-foreground transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180 ${
                  servicesActive ? "text-[oklch(0.16_0.05_255/0.8)]" : ""
                }`}
              />
            </Link>
            <div className="invisible absolute left-1/2 top-full z-50 w-[min(34rem,90vw)] -translate-x-1/2 pt-4 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
              <div className="rounded-2xl border border-white/10 bg-background/95 p-3 shadow-[0_24px_70px_-24px_rgba(0,0,0,0.9)] backdrop-blur-2xl">
                <div className="flex items-center justify-between px-3 pb-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                    Explore our services
                  </span>
                  <Link
                    to="/services"
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-cyan hover:text-foreground"
                  >
                    All services <ArrowUpRight size={13} />
                  </Link>
                </div>
                <div className="grid max-h-[65vh] grid-cols-2 gap-1 overflow-y-auto">
                  {services.map((service) => {
                    const isActive = location.pathname === `/services/${service.slug}`;
                    return (
                      <Link
                        key={service.slug}
                        to={`/services/${service.slug}`}
                        className={`rounded-xl px-3 py-2.5 text-xs transition-colors ${
                          isActive
                            ? "bg-cyan/10 text-cyan"
                            : "text-muted-foreground hover:bg-white/[0.05] hover:text-foreground"
                        }`}
                      >
                        {service.navLabel}
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {links.map((link) => {
            const isActive = location.pathname === link.href;
            return (
              <Link
                key={link.href}
                to={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-white/[0.08] text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <Link
          to="/contact#contact"
          className={`hidden items-center gap-2 rounded-full text-sm font-semibold text-[oklch(0.16_0.05_255)] transition-all duration-500 md:inline-flex ${
            scrolled
              ? "px-5 py-2.5 shadow-[0_8px_30px_-8px_oklch(0.65_0.19_48/0.55)] hover:shadow-[0_12px_40px_-6px_oklch(0.65_0.19_48/0.7)]"
              : "px-6 py-3 hover:scale-[1.03]"
          }`}
          style={{
            background:
              "linear-gradient(135deg, oklch(0.72 0.19 48), oklch(0.82 0.16 72))",
          }}
        >
          Book a Demo
        </Link>

        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-background/60 backdrop-blur md:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="mx-4 mt-2 max-h-[75vh] overflow-y-auto rounded-3xl border border-white/10 bg-background/95 backdrop-blur-2xl md:hidden"
        >
          <div className="flex flex-col gap-1 px-6 py-5">
            <Link
              to="/services"
              onClick={() => setOpen(false)}
              className={`border-b border-white/5 py-3 text-sm font-semibold ${
                servicesActive ? "text-cyan" : "text-foreground"
              }`}
            >
              All services
            </Link>
            <div className="grid grid-cols-2 gap-1 border-b border-white/5 py-3">
              {services.map((service) => (
                <Link
                  key={service.slug}
                  to={`/services/${service.slug}`}
                  onClick={() => setOpen(false)}
                  className={`rounded-lg px-2 py-2 text-xs transition-colors ${
                    location.pathname === `/services/${service.slug}`
                      ? "bg-cyan/10 text-cyan"
                      : "text-muted-foreground hover:bg-white/[0.04] hover:text-foreground"
                  }`}
                >
                  {service.navLabel}
                </Link>
              ))}
            </div>
            {links.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                onClick={() => setOpen(false)}
                className={`border-b border-white/5 py-3 text-sm last:border-0 ${
                  location.pathname === link.href
                    ? "text-cyan"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/contact#contact"
              onClick={() => setOpen(false)}
              className="mt-3 inline-flex justify-center rounded-full px-5 py-3 text-sm font-semibold text-[oklch(0.16_0.05_255)]"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.72 0.19 48), oklch(0.82 0.16 72))",
              }}
            >
              Book a Demo
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
