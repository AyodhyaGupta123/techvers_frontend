import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Check,
  ClipboardCheck,
  LifeBuoy,
  MessagesSquare,
  ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";

const principles = [
  {
    icon: ClipboardCheck,
    title: "A clear plan before build",
    description: "Agree on priorities, scope and milestones before development gets underway.",
  },
  {
    icon: MessagesSquare,
    title: "Progress you can see",
    description: "Review working pieces as they take shape and share feedback along the way.",
  },
  {
    icon: ShieldCheck,
    title: "Quality built into delivery",
    description: "Check important user flows and integrations as part of the release process.",
  },
  {
    icon: LifeBuoy,
    title: "A thoughtful handover",
    description: "Get the context and next steps your team needs after launch.",
  },
];

const deliverySteps = [
  { number: "01", title: "Align on the outcome", detail: "Goals, users and constraints" },
  { number: "02", title: "Shape the solution", detail: "Scope, flow and priorities" },
  { number: "03", title: "Build and review", detail: "Visible progress and feedback" },
  { number: "04", title: "Prepare the release", detail: "Checks, handover and support" },
];

export default function WhyChoose() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="brand-surface-alt brand-divider relative isolate overflow-hidden border-y py-16 sm:py-20 lg:py-24">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.12]" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-40 top-16 h-96 w-96 rounded-full bg-cyan/[0.07] blur-[120px]" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-5 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12 lg:px-10">
        <div>
          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-cyan"
          >
            <span className="h-px w-7 bg-cyan" /> What working together looks like
          </motion.p>
          <motion.h2
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.04 }}
            className="mt-5 max-w-xl font-display text-[clamp(2rem,4.2vw,3.7rem)] font-bold leading-[1.04] tracking-[-0.045em]"
          >
            A steady partner from
            <br />
            <span className="text-gradient-cyan">first brief to launch.</span>
          </motion.h2>
          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="mt-4 max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base"
          >
            Good delivery is easier to trust when you know what is happening, what comes next and where your feedback fits.
          </motion.p>

          <div className="mt-7 grid gap-2.5 sm:grid-cols-2 sm:gap-3">
            {principles.map(({ icon: Icon, title, description }, index) => (
              <motion.article
                key={title}
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: reduceMotion ? 0.15 : 0.35, delay: reduceMotion ? 0 : index * 0.05 }}
                className="rounded-xl border border-white/[0.08] bg-white/[0.025] p-3.5 sm:rounded-2xl sm:p-4"
              >
                <span className="grid h-9 w-9 place-items-center rounded-xl border border-cyan/15 bg-cyan/[0.06] text-cyan">
                  <Icon size={17} strokeWidth={1.7} />
                </span>
                <h3 className="mt-3 font-display text-sm font-semibold text-foreground">{title}</h3>
                <p className="mt-1.5 text-[11px] leading-relaxed text-muted-foreground sm:text-xs">{description}</p>
              </motion.article>
            ))}
          </div>
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: reduceMotion ? 0.15 : 0.5 }}
          className="glossy-panel relative overflow-hidden rounded-2xl p-4 sm:rounded-3xl sm:p-6 lg:p-7"
        >
          <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-cyan/50 to-transparent" />
          <div className="flex flex-col gap-3 border-b border-white/[0.08] pb-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-cyan">A shared delivery rhythm</p>
              <h3 className="mt-1 font-display text-lg font-semibold sm:text-xl">Know what happens next.</h3>
            </div>
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-white/[0.09] bg-white/[0.025] px-2.5 py-1.5 font-mono text-[8px] uppercase tracking-[0.08em] text-muted-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" /> Clear checkpoints
            </span>
          </div>

          <div className="relative mt-4 grid gap-2 sm:grid-cols-2 sm:gap-3">
            {deliverySteps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={reduceMotion ? false : { opacity: 0, x: index % 2 ? 10 : -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-20px" }}
                transition={{ duration: reduceMotion ? 0.15 : 0.35, delay: reduceMotion ? 0 : index * 0.06 }}
                className="flex min-h-[4.5rem] items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] px-3 py-2.5 sm:min-h-20 sm:gap-3.5 sm:px-4"
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-cyan/15 bg-cyan/[0.06] font-mono text-[9px] text-cyan">{step.number}</span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-semibold text-foreground sm:text-sm">{step.title}</span>
                  <span className="mt-1 block text-[10px] leading-snug text-muted-foreground sm:text-[11px]">{step.detail}</span>
                </span>
                <Check size={14} className="shrink-0 text-cyan/70" />
              </motion.div>
            ))}
          </div>

          <Link to="/process" className="mt-4 inline-flex min-h-10 items-center gap-2 text-xs font-semibold text-muted-foreground transition-colors hover:text-cyan">
            See how we work <ArrowRight size={14} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
