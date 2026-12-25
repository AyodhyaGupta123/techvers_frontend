import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";

export default function ServiceIllustration({ service, color, kind, index = 0 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.3 });
  const reduceMotion = useReducedMotion();
  const animate = isInView && !reduceMotion;
  const Icon = service.icon;

  return (
    <div
      ref={ref}
      role="img"
      aria-label={`${service.navLabel} ${kind === "growth" ? "campaign" : kind === "ai" ? "workflow" : "product"} illustration`}
      className="relative isolate flex min-h-40 overflow-hidden rounded-2xl border border-white/[0.08] bg-[linear-gradient(145deg,oklch(0.17_0.04_258/0.8),oklch(0.11_0.035_258/0.92))] p-3 sm:min-h-44"
    >
      <div className="pointer-events-none absolute -right-12 -top-14 h-36 w-36 rounded-full opacity-[0.16] blur-3xl" style={{ backgroundColor: color }} />
      <motion.div
        className="pointer-events-none absolute inset-5 rounded-2xl border border-dashed opacity-40"
        style={{ borderColor: color }}
        animate={animate ? { rotate: index % 2 ? -8 : 8, scale: [1, 1.035, 1] } : undefined}
        transition={{ duration: 5 + (index % 4), repeat: Infinity, ease: "easeInOut" }}
      />

      {kind === "product" && (
        <div className="relative z-10 m-auto w-[88%] rounded-xl border border-white/10 bg-[oklch(0.12_0.035_258/0.94)] p-3 shadow-[0_16px_40px_-24px_rgba(0,0,0,0.9)]">
          <div className="flex items-center justify-between border-b border-white/[0.07] pb-2">
            <div className="flex items-center gap-1" aria-hidden="true"><span className="h-1.5 w-1.5 rounded-full bg-white/25" /><span className="h-1.5 w-1.5 rounded-full bg-white/25" /><span className="h-1.5 w-1.5 rounded-full bg-white/25" /></div>
            <span className="font-mono text-[7px] uppercase tracking-[0.12em] text-muted-foreground">{service.tags[0]}</span>
            <span className="h-4 w-4 rounded-full border border-white/10" />
          </div>
          <div className="flex items-end justify-between gap-2 pt-3">
            <div className="min-w-0 flex-1 space-y-1.5">
              <span className="block h-1.5 w-1/2 rounded-full bg-white/20" />
              <span className="block h-1 w-4/5 rounded-full bg-white/10" />
              <span className="block h-1 w-3/5 rounded-full bg-white/10" />
            </div>
            <div className="flex h-12 items-end gap-1">
              {[35, 58, 43, 76, 54, 90].map((height, barIndex) => (
                <motion.span
                  key={barIndex}
                  className="block w-2 rounded-t-sm"
                  style={{ backgroundColor: color }}
                  animate={animate ? { height: [`${height}%`, `${Math.max(18, height - 22)}%`, `${height}%`], opacity: [0.45, 0.9, 0.45] } : { height: `${height}%`, opacity: 0.55 }}
                  transition={{ duration: 2.5 + barIndex * 0.18, repeat: Infinity, ease: "easeInOut", delay: barIndex * 0.08 }}
                />
              ))}
            </div>
          </div>
          <motion.span
            className="absolute -right-2 -top-2 grid h-8 w-8 place-items-center rounded-xl border border-white/10 bg-[oklch(0.16_0.04_258)]"
            style={{ color }}
            animate={animate ? { y: [0, -4, 0], rotate: [0, 4, 0] } : undefined}
            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
          ><Icon size={16} /></motion.span>
        </div>
      )}

      {kind === "ai" && (
        <div className="relative z-10 m-auto flex w-[88%] flex-col gap-2">
          <motion.div
            className="flex max-w-[88%] items-center gap-2 self-start rounded-xl rounded-bl-sm border border-white/[0.08] bg-white/[0.045] px-3 py-2"
            animate={animate ? { x: [0, 3, 0] } : undefined}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <span className="grid h-6 w-6 shrink-0 place-items-center rounded-lg" style={{ backgroundColor: `color-mix(in oklch, ${color} 14%, transparent)`, color }}><Icon size={13} /></span>
            <span className="space-y-1"><span className="block h-1 w-20 rounded-full bg-white/25" /><span className="block h-1 w-14 rounded-full bg-white/10" /></span>
          </motion.div>
          <motion.div
            className="flex max-w-[88%] items-center gap-2 self-end rounded-xl rounded-br-sm border px-3 py-2"
            style={{ borderColor: `color-mix(in oklch, ${color} 30%, transparent)`, backgroundColor: `color-mix(in oklch, ${color} 6%, transparent)` }}
            animate={animate ? { x: [0, -3, 0] } : undefined}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.25 }}
          >
            <span className="space-y-1"><span className="block h-1 w-24 rounded-full" style={{ backgroundColor: `color-mix(in oklch, ${color} 48%, transparent)` }} /><span className="block h-1 w-16 rounded-full bg-white/10" /></span>
            <motion.span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: color }} animate={animate ? { opacity: [0.35, 1, 0.35], scale: [0.8, 1.15, 0.8] } : undefined} transition={{ duration: 1.8, repeat: Infinity }} />
          </motion.div>
          <div className="ml-auto flex items-center gap-1.5 pr-1 font-mono text-[7px] uppercase tracking-[0.1em] text-muted-foreground"><Check size={10} style={{ color }} /> Human handoff ready</div>
        </div>
      )}

      {kind === "growth" && (
        <div className="relative z-10 m-auto w-[88%] rounded-xl border border-white/10 bg-[oklch(0.12_0.035_258/0.94)] p-3 shadow-[0_16px_40px_-24px_rgba(0,0,0,0.9)]">
          <div className="flex items-center gap-2">
            <span className="grid h-6 w-6 place-items-center rounded-full border border-white/10" style={{ color }}><Icon size={12} /></span>
            <span className="min-w-0 flex-1"><span className="block h-1.5 w-16 rounded-full bg-white/25" /><span className="mt-1 block h-1 w-10 rounded-full bg-white/10" /></span>
            <ArrowUpRight size={12} className="text-muted-foreground" />
          </div>
          <motion.div
            className="mt-2.5 flex h-11 items-center justify-center overflow-hidden rounded-lg border border-white/[0.06]"
            style={{ background: `linear-gradient(125deg, color-mix(in oklch, ${color} 14%, transparent), oklch(0.18 0.04 258 / 0.8) 60%, color-mix(in oklch, ${color} 8%, transparent))` }}
            animate={animate ? { opacity: [0.72, 1, 0.72] } : undefined}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          >
            <motion.span className="font-display text-[10px] font-semibold tracking-wide text-foreground/75" animate={animate ? { y: [0, -2, 0], opacity: [0.65, 1, 0.65] } : undefined} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}>{service.tags[0] || "Creative preview"}</motion.span>
          </motion.div>
          <div className="mt-2.5 flex items-center justify-between">
            <span className="font-mono text-[7px] uppercase tracking-[0.1em] text-muted-foreground">Audience response</span>
            <span className="font-mono text-[8px]" style={{ color }}>Live preview</span>
          </div>
          <div className="mt-1.5 flex h-1 gap-1 overflow-hidden rounded-full bg-white/[0.07]">
            <motion.span className="h-full rounded-full" style={{ backgroundColor: color }} animate={animate ? { width: ["38%", "72%", "55%", "38%"] } : { width: "52%" }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} />
          </div>
        </div>
      )}
    </div>
  );
}
