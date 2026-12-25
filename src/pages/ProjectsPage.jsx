import Projects from "../components/sections/Projects";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Compass, Layers3, Rocket } from "lucide-react";
import { Link } from "react-router-dom";
import PageHero from "../components/layout/PageHero";
import Seo from "../components/Seo";
import { WorkPortfolioVisual } from "../components/visuals/PageStoryVisuals";

const technologyGroups = [
  {
    label: "Web engineering",
    description: "Fast, maintainable products for browsers and business teams.",
    tools: ["React", "Next.js", "Node.js", "Express.js", "MongoDB", "PostgreSQL", "Tailwind CSS"],
  },
  {
    label: "Mobile experiences",
    description: "Reliable cross-platform apps with native-grade interactions.",
    tools: ["Flutter", "Dart", "React Native", "Firebase", "Android", "iOS"],
  },
  {
    label: "AI and automation",
    description: "Practical intelligence connected to real workflows and data.",
    tools: ["Python", "LLM APIs", "OpenAI", "RAG", "LangChain", "Vector Databases", "Redis"],
  },
  {
    label: "Delivery and infrastructure",
    description: "A dependable foundation from first commit through production.",
    tools: ["Git", "GitHub", "REST APIs", "Docker", "CI/CD", "Cloud Deployment", "Analytics"],
  },
];

const deliveryStages = [
  {
    number: "01",
    icon: Compass,
    title: "Get clear on the problem",
    description: "Align on users, workflows, constraints and the outcome the product needs to support before implementation begins.",
    output: "Scope · priorities · delivery plan",
  },
  {
    number: "02",
    icon: Layers3,
    title: "Build for real use",
    description: "Shape the experience, connect the right systems and develop a dependable product that works across its intended devices.",
    output: "Interface · integrations · tested releases",
  },
  {
    number: "03",
    icon: Rocket,
    title: "Launch and keep improving",
    description: "Prepare the product for release, hand over the right context and use real feedback to guide what comes next.",
    output: "Deployment · documentation · next steps",
  },
];

export default function ProjectsPage() {
  return (
    <div>
      <Seo
        title="Selected Work & Portfolio | TechVers"
        description="Explore TechVers portfolio projects across web development, mobile apps, CRM and ERP software, legal technology, e-commerce and digital growth, with the product decisions and technologies behind each delivery."
        canonical="https://techvers.in/work"
      />
      <PageHero eyebrow="Selected work" title="Digital products shaped around real work." description="Explore TechVers web development, mobile app, CRM, legal technology and digital growth projects. Each example shows how product goals, user needs and the right technology come together." visualContent={<WorkPortfolioVisual />}>
        <Link to="/contact#contact" className="btn-cyan inline-flex min-h-11 items-center gap-2 rounded-md px-5 text-sm font-bold">Start a project <ArrowRight size={16} /></Link>
        <a href="#projects" className="inline-flex min-h-11 items-center gap-2 rounded-md border border-white/15 px-5 text-sm font-semibold transition-colors hover:border-cyan/50 hover:text-cyan">Explore projects</a>
      </PageHero>
      <Projects />
      <section className="border-y border-white/10 bg-white/2">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.45 }} className="mb-9 max-w-2xl sm:mb-12">
            <p className="inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-cyan"><span className="h-px w-8 bg-cyan" /> From brief to release</p>
            <h2 className="mt-5 font-display text-3xl font-bold sm:text-4xl">A clear path from challenge to product.</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">Each engagement is shaped around the product and the people using it. These are the practical steps that keep decisions visible from first conversation through launch.</p>
          </motion.div>
          <div className="grid border-y border-white/10 md:grid-cols-3 md:divide-x md:divide-white/10">
            {deliveryStages.map(({ number, icon: Icon, title, description, output }, index) => (
              <motion.article key={number} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.4, delay: index * 0.08 }} className="py-6 md:px-6 md:py-7 first:md:pl-0 last:md:pr-0">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-cyan">{number}</span>
                  <Icon size={19} className="text-cyan" />
                </div>
                <h3 className="mt-5 font-display text-xl font-bold">{title}</h3>
                <p className="mt-3 min-h-20 text-sm leading-relaxed text-muted-foreground">{description}</p>
                <p className="mt-5 border-t border-white/10 pt-4 font-mono text-[10px] uppercase leading-relaxed tracking-wide text-muted-foreground">{output}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
      <section className="border-y border-white/10 bg-white/2 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <span className="chip">Our technology stack</span>
            <h2 className="mt-6 font-display text-3xl font-bold leading-tight sm:text-5xl">The tools behind dependable digital products.</h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">We choose technology around the product requirement, not the trend cycle. Every stack is shaped for performance, security, maintainability and a clean path to future growth.</p>
          </div>
          <div className="mt-12 grid gap-x-8 md:grid-cols-2">
            {technologyGroups.map((group, index) => (
              <motion.article
                key={group.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: index * 0.07 }}
                className="border-t border-white/10 py-6 first:md:pt-0 md:nth-2:border-t-0 md:nth-2:pt-0"
              >
                <h3 className="font-display text-xl font-bold">{group.label}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{group.description}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {group.tools.map((tool) => (
                    <span key={tool} className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/4 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      <CheckCircle2 className="h-3.5 w-3.5 text-cyan" />
                      {tool}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
          <Link to="/contact#contact" className="btn-cyan mt-10 inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold">Book a Demo <ArrowRight size={16} /></Link>
        </div>
      </section>
    </div>
  );
}
