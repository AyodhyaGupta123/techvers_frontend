import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Pause, Play } from "lucide-react";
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
          className="group relative flex h-18 min-w-56 items-center gap-3 overflow-hidden rounded-lg border border-white/8 bg-white/2.5 pr-4 transition-colors duration-300 hover:border-cyan/30 hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan sm:min-w-64 sm:pr-5"
        >
          <img
            src={client.image}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="h-full w-20 shrink-0 object-cover opacity-80 transition duration-300 group-hover:scale-105 group-hover:opacity-100 sm:w-24"
          />
          <span className="min-w-0 flex-1 font-display text-sm font-semibold leading-tight text-white/70 transition-colors group-hover:text-white">
            {client.name}
          </span>
          <ArrowUpRight size={15} className="mr-1 shrink-0 text-muted-foreground transition-colors group-hover:text-cyan" />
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
    <section id="clients" aria-labelledby="clients-heading" className="overflow-hidden border-y border-white/8 bg-background py-16 sm:py-20">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-7xl px-5 text-center sm:px-8"
      >
        <p className="inline-flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
          <span className="h-px w-6 bg-cyan/60" /> Trusted by growing brands <span className="h-px w-6 bg-cyan/60" />
        </p>
        <h2 id="clients-heading" className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
          Client <span className="text-gradient-cyan">Partners</span>
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-muted-foreground">
          A selection of teams we have partnered with to build and grow digital products.
        </p>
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
      <div className="mx-auto mt-5 flex max-w-7xl justify-end px-5 sm:px-8">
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