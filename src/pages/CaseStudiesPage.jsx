import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Layers3 } from "lucide-react";
import { Link } from "react-router-dom";
import PageHero from "../components/layout/PageHero";
import Seo from "../components/Seo";

const studies = [
  { client: "Care Health Insurance MNC", title: "A mobile-first insurance experience for dependable everyday service.", summary: "A Flutter delivery focused on clear journeys, reliable API integration and a polished experience across Android and iOS.", challenge: "Insurance products can feel complicated when users need clarity quickly. The experience needed to make important actions easy to find and dependable across devices.", approach: "We focused on mobile-first flows, reusable Flutter components, stable API states and clear feedback for loading, success and error scenarios.", outcome: "Cross-platform product delivery", image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=80", stack: ["Flutter", "Dart", "REST APIs", "Firebase"] },
  { client: "Get Your Lawyers", title: "AI-powered legal workflow for modern legal teams.", summary: "A connected platform for litigation, contracts, case repositories and compliance workflows with automation at the centre.", challenge: "Legal teams were managing important information across disconnected processes. The product needed to bring cases, documents, deadlines and collaboration into one dependable workspace.", approach: "We structured the experience around role-based workflows, searchable case data, clear status states and AI-assisted operations that support professional review.", outcome: "One connected legal workspace", image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1200&q=80", stack: ["React", "Node.js", "AI", "Case Management"] },
  { client: "Clif.ai", title: "A learning and career platform built around personal direction.", summary: "An AI-enabled platform helping learners move from education to employment through structured paths and useful recommendations.", challenge: "Learners need more than a content library. They need a sense of direction, progress and practical next actions that connect learning with career goals.", approach: "We combined structured journeys, responsive product design and AI API integrations to create a more guided experience for discovery, learning and progression.", outcome: "Guided learning journeys", image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80", stack: ["React", "Node.js", "MySQL", "AI APIs"] },
  { client: "DigiRank360", title: "A digital marketing agency site built to turn visibility into revenue.", summary: "A modern agency website for a performance marketing brand, focused on trust-building, service clarity and conversion-ready outbound messaging.", challenge: "The brand needed a website that presented the agency as credible, strategic and results-driven while helping visitors take the next step quickly.", approach: "We created a clean marketing narrative, clear service sections and a modern frontend structure to support lead generation and messaging consistency.", outcome: "Stronger lead generation presentation", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&auto=format&fit=crop&q=80", stack: ["React", "Node.js", "Express.js", "MongoDB", "MERN"] },
  { client: "RK Dwelling Creation", title: "An architecture and interior design portfolio built around craftsmanship and vision.", summary: "A premium studio website showcasing residential and interior concepts, design narratives and project credibility for a contemporary architecture brand.", challenge: "The studio needed to present complex design work in a way that felt luxurious, clear and highly visual, without losing a strong conversion path for inquiries.", approach: "We combined elegant visual storytelling, project-focused layouts and a scalable MERN architecture to present the brand with confidence and flexibility.", outcome: "Refined brand presentation and inquiry flow", image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=900&auto=format&fit=crop&q=80", stack: ["React", "Node.js", "Express.js", "MongoDB", "MERN"] },
];

export default function CaseStudiesPage() {
  return (
    <div className="relative overflow-hidden">
      <Seo
        title="Case Studies | TechVers Digital Products"
        description="See how TechVers approaches product challenges across mobile, AI, legal technology, education, marketing, and architecture."
        canonical="https://techvers.in/case-studies"
      />
      <PageHero
        eyebrow="Case studies"
        title="The thinking behind the work."
        description="Explore the product challenges, delivery decisions and outcomes behind selected TechVers engagements. Each story shows how a clear problem becomes a useful digital product."
        image="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1200&q=80"
        imageAlt="Technology case study dashboard and analytics"
      >
        <a href="#case-studies" className="btn-cyan inline-flex min-h-11 items-center gap-2 rounded-md px-5 text-sm font-bold">
          Explore case studies <ArrowRight size={16} />
        </a>
        <Link to="/contact#contact" className="inline-flex min-h-11 items-center gap-2 rounded-md border border-white/15 px-5 text-sm font-semibold transition-colors hover:border-cyan/50 hover:text-cyan">
          Discuss a project
        </Link>
      </PageHero>

      <section id="case-studies" className="border-y border-white/10 bg-white/2">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20 lg:px-10">
          <div className="mb-9 flex flex-col gap-4 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-cyan"><span className="h-px w-8 bg-cyan" /> Selected engagements</p>
              <h2 className="mt-5 font-display text-3xl font-bold sm:text-4xl">Different challenges. Thoughtful delivery.</h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">A closer look at what each product needed and how the solution was shaped around it.</p>
          </div>

          <div className="space-y-5">
            {studies.map((study, index) => (
              <motion.article
                key={study.client}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.45, delay: (index % 2) * 0.07 }}
                className="grid overflow-hidden rounded-xl border border-white/10 bg-card/35 lg:grid-cols-[0.72fr_1.28fr]"
              >
                <div className="relative min-h-56 overflow-hidden bg-black/20 sm:min-h-64 lg:min-h-full">
                  <img src={study.image} alt={`${study.client} project example`} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]" />
                  <div className="absolute inset-0 bg-linear-to-t from-background/60 via-transparent to-transparent" />
                  <span className="absolute left-4 top-4 rounded-md border border-white/15 bg-background/80 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.13em] text-cyan backdrop-blur-sm">Case {String(index + 1).padStart(2, "0")}</span>
                  <span className="absolute bottom-4 left-4 font-display text-lg font-semibold text-white">{study.client}</span>
                </div>

                <div className="p-5 sm:p-7 lg:p-9">
                  <h3 className="max-w-3xl font-display text-2xl font-bold leading-tight sm:text-3xl">{study.title}</h3>
                  <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">{study.summary}</p>

                  <div className="mt-7 grid gap-5 sm:grid-cols-2">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-cyan">The challenge</p>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{study.challenge}</p>
                    </div>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-cyan">Our approach</p>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{study.approach}</p>
                    </div>
                  </div>

                  <div className="mt-6 flex items-start gap-3 border-l-2 border-cyan/70 bg-cyan/4 px-4 py-3">
                    <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-cyan" />
                    <div><p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">Outcome</p><p className="mt-1 text-sm font-semibold text-foreground">{study.outcome}</p></div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-white/10 pt-5">
                    <span className="mr-1 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground"><Layers3 size={13} className="text-cyan" /> Built with</span>
                    {study.stack.map((technology) => <span key={technology} className="rounded-md border border-white/10 bg-white/3 px-2.5 py-1 font-mono text-[10px] text-muted-foreground">{technology}</span>)}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-14 sm:px-8 sm:py-16 lg:flex-row lg:items-center lg:justify-between lg:px-10">
        <div className="max-w-2xl"><p className="font-mono text-[10px] uppercase tracking-[0.16em] text-cyan">Your challenge could be next</p><h2 className="mt-3 font-display text-2xl font-bold sm:text-3xl">Let’s work out the right first step.</h2><p className="mt-3 text-sm leading-relaxed text-muted-foreground">Tell us what your users need and what is getting in the way. We’ll help shape a practical path forward.</p></div>
        <Link to="/contact#contact" className="btn-cyan inline-flex min-h-11 shrink-0 items-center justify-center gap-2 self-start rounded-md px-5 text-sm font-bold lg:self-center">Talk to our team <ArrowRight size={16} /></Link>
      </section>
    </div>
  );
}
