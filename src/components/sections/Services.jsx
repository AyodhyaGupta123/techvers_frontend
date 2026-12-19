import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CalendarCheck, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
import SectionHeader from "./SectionHeader";
import services from "../../data/services";

const entranceOffsets = [
  { y: 24 },
  { x: -20 },
  { scale: 0.94 },
  { x: 20 },
];

function ServiceCard({ service, index }) {
  const Icon = service.icon;
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      initial={
        reduceMotion
          ? false
          : { opacity: 0, ...entranceOffsets[index % entranceOffsets.length] }
      }
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.45, delay: (index % 3) * 0.07 }}
      tabIndex={0}
      className="group relative flex h-[22.5rem] flex-col overflow-hidden rounded-[1.35rem] border border-white/[0.08] bg-[linear-gradient(145deg,rgba(255,255,255,0.055),rgba(255,255,255,0.018)_48%,rgba(255,255,255,0.03))] p-6 shadow-[0_22px_65px_-48px_rgba(0,0,0,0.95)] backdrop-blur-xl transition-all duration-500 hover:-translate-y-2.5 hover:border-white/[0.16] hover:shadow-[0_32px_90px_-38px_oklch(0.82_0.15_200/0.28)] focus-within:-translate-y-1.5 sm:p-7"
    >
      <div
        className="pointer-events-none absolute -right-20 -top-20 h-52 w-52 rounded-full opacity-[0.09] blur-3xl transition-all duration-700 group-hover:scale-125 group-hover:opacity-30"
        style={{ backgroundColor: service.color }}
      />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_100%_0%,rgba(255,255,255,0.06),transparent_35%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-8 h-12 w-px origin-center scale-y-0 transition-transform duration-500 group-hover:scale-y-100"
        style={{ background: `linear-gradient(180deg, transparent, ${service.color}, transparent)` }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-8 bottom-0 h-px origin-left scale-x-0 transition-transform duration-700 group-hover:scale-x-100"
        style={{ background: `linear-gradient(90deg, transparent, ${service.color}, transparent)` }}
      />
      <div className="relative flex items-center justify-between">
        <div
          className="relative grid h-14 w-14 place-items-center rounded-2xl border border-white/[0.10] bg-black/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-all duration-500 group-hover:-rotate-3 group-hover:scale-105 group-hover:border-white/20"
          style={{ color: service.color }}
        >
          <span
            aria-hidden="true"
            className="absolute inset-1 rounded-xl border border-dashed opacity-30"
            style={{ borderColor: service.color }}
          />
          <Icon className="relative" size={24} strokeWidth={1.55} />
        </div>
        <span
          className="grid h-9 min-w-9 place-items-center rounded-full border border-white/[0.08] px-2 font-mono text-[10px] tracking-[0.12em] text-muted-foreground transition-all duration-500 group-hover:border-white/20 group-hover:text-foreground"
          style={{ background: "rgba(255,255,255,0.025)" }}
        >
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <div className="relative mt-5">
        <p
          className="font-mono text-[9px] uppercase tracking-[0.20em]"
          style={{ color: service.color }}
        >
          {service.eyebrow}
        </p>
        <h3 className="mt-2 max-w-[13rem] font-display text-xl font-bold leading-[1.12] tracking-[-0.035em] transition-colors duration-300 group-hover:text-white sm:text-[1.65rem]">
          {service.navLabel}
        </h3>
        <p className="mt-3 max-w-[20rem] text-sm leading-[1.65] text-muted-foreground">
          {service.shortDescription}
        </p>
      </div>

      <div className="relative mt-4 flex flex-wrap gap-2">
        {service.tags.map((tag) => (
          <span
            key={tag}
            className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.07] bg-white/[0.025] px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.08em] text-muted-foreground transition-colors duration-300 group-hover:border-white/[0.12]"
          >
            <CheckCircle2 className="h-3 w-3 shrink-0" style={{ color: service.color }} />
            {tag}
          </span>
        ))}
      </div>

      <div
        className="absolute inset-x-0 bottom-0 z-20 h-[58%] translate-y-[calc(100%-3.5rem)] rounded-t-[1.35rem] border-t border-white/[0.10] bg-[linear-gradient(145deg,rgba(20,29,45,0.98),rgba(8,13,24,0.98))] px-5 pt-3 pb-5 shadow-[0_-22px_55px_-30px_rgba(0,0,0,0.95)] backdrop-blur-2xl transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-focus-within:translate-y-0 group-active:translate-y-0 sm:px-6"
      >
        <div
          aria-hidden="true"
          className="absolute inset-x-6 top-0 h-px"
          style={{ background: `linear-gradient(90deg, transparent, ${service.color}, transparent)` }}
        />
        <div className="flex h-10 items-center justify-between border-b border-white/[0.07]">
          <p className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em] text-foreground/75">
            <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: service.color, boxShadow: `0 0 14px ${service.color}` }} />
            Explore solution
          </p>
          <ArrowRight size={15} className="text-muted-foreground transition-transform duration-500 group-hover:translate-x-1 group-hover:text-cyan" />
        </div>
        <p className="mt-3 line-clamp-3 text-xs leading-[1.65] text-white/70 sm:text-sm">
          {service.intro}
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <Link
            to={`/services/${service.slug}`}
            className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-white/12 bg-white/[0.055] px-3.5 text-xs font-semibold text-foreground transition-all hover:border-white/25 hover:bg-white/[0.09]"
          >
            View details
            <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
          </Link>
          <Link
            to="/contact#contact"
            className="btn-cyan inline-flex min-h-10 items-center gap-2 rounded-lg px-3.5 text-xs font-bold"
          >
            <CalendarCheck size={14} />
            Book now
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

export default function Services() {
  return (
    <section id="services" className="relative bg-background py-20 sm:py-28">
      <SectionHeader
        eyebrow="What we do"
        title="The services to"
        accent="move you forward."
        description="A connected team for technology, creative and growth — from your first idea to the next stage of your business."
      />

      <div className="mx-auto mt-12 max-w-7xl px-5 sm:mt-16 sm:px-8 lg:px-10">
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {services.map((service, index) => (
            <ServiceCard key={service.slug} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
