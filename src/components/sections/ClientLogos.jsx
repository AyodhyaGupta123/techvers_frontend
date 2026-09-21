import { motion } from "framer-motion";

const clients = [
  { name: "Kat Forever", mark: "KF" },
  { name: "Get Your Lawyers", mark: "GYL" },
  { name: "Hotel The Galaxy", mark: "HG" },
  { name: "Eagle Incense Sticks", mark: "EI" },
  { name: "DigiRank360", mark: "D360" },
  { name: "RK Dwelling Creation", mark: "RK" },
];

function LogoRow({ items, ariaHidden = false }) {
  return (
    <div className="flex shrink-0 items-center gap-4 px-2" aria-hidden={ariaHidden}>
      {items.map((client) => (
        <div
          key={`${ariaHidden ? "copy" : "original"}-${client.name}`}
          className="group flex h-20 min-w-52 items-center gap-3 rounded-xl border border-white/10 bg-white/2.5 px-5 transition-colors duration-300 hover:border-cyan/30 hover:bg-white/6"
        >
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-white/15 font-display text-xs font-bold tracking-tight text-white/70 transition-colors group-hover:border-cyan group-hover:text-cyan">
            {client.mark}
          </span>
          <span className="whitespace-nowrap font-display text-sm font-semibold tracking-tight text-white/55 transition-colors group-hover:text-white">
            {client.name}
          </span>
        </div>
      ))}
    </div>
  );
}

export default function ClientLogos() {
  return (
    <section id="clients" className="overflow-hidden border-y border-white/6 bg-background py-20">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-7xl px-6 text-center"
      >
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
          Trusted By Growing Brands
        </p>
        <h2 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl">
          Client <span className="text-gradient-cyan">Partners</span>
        </h2>
      </motion.div>

      <div className="relative mt-12 overflow-hidden before:absolute before:inset-y-0 before:left-0 before:z-10 before:w-24 before:bg-linear-to-r before:from-background before:to-transparent after:absolute after:inset-y-0 after:right-0 after:z-10 after:w-24 after:bg-linear-to-l after:from-background after:to-transparent">
        <div className="flex w-max animate-marquee hover:paused">
          <LogoRow items={clients} />
          <LogoRow items={clients} ariaHidden />
        </div>
      </div>
    </section>
  );
}