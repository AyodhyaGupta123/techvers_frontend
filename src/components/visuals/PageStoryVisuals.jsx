import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight, Bot, Check, Code2, Database, Gauge, Globe2, Layers3, MessageSquare, Palette, ShieldCheck, Sparkles, Users } from "lucide-react";

const floatTransition = { duration: 5, repeat: Infinity, ease: "easeInOut" };

export function WorkPortfolioVisual() {
  const reduceMotion = useReducedMotion();
  const projects = [
    { name: "Cinfy.co", type: "CRM / ERP", icon: Database, accent: "text-cyan" },
    { name: "Get Your Lawyers", type: "Legal workflow", icon: Layers3, accent: "text-orange-300" },
    { name: "DigiRank360", type: "Digital growth", icon: Gauge, accent: "text-violet-300" },
  ];

  return (
    <div className="relative mx-auto aspect-[1.14/1] w-full max-w-[34rem]">
      <div aria-hidden="true" className="absolute inset-[8%] rounded-full border border-cyan/10" />
      <div aria-hidden="true" className="absolute inset-[19%] rounded-full border border-dashed border-white/10" />
      <div className="absolute inset-x-[5%] top-[8%] rounded-3xl border border-white/10 bg-[#08101e]/90 p-4 shadow-[0_30px_100px_-40px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:p-5">
        <div className="mb-4 flex items-center justify-between border-b border-white/[0.08] pb-3">
          <div className="flex items-center gap-2"><span className="grid h-8 w-8 place-items-center rounded-lg border border-cyan/20 bg-cyan/10 text-cyan"><Globe2 size={15} /></span><span><span className="block font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">TechVers</span><span className="block text-xs font-semibold">Selected work</span></span></div>
          <span className="rounded-full border border-white/10 px-2.5 py-1 font-mono text-[8px] uppercase tracking-wider text-muted-foreground">Portfolio</span>
        </div>
        <div className="space-y-2.5">
          {projects.map(({ name, type, icon: Icon, accent }, index) => (
            <motion.div
              key={name}
              animate={reduceMotion ? undefined : { x: [0, index % 2 ? -3 : 3, 0] }}
              transition={reduceMotion ? undefined : { ...floatTransition, delay: index * 0.35 }}
              className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.025] px-3 py-2.5 sm:px-4 sm:py-3"
            >
              <span className={`grid h-9 w-9 place-items-center rounded-lg border border-white/10 bg-white/[0.035] ${accent}`}><Icon size={16} /></span>
              <span className="min-w-0 flex-1"><span className="block truncate text-xs font-semibold sm:text-sm">{name}</span><span className="mt-0.5 block font-mono text-[8px] uppercase tracking-wider text-muted-foreground">{type}</span></span>
              <ArrowRight size={14} className="text-muted-foreground/60" />
            </motion.div>
          ))}
        </div>
        <div className="mt-4 flex items-center justify-between rounded-xl border border-cyan/10 bg-cyan/[0.035] px-3 py-2.5">
          <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-muted-foreground sm:text-[9px]">Different goals, clear product thinking</span>
          <Sparkles size={14} className="shrink-0 text-cyan" />
        </div>
      </div>
      <motion.div animate={reduceMotion ? undefined : { y: [0, -7, 0] }} transition={reduceMotion ? undefined : floatTransition} className="absolute bottom-[8%] right-[1%] flex items-center gap-2 rounded-xl border border-emerald-300/15 bg-[#07131a]/95 px-3 py-2.5 shadow-xl backdrop-blur-xl sm:right-0 sm:px-4">
        <span className="grid h-7 w-7 place-items-center rounded-lg bg-emerald-300/10 text-emerald-300"><Check size={14} /></span>
        <span className="font-mono text-[8px] uppercase tracking-[0.1em] text-muted-foreground">Built around real use</span>
      </motion.div>
    </div>
  );
}

const flowSteps = [
  { number: "01", title: "Understand", icon: MessageSquare, detail: "People · goals · constraints" },
  { number: "02", title: "Shape", icon: Layers3, detail: "Flows · scope · architecture" },
  { number: "03", title: "Build", icon: Code2, detail: "Reviewable product increments" },
  { number: "04", title: "Launch", icon: Bot, detail: "Checks · handover · next steps" },
];

