import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  Database,
  Megaphone,
  Sparkles,
  Terminal,
} from "lucide-react";
import { Link } from "react-router-dom";

const capabilities = ["Custom software", "Mobile apps", "AI & automation", "Social Media marketing"];

const disciplines = [
  { code: "01", label: "Product engineering", icon: Code2 },
  { code: "02", label: "Cloud & data", icon: Database },
  { code: "03", label: "AI solutions", icon: Sparkles },
  { code: "04", label: "Social Media marketing", icon: Megaphone },
  { code: "05", label: "Reliable delivery", icon: Check },
];

function ProductPreview({ reduceMotion }) {
  const [currentTime, setCurrentTime] = useState(() => new Date());

  useEffect(() => {
    const timerId = window.setInterval(() => setCurrentTime(new Date()), 1000);
    return () => window.clearInterval(timerId);
  }, []);

  const hour = currentTime.getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
  const liveTime = currentTime.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  return (
    <div role="img" aria-label="Illustration of a software product dashboard and development workspace" className="relative mx-auto aspect-[1.08/1] w-full max-w-[560px]">
      <div className="absolute inset-[8%] rounded-full bg-cyan/[0.12] blur-[80px]" />
      <div className="bg-grid absolute inset-[2%] opacity-25 [mask-image:radial-gradient(ellipse,black_20%,transparent_72%)]" />

      <motion.div
        className="absolute inset-x-[3%] top-[10%] bottom-[9%] overflow-hidden rounded-[1.4rem] border border-white/[0.13] bg-[linear-gradient(145deg,oklch(0.19_0.045_258/0.98),oklch(0.125_0.04_258/0.98))] shadow-[0_40px_100px_-42px_rgba(0,0,0,0.95)] sm:rounded-[1.8rem]"
        animate={reduceMotion ? undefined : { y: [0, -6, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="flex h-11 items-center justify-between border-b border-white/[0.07] px-3 sm:h-12 sm:px-5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-red-400/70" />
            <span className="h-2 w-2 rounded-full bg-amber-300/70" />
            <span className="h-2 w-2 rounded-full bg-emerald-400/70" />
          </div>
          <div className="flex items-center gap-2 font-mono text-[8px] tracking-wide text-muted-foreground sm:text-[9px]">
            <span className="text-foreground/80">techvers</span>
            <span className="text-white/20">/</span>
            product workspace
          </div>
          <span className="h-6 w-6 rounded-full border border-white/10 bg-cyan/10 sm:h-7 sm:w-7" />
        </div>

        <div className="flex h-[calc(100%-2.75rem)]">
          <aside className="hidden w-[17%] shrink-0 flex-col gap-3 border-r border-white/[0.06] px-3 pt-5 sm:flex">
            <span className="mb-2 h-7 w-7 rounded-lg bg-cyan/15" />
            {["w-4/5", "w-3/5", "w-4/5", "w-1/2", "w-3/4"].map((width, index) => (
              <span
                key={index}
                className={`h-1.5 rounded-full ${width} ${index === 0 ? "bg-cyan/60" : "bg-white/10"}`}
              />
            ))}
          </aside>

          <div className="min-w-0 flex-1 p-3 sm:p-5 md:p-6">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="font-mono text-[7px] uppercase tracking-[0.16em] text-cyan sm:text-[9px]">Illustrative dashboard</p>
                <h2 className="mt-1 font-display text-sm font-semibold tracking-tight text-foreground sm:text-lg">{greeting}, team</h2>
                <p aria-live="off" className="mt-1 font-mono text-[7px] tracking-[0.08em] text-muted-foreground sm:text-[8px]">{liveTime} local time</p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300/15 bg-emerald-300/[0.07] px-2 py-1 font-mono text-[7px] text-emerald-200/90 sm:text-[8px]">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan" /> UI preview
              </span>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2 sm:mt-6 sm:gap-3">
              {[
                ["Active users", "24.8k", "+12.8%"],
                ["Conversions", "8.42%", "+4.6%"],
                ["Response time", "124ms", "-18ms"],
              ].map(([label, value, change]) => (
                <div key={label} className="rounded-lg border border-white/[0.07] bg-white/[0.025] p-2 sm:rounded-xl sm:p-3">
                  <p className="truncate font-mono text-[6px] text-muted-foreground sm:text-[8px]">{label}</p>
                  <p className="mt-1 font-display text-[11px] font-semibold text-foreground sm:text-base">{value}</p>
                  <p className="mt-0.5 font-mono text-[6px] text-cyan sm:text-[8px]">{change}</p>
                </div>
              ))}
            </div>

            <div className="mt-3 rounded-xl border border-white/[0.07] bg-white/[0.02] p-2.5 sm:mt-4 sm:p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-mono text-[7px] uppercase tracking-[0.13em] text-muted-foreground sm:text-[8px]">Platform activity</p>
                  <p className="mt-1 font-display text-[10px] font-semibold text-foreground sm:text-sm">Growth over time</p>
                </div>
                <span className="rounded-md border border-white/[0.08] px-1.5 py-1 font-mono text-[6px] text-muted-foreground sm:text-[8px]">Last 30 days</span>
              </div>
              <div className="mt-3 flex h-14 items-end gap-[4%] border-b border-white/[0.08] px-1 sm:h-20 sm:mt-4">
                {[28, 42, 35, 56, 48, 66, 54, 74, 62, 88, 70, 96].map((height, index) => (
                  <motion.span
                    key={index}
                    className={`min-w-1 flex-1 rounded-t-[3px] ${index > 8 ? "bg-cyan/70" : "bg-cyan/25"}`}
                    initial={reduceMotion ? false : { height: 0 }}
                    animate={{ height: `${height}%` }}
                    transition={{ duration: 0.65, delay: 0.35 + index * 0.035, ease: "easeOut" }}
                  />
                ))}
              </div>
              <div className="mt-1.5 flex justify-between font-mono text-[6px] text-muted-foreground/70 sm:text-[7px]">
                <span>WEEK 01</span><span>WEEK 02</span><span>WEEK 03</span><span>WEEK 04</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div
        className="absolute -left-[1%] bottom-[3%] z-10 w-[53%] rounded-xl border border-white/[0.12] bg-[oklch(0.12_0.035_258/0.96)] p-3 shadow-[0_20px_55px_-25px_rgba(0,0,0,0.95)] backdrop-blur-xl sm:rounded-2xl sm:p-4"
        animate={reduceMotion ? undefined : { y: [0, 5, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="flex items-center gap-2 border-b border-white/[0.08] pb-2">
          <Terminal size={12} className="text-cyan" />
          <span className="font-mono text-[7px] uppercase tracking-[0.13em] text-muted-foreground sm:text-[8px]">Build pipeline</span>
          <span className="ml-auto h-1.5 w-1.5 rounded-full bg-emerald-300 shadow-[0_0_10px_rgba(110,231,183,0.7)]" />
        </div>
        <div className="space-y-1.5 pt-2 font-mono text-[7px] sm:text-[9px]">
          <p><span className="text-cyan">$</span> npm run build</p>
          <p className="text-muted-foreground">Compiling application...</p>
          <p className="flex items-center gap-1.5 text-emerald-200"><Check size={10} /> Build completed successfully</p>
        </div>
      </motion.div>

      <motion.div
        className="absolute -right-[1%] top-[18%] z-10 flex items-center gap-2 rounded-xl border border-white/[0.12] bg-[oklch(0.16_0.04_258/0.96)] px-3 py-2.5 shadow-[0_18px_50px_-24px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:gap-3 sm:rounded-2xl sm:px-4 sm:py-3"
        animate={reduceMotion ? undefined : { y: [0, -5, 0] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
      >
        <span className="grid h-7 w-7 place-items-center rounded-lg border border-cyan/20 bg-cyan/10 text-cyan sm:h-9 sm:w-9 sm:rounded-xl"><ArrowUpRight size={16} /></span>
        <span>
          <span className="block font-display text-[9px] font-semibold text-foreground sm:text-[11px]">Ready to scale</span>
          <span className="mt-0.5 block font-mono text-[6px] uppercase tracking-[0.1em] text-muted-foreground sm:text-[8px]">Built with purpose</span>
        </span>
      </motion.div>
    </div>
  );
}

export default function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="brand-surface glossy-divider relative isolate overflow-hidden border-b">
      <div className="bg-grid absolute inset-0 opacity-35" aria-hidden="true" />
      <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-background/70 to-transparent" aria-hidden="true" />
      <motion.div
        className="sphere"
        style={{ width: 500, height: 500, left: "-18%", top: "8%" }}
        animate={reduceMotion ? undefined : { x: [0, 20, 0], y: [0, -14, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 pb-8 pt-9 sm:px-8 sm:pb-10 sm:pt-12 lg:px-10 lg:pt-10">
        <div className="grid min-h-[calc(100svh-5rem)] items-center gap-5 sm:gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-6">
        <div className="text-center lg:text-left">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="mx-auto inline-flex items-center gap-2.5 rounded-full border border-cyan/20 bg-cyan/[0.06] px-4 py-2 backdrop-blur lg:mx-0"
          >
            <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-cyan" />
            <span className="font-mono text-[9px] uppercase tracking-[0.17em] text-cyan sm:text-[10px]">
              Software engineering · AI · Digital products
            </span>
          </motion.div>

          <motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 font-display text-[clamp(2.75rem,6.2vw,5.5rem)] font-bold leading-[0.98] tracking-[-0.06em]"
          >
            Software that
            <br />
            <span className="text-gradient-cyan">moves you forward.</span>
          </motion.h1>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.34, duration: 0.55 }}
            className="mx-auto mt-5 max-w-[34rem] text-sm leading-relaxed text-muted-foreground sm:text-base lg:mx-0 lg:text-lg"
          >
            We design, build and ship web platforms, mobile apps and AI tools that solve real business problems.
          </motion.p>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.44, duration: 0.5 }}
            className="mt-6 flex flex-wrap justify-center gap-2 lg:justify-start"
            aria-label="Our capabilities"
          >
            {capabilities.map((capability) => (
              <span key={capability} className="rounded-full border border-white/10 bg-white/[0.025] px-3 py-1.5 text-[10px] text-muted-foreground sm:text-[11px]">
                {capability}
              </span>
            ))}
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.54, duration: 0.5 }}
            className="mt-7 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start"
          >
            <Link
              to="/contact#contact"
              className="group btn-cyan inline-flex min-h-12 items-center justify-center gap-3 rounded-xl px-6 py-3 text-sm font-bold transition-transform hover:-translate-y-0.5"
            >
              Discuss your project
              <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/work"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-cyan/35 hover:bg-white/[0.06]"
            >
              Explore our work <ArrowUpRight size={15} />
            </Link>
          </motion.div>

        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: 0.96, x: 12 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto w-full max-w-[580px] lg:ml-auto"
        >
          <ProductPreview reduceMotion={reduceMotion} />
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.5 }}
          className="grid grid-cols-2 gap-2.5 border-t border-white/[0.08] pt-4 text-left sm:grid-cols-3 sm:gap-3 sm:pt-5 lg:col-span-2 lg:grid-cols-5"
          aria-label="Our capabilities"
        >
          {disciplines.map(({ code, label, icon: Icon }) => (
            <div key={label} className="flex min-h-12 min-w-0 items-center gap-2.5 rounded-xl border border-white/[0.07] bg-white/[0.02] px-2.5 py-2 sm:gap-3 sm:px-3">
              <span className="shrink-0 font-mono text-[8px] text-cyan/75">{code}</span>
              <Icon className="h-4 w-4 shrink-0 text-cyan" strokeWidth={1.7} />
              <span className="min-w-0 text-[10px] leading-snug text-muted-foreground sm:text-[11px]">{label}</span>
            </div>
          ))}
        </motion.div>
      </div>
      </div>
    </section>
  );
}
