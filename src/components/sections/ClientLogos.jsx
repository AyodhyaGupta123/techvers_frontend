import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Pause, Play, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import DigiRankImage from "../../assets/projects/digirank.png";
import RkDwellingImage from "../../assets/projects/rkdwelling.png";
import CinfyImage from "../../assets/projects/cinfy.png";

const clients = [
  { name: "Get Your Lawyers", link: "https://www.getyourlawyers.com/", initials: "GY", accent: "oklch(0.78 0.15 82)" },
  { name: "Hotel The Galaxy", link: "https://hotelthegalaxy.in", initials: "HG", accent: "oklch(0.76 0.15 48)" },
  { name: "Eagle Incense Sticks", image: "https://res.cloudinary.com/dflevy9ms/image/upload/v1784637947/eagle/products/vo5cw0saymmlvikgha2u.png", link: "https://eagleincensesticks.com/", initials: "E", accent: "oklch(0.75 0.18 35)" },
  { name: "DigiRank360", image: DigiRankImage, link: "https://www.digirank360.com", initials: "DR", accent: "oklch(0.72 0.19 48)" },
  { name: "RK Dwelling Creation", image: RkDwellingImage, link: "https://rkdwellingcreation.in/", initials: "RK", accent: "oklch(0.75 0.12 95)" },
  { name: "OmnyX IT Global", link: "https://www.omnyxglobal.com/", initials: "OX", accent: "oklch(0.72 0.19 260)" },
  { name: "Cinfy", image: CinfyImage, link: "https://cinfy.co/", initials: "C", accent: "oklch(0.75 0.18 155)" },
  { name: "AyuvaPro", link: "https://www.ayuvapro.com/", initials: "AP", accent: "oklch(0.72 0.16 300)" },
];