export function DeliveryFlowVisual() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative mx-auto w-full max-w-[34rem] rounded-3xl border border-white/10 bg-[#08101e]/75 p-4 shadow-[0_30px_100px_-40px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:p-6">
      <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-4">
        <div><p className="font-mono text-[9px] uppercase tracking-[0.16em] text-cyan">Delivery map</p><p className="mt-1 font-display text-lg font-bold sm:text-xl">From first question to release</p></div>
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-cyan/15 bg-cyan/[0.05] text-cyan"><ArrowDown size={16} /></span>
      </div>
      <div className="relative mt-4 space-y-2">
        <motion.div aria-hidden="true" className="absolute bottom-8 left-[1.125rem] top-8 w-px origin-top bg-gradient-to-b from-cyan/60 via-cyan/30 to-emerald-300/50 sm:left-[1.375rem]" initial={reduceMotion ? false : { scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ duration: 1.1, delay: 0.2 }} />
        {flowSteps.map(({ number, title, icon: Icon, detail }, index) => (
          <motion.div key={number} initial={reduceMotion ? false : { opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4, delay: reduceMotion ? 0 : 0.16 + index * 0.12 }} className="relative flex items-center gap-3 rounded-xl border border-transparent px-2 py-2.5 transition-colors hover:border-white/[0.08] hover:bg-white/[0.025] sm:gap-4 sm:px-3 sm:py-3">
            <span className="relative z-10 grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-cyan/15 bg-[#0a1220] text-cyan sm:h-11 sm:w-11"><Icon size={17} /></span>
            <span className="min-w-0 flex-1"><span className="block text-sm font-semibold">{title}</span><span className="mt-1 block truncate text-[10px] text-muted-foreground sm:text-xs">{detail}</span></span>
            <span className="font-mono text-[9px] tracking-wider text-muted-foreground/70">{number}</span>
          </motion.div>
        ))}
      </div>
      <div className="mt-3 flex items-center gap-2 rounded-xl border border-emerald-300/10 bg-emerald-300/[0.035] px-3 py-2.5 text-[10px] text-muted-foreground sm:text-xs">
        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-300" /> Clear decisions, reviewable progress, confident handover
      </div>
    </div>
  );
}

