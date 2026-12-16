import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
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
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-card/45 p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan/35 hover:bg-card/80 sm:p-7"
    >
      <div
        className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-20"
        style={{ backgroundColor: service.color }}
      />
      <div className="relative flex items-center justify-between">
        <div
          className="grid h-12 w-12 place-items-center rounded-xl border border-white/10 bg-white/[0.04]"
          style={{ color: service.color }}
        >
          <Icon size={22} strokeWidth={1.7} />
        </div>
        <span className="font-mono text-xs tracking-[0.16em] text-muted-foreground">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <div className="relative mt-6">
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-cyan">
          {service.eyebrow}
        </p>
        <h3 className="mt-2 font-display text-xl font-bold tracking-tight sm:text-2xl">
          {service.navLabel}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          {service.shortDescription}
        </p>
      </div>

      <div className="relative mt-5 flex flex-wrap gap-2">
        {service.tags.map((tag) => (
          <span
            key={tag}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.025] px-2.5 py-1 font-mono text-[10px] text-muted-foreground"
          >
            <CheckCircle2 className="h-3 w-3" style={{ color: service.color }} />
            {tag}
          </span>
        ))}
      </div>

      <Link
        to={`/services/${service.slug}`}
        className="relative mt-auto flex items-center justify-between border-t border-white/10 pt-5 text-sm font-semibold text-foreground transition-colors hover:text-cyan focus-visible:text-cyan"
      >
        Explore service
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </Link>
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
