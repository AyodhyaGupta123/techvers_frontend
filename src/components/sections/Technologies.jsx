import { motion } from "framer-motion";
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
} from "react-icons/si";
import SectionHeader from "./SectionHeader";

const technologies = [
  { name: "React", icon: SiReact, color: "#61DAFB" },
  { name: "Node.js", icon: SiNodedotjs, color: "#68A063" },
  { name: "WordPress", icon: SiWordpress, color: "#21759B" },
  { name: "WooCommerce", icon: SiWoocommerce, color: "#96588A" },
  { name: "Express", icon: SiExpress, color: "#F4F4F4" },
  { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
  { name: "Python", icon: SiPython, color: "#3776AB" },
  { name: "LLM / OpenAI", icon: SiOpenai, color: "#10A37F" },
  { name: "Figma", icon: SiFigma, color: "#F24E1E" },
  { name: "Next.js", icon: SiNextdotjs, color: "#F4F4F4" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
  { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
  { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
  { name: "Docker", icon: SiDocker, color: "#2496ED" },
  { name: "Firebase", icon: SiFirebase, color: "#FFCA28" },
  { name: "Shopify", icon: SiShopify, color: "#95BF47" },
  { name: "PHP", icon: SiPhp, color: "#777BB4" },
  { name: "Laravel", icon: SiLaravel, color: "#FF2D20" },
  { name: "Flutter", icon: SiFlutter, color: "#54C5F8" },
];

function TechnologyCard({ technology, index }) {
  const Icon = technology.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: (index % 8) * 0.04 }}
      className="group flex min-h-32 flex-col items-center justify-center gap-4 rounded-2xl border border-white/10 bg-white/2.5 px-4 py-5 transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/6"
    >
      <Icon
        aria-hidden="true"
        className="h-9 w-9 text-white/65 transition-all duration-300 group-hover:scale-110 group-hover:text-(--tech-color)"
        style={{ "--tech-color": technology.color }}
      />
      <span className="text-center font-mono text-[10px] uppercase tracking-[0.13em] text-muted-foreground transition-colors group-hover:text-foreground">
        {technology.name}
      </span>
    </motion.div>
  );
}

export default function Technologies() {
  return (
    <section id="technologies" className="relative overflow-hidden border-y border-white/6 bg-[oklch(0.12_0.035_255)] py-24">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-30" aria-hidden="true" />
      <SectionHeader
        eyebrow="Our Stack"
        title="Built With The"
        accent="Best In Tech"
        description="A versatile toolkit for turning ambitious ideas into fast, scalable digital products."
      />

      <div className="relative mx-auto mt-14 grid max-w-7xl grid-cols-2 gap-3 px-6 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-5">
        {technologies.map((technology, index) => (
          <TechnologyCard key={technology.name} technology={technology} index={index} />
        ))}
      </div>
    </section>
  );
}