function PartnerCard({ client, duplicate = false }) {
  return (
    <a
      href={client.link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Visit ${client.name} website`}
      tabIndex={duplicate ? -1 : undefined}
      className="group relative flex h-[6.5rem] w-[16.5rem] shrink-0 items-center gap-4 overflow-hidden rounded-2xl border border-white/[0.09] bg-[linear-gradient(145deg,rgba(255,255,255,0.055),rgba(255,255,255,0.018))] p-3.5 shadow-[0_16px_42px_-34px_rgba(0,0,0,0.9)] transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.045] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan sm:w-[18rem] sm:p-4"
    >
      <span
        className="relative grid h-[3.65rem] w-[3.65rem] shrink-0 place-items-center overflow-hidden rounded-xl border border-white/10 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.12),rgba(255,255,255,0.025)_68%)]"
        style={{ boxShadow: `inset 0 0 22px ${client.accent}12` }}
      >
        {client.image ? (
          <img src={client.image} alt="" aria-hidden="true" loading="lazy" className="h-full w-full object-contain p-2.5 opacity-90 transition duration-300 group-hover:scale-105 group-hover:opacity-100" />
        ) : (
          <span className="font-display text-lg font-bold tracking-tight" style={{ color: client.accent }}>{client.initials}</span>
        )}
        <span aria-hidden="true" className="absolute inset-x-2 bottom-1 h-px" style={{ background: `linear-gradient(90deg, transparent, ${client.accent}, transparent)` }} />
      </span>
      <span className="min-w-0 flex-1 pr-5">
        <span className="mb-2 block h-0.5 w-6 rounded-full transition-all duration-300 group-hover:w-9" style={{ backgroundColor: client.accent }} />
        <span className="block font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">Client partner</span>
        <span className="mt-1 block font-display text-sm font-semibold leading-snug text-foreground/90 transition-colors group-hover:text-foreground">{client.name}</span>
      </span>
      <span aria-hidden="true" className="absolute right-3 top-3 grid h-7 w-7 place-items-center rounded-full border border-white/[0.08] bg-white/[0.02] text-muted-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:border-cyan/30 group-hover:text-cyan">
        <ArrowUpRight size={13} />
      </span>
    </a>
  );
}

function LogoRow({ duplicate = false }) {
  return (
    <div className="flex shrink-0 items-center gap-3 px-1 sm:gap-4 sm:px-2" aria-hidden={duplicate} inert={duplicate || undefined}>
      {clients.map((client) => <PartnerCard key={`${duplicate ? "copy" : "main"}-${client.name}`} client={client} duplicate={duplicate} />)}
    </div>
  );
}

export default function ClientLogos() {
  const [paused, setPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const animationPaused = paused || prefersReducedMotion;

  return (
    <section id="clients" aria-labelledby="clients-heading" className="brand-surface-alt brand-divider relative isolate overflow-hidden border-y py-16 sm:py-20 lg:py-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid opacity-[0.07]" />
      <motion.div aria-hidden="true" className="pointer-events-none absolute -left-40 top-0 h-80 w-80 rounded-full bg-cyan/[0.055] blur-[110px]" animate={prefersReducedMotion ? undefined : { x: [0, 24, 0], y: [0, 12, 0] }} transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }} />
      <motion.div aria-hidden="true" className="pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-orange-400/[0.045] blur-[110px]" animate={prefersReducedMotion ? undefined : { x: [0, -20, 0], y: [0, -14, 0] }} transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }} />

      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.55 }}
        className="relative mx-auto flex max-w-7xl flex-col gap-6 px-5 sm:px-8 lg:flex-row lg:items-end lg:justify-between lg:gap-10 lg:px-10"
      >
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-cyan/15 bg-cyan/[0.05] px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-cyan sm:text-[10px]">
            <Sparkles size={12} aria-hidden="true" /> Trusted partnerships
          </p>
          <h2 id="clients-heading" className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Client <span className="text-gradient-cyan">Partners</span>
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            A selection of teams we’ve partnered with to build and grow thoughtful digital experiences.
          </p>
        </div>

        <div className="flex w-full flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.025] p-4 sm:w-auto sm:min-w-[20rem] sm:flex-nowrap sm:gap-5 sm:p-5">
          <div className="flex items-center gap-4">
            <span className="relative grid h-12 w-12 shrink-0 place-items-center rounded-full border border-cyan/20 bg-cyan/[0.04] sm:h-14 sm:w-14">
              <motion.span aria-hidden="true" className="absolute inset-1 rounded-full border border-dashed border-cyan/35" animate={prefersReducedMotion ? undefined : { rotate: 360 }} transition={{ duration: 16, repeat: Infinity, ease: "linear" }} />
              <span className="font-display text-xl font-bold text-cyan sm:text-2xl">{String(clients.length).padStart(2, "0")}</span>
            </span>
            <span className="max-w-28 font-mono text-[9px] uppercase leading-relaxed tracking-[0.14em] text-muted-foreground sm:text-[10px]">Featured client partners</span>
          </div>
          <Link to="/work" className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-xl border border-white/10 px-3.5 text-xs font-semibold text-foreground transition-colors hover:border-cyan/30 hover:bg-cyan/[0.04] hover:text-cyan focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan">
            Explore work <ArrowUpRight size={14} />
          </Link>
        </div>
      </motion.div>

      <div className="client-marquee-viewport relative mt-8 overflow-x-auto overscroll-x-contain touch-pan-x py-2 sm:mt-10">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-background to-transparent sm:w-20" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-background to-transparent sm:w-20" />
        <div className="client-marquee-track animate-marquee flex w-max" style={{ animationPlayState: animationPaused ? "paused" : "running" }}>
          <LogoRow />
          <LogoRow duplicate />
        </div>
      </div>

      <div className="relative mx-auto mt-3 flex max-w-7xl items-center justify-between gap-3 px-5 sm:px-8 lg:px-10">
        <p className="inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.13em] text-muted-foreground sm:text-[10px]">
          <span className="h-px w-5 bg-cyan/50" /> Selected collaborations
        </p>
        <button
          type="button"
          onClick={() => setPaused((current) => !current)}
          disabled={prefersReducedMotion}
          aria-label={prefersReducedMotion ? "Logo animation disabled by reduced motion preference" : paused ? "Resume client logos" : "Pause client logos"}
          aria-pressed={animationPaused}
          className="inline-flex min-h-9 items-center gap-2 rounded-lg px-3 text-xs font-medium text-muted-foreground transition-colors hover:bg-white/5 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan disabled:cursor-default"
        >
          {animationPaused ? <Play size={14} /> : <Pause size={14} />}
          <span>{prefersReducedMotion ? "Motion reduced" : paused ? "Resume" : "Pause"}</span>
        </button>
      </div>
    </section>
  );
}
