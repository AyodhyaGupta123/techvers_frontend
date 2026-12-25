import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import SectionHeader from "./SectionHeader";
import services from "../../data/services";
import serviceGroups from "../../data/serviceGroups";

function ServiceGroup({ group, index, prefersReducedMotion }) {
  const Icon = group.icon;
  const groupServices = group.slugs
    .map((slug) => services.find((service) => service.slug === slug))
    .filter(Boolean);

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: prefersReducedMotion ? 0.15 : 0.45, delay: index * 0.07 }}
      style={{ "--group-color": group.color }}
      className="group relative isolate flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.09] bg-[linear-gradient(150deg,oklch(0.17_0.04_258/0.94),oklch(0.12_0.035_258/0.98))] p-5 shadow-[0_24px_70px_-48px_rgba(0,0,0,0.9)] transition-all duration-300 hover:-translate-y-1 hover:border-white/[0.16] sm:rounded-3xl sm:p-6"
    >
      <span className="pointer-events-none absolute -right-20 -top-24 h-56 w-56 rounded-full bg-[var(--group-color)] opacity-[0.07] blur-[75px] transition-opacity duration-500 group-hover:opacity-[0.13]" />
      <span className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[var(--group-color)]/55 to-transparent" />

      <div className="relative flex items-start justify-between gap-4">
        <span className="grid h-12 w-12 place-items-center rounded-2xl border border-white/[0.09] bg-black/15" style={{ color: group.color }}>
          <Icon size={22} strokeWidth={1.65} />
        </span>
        <span className="rounded-full border border-white/[0.08] bg-white/[0.025] px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.08em] text-muted-foreground">
          {String(groupServices.length).padStart(2, "0")} services
        </span>
      </div>

      <div className="relative mt-5">
        <p className="font-mono text-[9px] uppercase tracking-[0.17em]" style={{ color: group.color }}>
          Discipline {group.number}
        </p>
        <h3 className="mt-1.5 font-display text-xl font-semibold leading-tight tracking-[-0.025em] text-foreground sm:text-2xl">
          {group.title}
        </h3>
        <p className="mt-2.5 min-h-10 text-xs leading-relaxed text-muted-foreground sm:text-[13px]">
          {group.description}
        </p>
      </div>

      <div className="relative mt-4 border-t border-white/[0.08] pt-2">
        {groupServices.map((service) => (
          <Link
            key={service.slug}
            to={`/services/${service.slug}`}
            className="group/link flex min-h-11 items-center justify-between gap-3 border-b border-white/[0.055] py-2 text-[13px] text-foreground/80 transition-colors last:border-b-0 hover:text-foreground focus-visible:text-foreground"
          >
            <span className="flex min-w-0 items-center gap-2.5">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--group-color)] opacity-70 transition-all group-hover/link:opacity-100 group-hover/link:shadow-[0_0_10px_var(--group-color)]" />
              <span className="truncate">{service.navLabel}</span>
            </span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground/60 transition-all group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 group-hover/link:text-cyan" />
          </Link>
        ))}
      </div>

      <Link
        to={`/services/category/${group.id}`}
        className="relative mt-auto inline-flex min-h-11 items-center justify-between gap-3 border-t border-white/[0.08] pt-3.5 text-xs font-semibold text-foreground/75 transition-colors hover:text-cyan"
      >
        <span>Explore {group.title}</span>
        <span className="inline-flex items-center gap-1.5 text-muted-foreground transition-colors group-hover:text-cyan">
          View all <ArrowRight size={14} />
        </span>
      </Link>
    </motion.article>
  );
}

export default function Services() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="services" className="brand-surface brand-divider relative border-y py-16 sm:py-20 lg:py-24">
      <SectionHeader
        eyebrow="What we do"
        title="Build the product."
        accent="Grow the business."
        description="Find the right expertise at a glance. Every service connects to a dedicated page with deliverables, process and next steps."
      />

      <div className="mx-auto mt-9 grid max-w-7xl items-stretch gap-3 px-5 sm:mt-12 sm:grid-cols-2 sm:gap-4 sm:px-8 xl:grid-cols-3 xl:px-10">
        {serviceGroups.map((group, index) => (
          <ServiceGroup
            key={group.number}
            group={group}
            index={index}
            prefersReducedMotion={prefersReducedMotion}
          />
        ))}
      </div>

      <div className="mx-auto mt-7 flex max-w-7xl flex-col items-start justify-between gap-4 px-5 sm:flex-row sm:items-center sm:px-8 lg:px-10">
        <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
          Not sure which service fits? We can help shape the right starting point.
        </p>
        <Link to="/contact#contact" className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-white/10 bg-white/[0.025] px-4 text-xs font-semibold text-foreground transition-colors hover:border-cyan/30 hover:text-cyan">
          Talk to our team <ArrowRight size={14} />
        </Link>
      </div>
    </section>
  );
}