export function TeamCollaborationVisual() {
  const reduceMotion = useReducedMotion();
  const disciplines = [
    { title: "Product", subtitle: "Goals & user needs", icon: Users, color: "text-cyan" },
    { title: "Engineering", subtitle: "Web, mobile & AI", icon: Code2, color: "text-blue-300" },
    { title: "Creative", subtitle: "Brand & experience", icon: Palette, color: "text-violet-300" },
    { title: "Security", subtitle: "Quality & resilience", icon: ShieldCheck, color: "text-emerald-300" },
  ];

  return (
    <div className="relative mx-auto w-full max-w-[34rem] rounded-3xl border border-white/10 bg-[#08101e]/80 p-4 shadow-[0_30px_100px_-40px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:p-6">
      <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
        <div><p className="font-mono text-[9px] uppercase tracking-[0.16em] text-cyan">Shared project space</p><p className="mt-1 font-display text-lg font-bold sm:text-xl">Different skills. One direction.</p></div>
        <motion.span animate={reduceMotion ? undefined : { rotate: [0, 8, -8, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-cyan/15 bg-cyan/[0.05] text-cyan"><Sparkles size={17} /></motion.span>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2.5 sm:gap-3">
        {disciplines.map(({ title, subtitle, icon: Icon, color }, index) => (
          <motion.div key={title} initial={reduceMotion ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: reduceMotion ? 0 : 0.12 + index * 0.1 }} className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-3 sm:p-4">
            <div className="flex items-center justify-between gap-2"><span className={`grid h-9 w-9 place-items-center rounded-xl border border-white/10 bg-white/[0.025] ${color}`}><Icon size={16} /></span><span className="font-mono text-[8px] tracking-wider text-muted-foreground">0{index + 1}</span></div>
            <p className="mt-3 text-xs font-semibold sm:text-sm">{title}</p>
            <p className="mt-1 text-[9px] leading-relaxed text-muted-foreground sm:text-[10px]">{subtitle}</p>
          </motion.div>
        ))}
      </div>
      <div className="mt-3 flex items-center gap-3 rounded-xl border border-cyan/10 bg-cyan/[0.035] px-3 py-2.5">
        <span className="relative grid h-8 w-8 shrink-0 place-items-center rounded-full border border-cyan/20 bg-cyan/[0.06] text-cyan"><span className={`absolute inset-0 rounded-full border border-cyan/20 opacity-30 ${reduceMotion ? "" : "animate-ping"}`} /><Users size={14} /></span>
        <span><span className="block text-[10px] font-semibold sm:text-xs">Working from the same brief</span><span className="mt-0.5 block text-[9px] text-muted-foreground">Clear ownership · shared reviews · useful handover</span></span>
      </div>
    </div>
  );
}

export function ServiceCatalogVisual({ groups, group, services = [], totalServices = 0 }) {
  const reduceMotion = useReducedMotion();
  const visibleGroups = group ? [group] : groups;

  return (
    <div className="relative mx-auto w-full max-w-[34rem] rounded-3xl border border-white/10 bg-[#08101e]/80 p-4 shadow-[0_30px_100px_-40px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:p-6">
      <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
        <div><p className="font-mono text-[9px] uppercase tracking-[0.16em] text-cyan">TechVers capabilities</p><p className="mt-1 font-display text-lg font-bold sm:text-xl">{group ? group.title : "Services for the full journey"}</p></div>
        <span className="rounded-xl border border-white/10 bg-white/[0.025] px-3 py-2 text-center"><span className="block font-display text-lg font-bold text-cyan">{String(group ? services.length : totalServices).padStart(2, "0")}</span><span className="block font-mono text-[7px] uppercase tracking-wider text-muted-foreground">Services</span></span>
      </div>

      {group ? (
        <div className="mt-4 grid grid-cols-2 gap-2">
          {services.slice(0, 4).map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div key={service.slug} initial={reduceMotion ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, delay: reduceMotion ? 0 : index * 0.08 }} className="min-w-0 rounded-xl border border-white/[0.08] bg-white/[0.025] p-3">
                <span className="grid h-8 w-8 place-items-center rounded-lg border border-white/10 bg-white/[0.025]" style={{ color: service.color }}><Icon size={15} /></span>
                <span className="mt-2 block truncate text-[10px] font-semibold sm:text-xs">{service.navLabel}</span>
                <span className="mt-1 block font-mono text-[7px] uppercase tracking-wider text-muted-foreground">{service.tags[0]}</span>
              </motion.div>
            );
          })}
        </div>
      ) : (
        <div className="mt-4 space-y-2">
          {visibleGroups.map(({ id, number, title, description, icon: Icon, color }, index) => (
            <motion.div key={id} initial={reduceMotion ? false : { opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4, delay: reduceMotion ? 0 : index * 0.1 }} className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.025] p-3 sm:p-3.5">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[0.025]" style={{ color }}><Icon size={18} /></span>
              <span className="min-w-0 flex-1"><span className="block text-xs font-semibold sm:text-sm">{title}</span><span className="mt-1 block truncate text-[9px] text-muted-foreground sm:text-[10px]">{description}</span></span>
              <span className="font-mono text-[8px] tracking-wider" style={{ color }}>{number}</span>
            </motion.div>
          ))}
        </div>
      )}

      <div className="mt-3 flex items-center justify-between gap-3 rounded-xl border border-cyan/10 bg-cyan/[0.035] px-3 py-2.5">
        <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-muted-foreground sm:text-[9px]">Practical examples · Clear scope · Useful outcomes</span>
        <motion.span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-cyan" animate={reduceMotion ? undefined : { opacity: [0.45, 1, 0.45], scale: [0.85, 1.15, 0.85] }} transition={{ duration: 2.5, repeat: Infinity }} />
      </div>
    </div>
  );
}
