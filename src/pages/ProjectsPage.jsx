import Projects from "../components/sections/Projects";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
import PageHero from "../components/layout/PageHero";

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

const portfolioHighlights = [
  ["Product discovery", "We clarify the audience, workflow and success measures before a screen or API is built.", "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1000&q=80"],
  ["Engineering systems", "Our teams create maintainable frontends, secure APIs, integrations and data foundations.", "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1000&q=80"],
  ["Launch and growth", "After release, we use feedback, analytics and technical monitoring to keep improving the product.", "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80"],
];

export default function ProjectsPage() {
  return (
    <div>
      <PageHero eyebrow="Selected work" title="Products shipped into the real world." description="Explore platforms, mobile experiences, workflow systems and AI products built for teams that need technology to perform in the hands of real users." image="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80" imageAlt="Software analytics dashboard representing TechVers portfolio work" />
      <Projects />
      <section className="border-y border-white/10 bg-white/[0.02] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl"><span className="chip">How we create value</span><h2 className="mt-6 font-display text-3xl font-bold sm:text-5xl">A portfolio is more than a screenshot.</h2><p className="mt-5 leading-relaxed text-muted-foreground">Every successful delivery combines a clear product decision, thoughtful engineering and a team that stays close to the people using the software. These are the working principles behind the products we ship.</p></div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">{portfolioHighlights.map(([title, text, image]) => <article key={title} className="overflow-hidden rounded-2xl border border-white/10 bg-card/40"><img src={image} alt={title} loading="lazy" className="aspect-[16/9] w-full object-cover" /><div className="p-6"><h3 className="font-display text-xl font-bold">{title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{text}</p></div></article>)}</div>
        </div>
      </section>
      <section className="border-y border-white/10 bg-white/[0.02] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <span className="chip">Our technology stack</span>
            <h2 className="mt-6 font-display text-3xl font-bold leading-tight sm:text-5xl">The tools behind dependable digital products.</h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">We choose technology around the product requirement, not the trend cycle. Every stack is shaped for performance, security, maintainability and a clean path to future growth.</p>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {technologyGroups.map((group) => (
              <article key={group.label} className="rounded-2xl border border-white/10 bg-card/40 p-6 sm:p-7">
                <h3 className="font-display text-xl font-bold">{group.label}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{group.description}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {group.tools.map((tool) => (
                    <span key={tool} className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      <CheckCircle2 className="h-3.5 w-3.5 text-cyan" />
                      {tool}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <Link to="/contact" className="btn-cyan mt-10 inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold">Choose a stack for your product <ArrowRight size={16} /></Link>
        </div>
      </section>
    </div>
  );
}
