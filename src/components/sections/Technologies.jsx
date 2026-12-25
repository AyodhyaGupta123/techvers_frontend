import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import {
  Cloud,
  CloudCog,
  Code2,
  Database,
  Layers3,
  Smartphone,
  Sparkles,
} from "lucide-react";
import {
  SiReact,
  SiNodedotjs,
  SiWordpress,
  SiWoocommerce,
  SiExpress,
  SiJavascript,
  SiPython,
  SiOpenai,
  SiFigma,
  SiNextdotjs,
  SiTailwindcss,
  SiTypescript,
  SiMongodb,
  SiPostgresql,
  SiDocker,
  SiFirebase,
  SiShopify,
  SiPhp,
  SiLaravel,
  SiFlutter,
  SiDigitalocean,
  SiVercel,
  SiNetlify,
} from "react-icons/si";

const technologyGroups = [
  {
    label: "Web & interface",
    icon: Code2,
    description: "Experiences designed for people and built for the browser.",
    technologies: [
      { name: "React", icon: SiReact, color: "#61DAFB" },
      { name: "Next.js", icon: SiNextdotjs, color: "#F4F4F4" },
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
      { name: "Figma", icon: SiFigma, color: "#F24E1E" },
    ],
  },
  {
    label: "Backend & data",
    icon: Database,
    description: "APIs, application logic and dependable data foundations.",
    technologies: [
      { name: "Node.js", icon: SiNodedotjs, color: "#68A063" },
      { name: "Express", icon: SiExpress, color: "#F4F4F4" },
      { name: "Python", icon: SiPython, color: "#3776AB" },
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
      { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
      { name: "PHP", icon: SiPhp, color: "#777BB4" },
      { name: "Laravel", icon: SiLaravel, color: "#FF2D20" },
    ],
  },
  {
    label: "AI & cloud",
    icon: Sparkles,
    description: "Intelligent workflows, managed services and delivery tools.",
    technologies: [
      { name: "LLM / OpenAI", icon: SiOpenai, color: "#10A37F" },
      { name: "Firebase", icon: SiFirebase, color: "#FFCA28" },
    ],
  },
  {
    label: "Deployment & hosting",
    icon: Cloud,
    description: "Cloud infrastructure and platforms for shipping reliable releases.",
    technologies: [
      { name: "DigitalOcean", icon: SiDigitalocean, color: "#0080FF" },
      { name: "AWS EC2", icon: CloudCog, color: "#FF9900" },
      { name: "Vercel", icon: SiVercel, color: "#F4F4F4" },
      { name: "Netlify", icon: SiNetlify, color: "#00C7B7" },
      { name: "Docker", icon: SiDocker, color: "#2496ED" },
    ],
  },
  {
    label: "Commerce & mobile",
    icon: Smartphone,
    description: "Shopping platforms and cross-platform mobile applications.",
    technologies: [
      { name: "WordPress", icon: SiWordpress, color: "#21759B" },
      { name: "WooCommerce", icon: SiWoocommerce, color: "#96588A" },
      { name: "Shopify", icon: SiShopify, color: "#95BF47" },
      { name: "Flutter", icon: SiFlutter, color: "#54C5F8" },
    ],
  },
];

const orbitTechnologyNames = new Set([
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Python",
  "LLM / OpenAI",
  "Firebase",
  "Docker",
]);
const orbitTechnologies = technologyGroups
  .flatMap((group) => group.technologies)
  .filter((technology) => orbitTechnologyNames.has(technology.name));

function TechnologyCard({ technology, index, groupIndex, prefersReducedMotion }) {
  const Icon = technology.icon;

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 10, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: prefersReducedMotion ? 0.15 : 0.35,
        delay: prefersReducedMotion ? 0 : groupIndex * 0.06 + index * 0.035,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={
        prefersReducedMotion
          ? undefined
          : {
              y: -2,
              borderColor: `${technology.color}55`,
              boxShadow: `0 10px 28px -22px ${technology.color}88`,
            }
      }
      style={{ "--technology-color": technology.color }}
      className="group relative isolate flex min-h-12 items-center gap-2 overflow-hidden rounded-xl border border-white/[0.07] bg-white/[0.018] px-2 py-1.5 transition-colors duration-300 hover:bg-white/[0.035]"
    >
      <span
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.035] via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      <span className="relative grid h-7 w-7 shrink-0 place-items-center rounded-lg border border-white/[0.07] bg-black/20 transition-colors duration-300 group-hover:border-white/[0.12]">
        <Icon
          aria-hidden="true"
          className="h-3.5 w-3.5 opacity-90 transition-transform duration-300 group-hover:scale-110"
          style={{ color: technology.color }}
        />
      </span>
      <span className="relative min-w-0 flex-1 whitespace-nowrap text-[10px] font-medium leading-tight text-muted-foreground transition-colors duration-200 group-hover:text-foreground sm:text-[11px]">
        {technology.name}
      </span>
    </motion.article>
  );
}

