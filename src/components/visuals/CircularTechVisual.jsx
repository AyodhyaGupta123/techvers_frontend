import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import {
  Cloud,
  Code2,
  Database,
  Layers3,
  Palette,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from "lucide-react";

const orbitNodes = [
  { label: "Web", icon: Code2, color: "oklch(0.72 0.19 48)" },
  { label: "AI", icon: Sparkles, color: "oklch(0.75 0.18 305)" },
  { label: "Cloud", icon: Cloud, color: "oklch(0.72 0.18 250)" },
  { label: "Mobile", icon: Smartphone, color: "oklch(0.78 0.17 155)" },
  { label: "Security", icon: ShieldCheck, color: "oklch(0.76 0.16 190)" },
  { label: "Data", icon: Database, color: "oklch(0.78 0.16 220)" },
  { label: "Design", icon: Palette, color: "oklch(0.76 0.18 55)" },
  { label: "Systems", icon: Layers3, color: "oklch(0.72 0.18 210)" },
  { label: "Marketing", icon: Layers3, color: "oklch(0.72 0.18 210)" },
];

export default function CircularTechVisual({ className = "" }) {
  const orbitRef = useRef(null);
  const isInView = useInView(orbitRef, { once: false, amount: 0.15 });
  const prefersReducedMotion = useReducedMotion();
  const shouldAnimate = isInView && !prefersReducedMotion;
  const duration = 48;

  return (
    <div
      ref={orbitRef}
      aria-hidden="true"
      className={`relative mx-auto aspect-square w-full max-w-[440px] ${className}`}
    >
      <div className="absolute inset-[12%] rounded-full bg-cyan/[0.06] blur-3xl" />
      <div className="absolute inset-[13%] rounded-full border border-white/[0.08]" />
      <motion.div
        className="absolute inset-[13%] rounded-full border border-dashed border-cyan/20"
        animate={shouldAnimate ? { rotate: 360 } : undefined}
        transition={{ duration: duration * 1.4, repeat: Infinity, ease: "linear" }}
      >
        <span className="absolute left-[13%] top-[15%] h-1.5 w-1.5 rounded-full bg-cyan shadow-[0_0_14px_var(--cyan)]" />
      </motion.div>
      <div className="absolute inset-[23%] rounded-full border border-white/[0.06]" />
      <div className="absolute inset-[31%] rounded-full border border-cyan/[0.08] bg-cyan/[0.025]" />

      <motion.div
        className="absolute inset-0"
        animate={shouldAnimate ? { rotate: 360 } : undefined}
        transition={{ duration, repeat: Infinity, ease: "linear" }}
      >
        {orbitNodes.map(({ label, icon: Icon, color }, index) => {
          const angle = (index / orbitNodes.length) * Math.PI * 2 - Math.PI / 2;
          const left = 50 + Math.cos(angle) * 37;
          const top = 50 + Math.sin(angle) * 37;

          return (
            <div
              key={label}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${left}%`, top: `${top}%` }}
            >
              <motion.div
                animate={shouldAnimate ? { rotate: -360 } : undefined}
                transition={{ duration, repeat: Infinity, ease: "linear" }}
              >
                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[oklch(0.15_0.04_255/0.94)] px-3 py-2 shadow-[0_12px_35px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:px-3.5">
                  <Icon className="h-4 w-4 shrink-0" style={{ color }} />
                  <span className="whitespace-nowrap font-mono text-[9px] text-foreground sm:text-[10px]">
                    {label}
                  </span>
                </span>
              </motion.div>
            </div>
          );
        })}
      </motion.div>

      <motion.div
        className="absolute left-1/2 top-1/2 grid h-32 w-32 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-cyan/20 bg-[radial-gradient(circle_at_35%_30%,oklch(0.24_0.06_245/0.95),oklch(0.13_0.04_255/0.98))] shadow-[0_0_75px_-32px_oklch(0.72_0.19_48/0.5)] sm:h-36 sm:w-36"
        animate={shouldAnimate ? { scale: [1, 1.035, 1] } : undefined}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="flex flex-col items-center">
          <span className="grid h-12 w-12 place-items-center rounded-2xl border border-cyan/20 bg-cyan/[0.08] text-cyan">
            <Layers3 size={23} strokeWidth={1.6} />
          </span>
          <span className="mt-2 font-display text-sm font-bold tracking-wide text-foreground">
            TechVers
          </span>
          <span className="mt-0.5 font-mono text-[8px] uppercase tracking-[0.16em] text-muted-foreground">
            Digital ecosystem
          </span>
        </div>
      </motion.div>
    </div>
  );
}
