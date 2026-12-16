import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import { Link } from "react-router-dom";
import DigiRankImage from "../../assets/projects/digirank.png";
import RkDwellingImage from "../../assets/projects/rkdwelling.png";

const clients = [
  {
    name: "Kat Forever",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=500&q=80",
    link: "https://www.katforever.in/",
  },
  {
    name: "Get Your Lawyers",
    image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=500&q=80",
    link: "https://www.getyourlawyers.com/",
  },
  {
    name: "Hotel The Galaxy",
    image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=500&q=80",
    link: "https://hotelthegalaxy.in",
  },
  {
    name: "Eagle Incense Sticks",
    image: "https://res.cloudinary.com/dflevy9ms/image/upload/v1784637947/eagle/products/vo5cw0saymmlvikgha2u.png",
    link: "https://eagleincensesticks.com/",
  },
  {
    name: "DigiRank360",
    image: DigiRankImage,
    link: "https://www.digirank360.com",
  },
  {
    name: "RK Dwelling Creation",
    image: RkDwellingImage,
    link: "https://rkdwellingcreation.in/",
  },
];

function LogoRow({ items, ariaHidden = false }) {
  return (
    <div className="flex shrink-0 items-center gap-3 px-2 sm:gap-4" aria-hidden={ariaHidden} role="list" inert={ariaHidden || undefined}>
      {items.map((client) => (
        <a
          key={`${ariaHidden ? "copy" : "original"}-${client.name}`}
          href={client.link}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visit ${client.name} project`}
          role="listitem"
          className="group relative flex h-22 min-w-60 items-center gap-3 overflow-hidden rounded-xl border border-white/10 bg-[linear-gradient(145deg,oklch(0.18_0.04_255/0.8),oklch(0.13_0.035_255/0.8))] p-2.5 shadow-[0_16px_45px_-30px_rgba(0,0,0,0.9)] transition duration-300 hover:-translate-y-1 hover:border-cyan/35 hover:bg-white/5 hover:shadow-[0_20px_50px_-28px_oklch(0.82_0.15_200/0.32)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan sm:min-w-68"
        >
          <div className="relative grid h-16 w-18 shrink-0 place-items-center overflow-hidden rounded-lg border border-white/10 bg-background">
            <img
              src={client.image}
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="h-full w-full object-cover opacity-75 transition duration-500 group-hover:scale-110 group-hover:opacity-100"
            />
            <span className="pointer-events-none absolute inset-0 bg-linear-to-t from-background/30 to-transparent" />
          </div>
          <span className="min-w-0 flex-1">
            <span className="mb-1 block font-mono text-[9px] uppercase tracking-[0.16em] text-cyan/80">
              Featured partner
            </span>
            <span className="block font-display text-sm font-semibold leading-tight text-white/75 transition-colors group-hover:text-white sm:text-base">
              {client.name}
            </span>
          </span>
          <span className="mr-1 grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/10 text-muted-foreground transition-all group-hover:border-cyan/30 group-hover:bg-cyan/10 group-hover:text-cyan">
            <ArrowUpRight size={15} />
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -left-1/2 top-0 z-10 h-full w-1/3 -skew-x-12 bg-linear-to-r from-transparent via-cyan/10 to-transparent opacity-0 transition-all duration-700 ease-out group-hover:left-[120%] group-hover:opacity-100 group-focus-visible:left-[120%] group-focus-visible:opacity-100"
          />
        </a>
      ))}
    </div>
  );
}

export default function ClientLogos() {
  const [paused, setPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const animationPaused = paused || prefersReducedMotion;

  return (
    <section id="clients" aria-labelledby="clients-heading" className="relative isolate overflow-hidden border-y border-white/8 bg-background py-16 sm:py-20 lg:py-24">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.08]" />
      <motion.div
        className="pointer-events-none absolute -left-48 top-0 h-96 w-96 rounded-full bg-cyan/[0.06] blur-[120px]"
        animate={prefersReducedMotion ? undefined : { x: [0, 36, 0], y: [0, 18, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="pointer-events-none absolute -right-48 bottom-0 h-96 w-96 rounded-full bg-blue-500/[0.06] blur-[120px]"
        animate={prefersReducedMotion ? undefined : { x: [0, -30, 0], y: [0, -22, 0] }}
        transition={{ duration: 19, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6 }}
        className="relative mx-auto flex max-w-7xl flex-col gap-7 px-5 sm:px-8 lg:flex-row lg:items-end lg:justify-between lg:gap-10 lg:px-10"
      >
        <div className="max-w-2xl text-left">
          <p className="inline-flex items-center gap-2.5 rounded-full border border-cyan/15 bg-cyan/[0.05] px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-cyan sm:text-[10px]">
            <span className={`${prefersReducedMotion ? "" : "pulse-dot"} h-1.5 w-1.5 rounded-full bg-cyan`} />
            Trusted partnerships
          </p>
          <h2 id="clients-heading" className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Client <span className="text-gradient-cyan">Partners</span>
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            A selection of teams we have partnered with to build and grow thoughtful digital experiences.
          </p>
        </div>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, x: 18 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, delay: 0.12 }}
          className="flex w-full flex-wrap items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.025] p-4 sm:w-auto sm:min-w-72 sm:flex-nowrap sm:gap-5 sm:p-5"
        >
          <div className="flex items-center gap-4">
            <span className="relative grid h-14 w-14 shrink-0 place-items-center rounded-full border border-cyan/20 bg-cyan/[0.04]">
              <motion.span
                aria-hidden="true"
                className="absolute inset-1 rounded-full border border-dashed border-cyan/35"
                animate={prefersReducedMotion ? undefined : { rotate: 360 }}
                transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
              />
              <span className="font-display text-2xl font-bold text-cyan">
                {String(clients.length).padStart(2, "0")}
              </span>
            </span>
            <span className="max-w-28 font-mono text-[9px] uppercase leading-relaxed tracking-[0.14em] text-muted-foreground sm:text-[10px]">
              Featured client partners
            </span>
          </div>
          <Link
            to="/work"
            className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-lg border border-white/10 px-3 text-xs font-semibold text-foreground transition-colors hover:border-cyan/35 hover:text-cyan focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan"
          >
            Explore work <ArrowUpRight size={14} />
          </Link>
        </motion.div>
      </motion.div>

      <div className="relative mt-9 overflow-hidden before:pointer-events-none before:absolute before:inset-y-0 before:left-0 before:z-10 before:w-10 before:bg-linear-to-r before:from-background before:to-transparent after:pointer-events-none after:absolute after:inset-y-0 after:right-0 after:z-10 after:w-10 after:bg-linear-to-l after:from-background after:to-transparent sm:mt-11 sm:before:w-24 sm:after:w-24">
        <div
          className="client-marquee-track flex w-max animate-marquee"
          style={{ animationPlayState: animationPaused ? "paused" : "running" }}
        >
          <LogoRow items={clients} />
          <LogoRow items={clients} ariaHidden />
        </div>
      </div>
      <div className="relative mx-auto mt-5 flex max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
        <p className="inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.13em] text-muted-foreground sm:text-[10px]">
          <span className="h-px w-5 bg-cyan/50" />
          Selected collaborations
        </p>
        <button
          type="button"
          onClick={() => setPaused((current) => !current)}
          disabled={prefersReducedMotion}
          aria-label={prefersReducedMotion ? "Logo animation disabled by reduced motion preference" : paused ? "Play client logos" : "Pause client logos"}
          aria-pressed={paused || Boolean(prefersReducedMotion)}
          title={prefersReducedMotion ? "Reduced motion enabled" : paused ? "Play animation" : "Pause animation"}
          className="inline-flex min-h-9 items-center gap-2 rounded-md px-3 text-xs font-medium text-muted-foreground transition-colors hover:bg-white/5 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan disabled:cursor-default"
        >
          {animationPaused ? <Play size={14} /> : <Pause size={14} />}
          <span>{prefersReducedMotion ? "Motion reduced" : paused ? "Resume" : "Pause"}</span>
        </button>
      </div>
    </section>
  );
}