function TechnologyOrbit({ prefersReducedMotion }) {
  const orbitRef = useRef(null);
  const isInView = useInView(orbitRef, { once: false, amount: 0.15 });
  const shouldAnimate = !prefersReducedMotion && isInView;
  const duration = 48;

  return (
    <div
      ref={orbitRef}
      role="img"
      aria-label="Technology ecosystem orbit showing React, Next.js, TypeScript, Node.js, Python, OpenAI, Firebase and Docker"
      className="relative mx-auto aspect-square w-full max-w-[440px]"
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
        {orbitTechnologies.map((technology, index) => {
          const angle = (index / orbitTechnologies.length) * Math.PI * 2 - Math.PI / 2;
          const left = 50 + Math.cos(angle) * 37;
          const top = 50 + Math.sin(angle) * 37;
          const Icon = technology.icon;

          return (
            <div
              key={technology.name}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${left}%`, top: `${top}%` }}
            >
              <motion.div
                animate={shouldAnimate ? { rotate: -360 } : undefined}
                transition={{ duration, repeat: Infinity, ease: "linear" }}
              >
                <div className="flex items-center gap-2 rounded-full border border-white/10 bg-[oklch(0.15_0.04_255/0.94)] px-3 py-2 shadow-[0_12px_35px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:px-3.5">
                  <Icon
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0"
                    style={{ color: technology.color }}
                  />
                  <span className="whitespace-nowrap font-mono text-[9px] text-foreground sm:text-[10px]">
                    {technology.name === "LLM / OpenAI" ? "OpenAI" : technology.name}
                  </span>
                </div>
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

function TechnologyGroupCard({ group, index, prefersReducedMotion }) {
  const Icon = group.icon;
  const categoryColor = group.technologies[0].color;
  const spanClass =
    index < 2
      ? "lg:col-span-3 xl:col-span-6"
      : index === 4
        ? "sm:col-span-2 lg:col-span-2 xl:col-span-4"
        : "lg:col-span-2 xl:col-span-4";
  const toolsGridClass = index < 2 ? "grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" : "grid-cols-2";

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: prefersReducedMotion ? 0.15 : 0.5,
        delay: prefersReducedMotion ? 0 : index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={prefersReducedMotion ? undefined : { y: -3 }}
      style={{ "--category-color": categoryColor }}
      className={`group relative isolate overflow-hidden rounded-2xl border border-white/[0.08] bg-[linear-gradient(145deg,oklch(0.17_0.04_255/0.82),oklch(0.13_0.035_255/0.92))] p-4 shadow-[0_20px_70px_-45px_rgba(0,0,0,0.9)] transition-colors duration-300 hover:border-white/[0.16] sm:rounded-3xl sm:p-6 ${spanClass}`}
    >
      <span
        className="pointer-events-none absolute -right-16 -top-20 h-52 w-52 rounded-full opacity-[0.07] blur-[70px] transition-opacity duration-500 group-hover:opacity-[0.16]"
        style={{ backgroundColor: categoryColor }}
      />
      <span className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[var(--category-color)]/40 to-transparent opacity-50" />

      <div className="relative flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <span
            className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/[0.08] bg-black/20"
            style={{ color: categoryColor }}
          >
            <Icon size={20} strokeWidth={1.7} />
          </span>
          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.15em] text-cyan/70">
              0{index + 1} <span className="px-1 text-white/20">/</span> Discipline
            </p>
            <h3 className="mt-1 font-display text-base font-semibold text-foreground sm:text-lg">
              {group.label}
            </h3>
          </div>
        </div>
        <span className="shrink-0 rounded-full border border-white/[0.08] bg-white/[0.025] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.08em] text-muted-foreground">
          {String(group.technologies.length).padStart(2, "0")} tools
        </span>
      </div>

      <p className="relative mt-3 max-w-md text-xs leading-relaxed text-muted-foreground sm:text-sm">
        {group.description}
      </p>

      <div className={`relative mt-4 grid gap-2 ${toolsGridClass}`}>
        {group.technologies.map((technology, technologyIndex) => (
          <TechnologyCard
            key={technology.name}
            technology={technology}
            index={technologyIndex}
            groupIndex={index}
            prefersReducedMotion={prefersReducedMotion}
          />
        ))}
      </div>
    </motion.article>
  );
}

export default function Technologies() {
  const prefersReducedMotion = useReducedMotion();
  const technologyCount = technologyGroups.reduce(
    (count, group) => count + group.technologies.length,
    0,
  );

  return (
    <section id="technologies" className="brand-surface-alt brand-divider relative isolate overflow-hidden border-y py-16 sm:py-20 lg:py-24">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.14]" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-gradient-to-b from-cyan/[0.035] to-transparent" />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-1/4 h-96 w-96 rounded-full bg-cyan/[0.06] blur-[120px]"
        animate={prefersReducedMotion ? undefined : { x: [0, -30, 0], y: [0, 24, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:gap-10">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: prefersReducedMotion ? 0.15 : 0.55 }}
            className="max-w-xl"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan/15 bg-cyan/[0.045] px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.17em] text-cyan sm:text-[10px]">
              <span className={`h-1.5 w-1.5 rounded-full bg-cyan ${prefersReducedMotion ? "" : "pulse-dot"}`} />
              Our technology ecosystem
            </div>
            <h2 className="mt-5 font-display text-3xl font-bold leading-[1.05] tracking-tight sm:text-4xl lg:text-5xl">
              A smarter stack for{" "}
              <span className="text-gradient-cyan">what&apos;s next.</span>
            </h2>
            <p className="mt-5 max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">
              Carefully chosen tools to turn ambitious ideas into useful,
              dependable digital products.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-5">
              <div className="flex items-baseline gap-2">
                <span className="font-display text-2xl font-bold text-foreground">
                  {String(technologyCount).padStart(2, "0")}
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.13em] text-muted-foreground">
                  technologies
                </span>
              </div>
              <span className="h-5 w-px bg-white/10" />
              <div className="flex items-baseline gap-2">
                <span className="font-display text-2xl font-bold text-foreground">
                  {String(technologyGroups.length).padStart(2, "0")}
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.13em] text-muted-foreground">
                  disciplines
                </span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-30px" }}
            transition={{ duration: prefersReducedMotion ? 0.15 : 0.65, delay: 0.08 }}
          >
            <TechnologyOrbit prefersReducedMotion={prefersReducedMotion} />
          </motion.div>
        </div>

        <div className="mt-9 grid grid-cols-1 items-start gap-3 sm:grid-cols-2 sm:gap-4 lg:mt-12 lg:grid-cols-6 xl:grid-cols-12">
          {technologyGroups.map((group, index) => (
            <TechnologyGroupCard
              key={group.label}
              group={group}
              index={index}
              prefersReducedMotion={prefersReducedMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
