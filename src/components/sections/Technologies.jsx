import { motion, useReducedMotion } from "framer-motion";
import { CloudCog } from "lucide-react";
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
import SectionHeader from "./SectionHeader";

const technologyGroups = [
  {
    label: "Web & interface",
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
    description: "Intelligent workflows, managed services and delivery tools.",
    technologies: [
      { name: "LLM / OpenAI", icon: SiOpenai, color: "#10A37F" },
      { name: "Firebase", icon: SiFirebase, color: "#FFCA28" },
    ],
  },
  {
    label: "Deployment & hosting",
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
    description: "Shopping platforms and cross-platform mobile applications.",
    technologies: [
      { name: "WordPress", icon: SiWordpress, color: "#21759B" },
      { name: "WooCommerce", icon: SiWoocommerce, color: "#96588A" },
      { name: "Shopify", icon: SiShopify, color: "#95BF47" },
      { name: "Flutter", icon: SiFlutter, color: "#54C5F8" },
    ],
  },
];

function TechnologyCard({ technology, index, prefersReducedMotion }) {
  const Icon = technology.icon;

  return (
    <motion.article
      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: prefersReducedMotion ? 0.15 : 0.35, delay: prefersReducedMotion ? 0 : (index % 5) * 0.045 }}
      whileHover={prefersReducedMotion ? undefined : { y: -3 }}
      className="group flex min-h-16 items-center gap-3 rounded-lg border border-white/8 bg-white/2 px-3 py-3 transition-colors duration-200 hover:border-white/20 hover:bg-white/5 sm:px-4"
    >
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-black/20">
        <Icon aria-hidden="true" className="h-5 w-5 opacity-85 transition-transform duration-200 group-hover:scale-110" style={{ color: technology.color }} />
      </span>
      <span className="min-w-0 text-sm font-medium text-muted-foreground transition-colors group-hover:text-foreground">
        {technology.name}
      </span>
    </motion.article>
  );
}

export default function Technologies() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="technologies" className="relative overflow-hidden border-y border-white/6 bg-[oklch(0.12_0.035_255)] py-16 sm:py-20 lg:py-24">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-20" aria-hidden="true" />
      <div className="relative">
        <SectionHeader
          eyebrow="Our Stack"
          title="Tools chosen"
          accent="for the work."
          description="A considered mix of technologies for building useful, scalable digital products."
        />

        <div className="mx-auto mt-10 max-w-7xl divide-y divide-white/10 px-5 sm:mt-14 sm:px-8 lg:px-10">
          {technologyGroups.map((group, groupIndex) => (
            <motion.div
              key={group.label}
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: prefersReducedMotion ? 0.15 : 0.4, delay: prefersReducedMotion ? 0 : groupIndex * 0.06 }}
              className="grid gap-4 py-6 first:pt-0 last:pb-0 md:grid-cols-[minmax(190px,0.7fr)_1.3fr] md:gap-8 lg:gap-12"
            >
              <div className="max-w-sm">
                <h3 className="font-display text-lg font-semibold text-foreground">{group.label}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{group.description}</p>
              </div>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
                {group.technologies.map((technology, index) => (
                  <TechnologyCard
                    key={technology.name}
                    technology={technology}
                    index={index}
                    prefersReducedMotion={prefersReducedMotion}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}