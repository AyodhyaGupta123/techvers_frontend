import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, BrainCircuit, Check, Code2, Database, Smartphone, Target, Users } from "lucide-react";
import { Link } from "react-router-dom";
import Seo from "../components/Seo";

const values = [
  ["01", "Outcome first", "We connect every design and engineering decision to a measurable business outcome."],
  ["02", "Senior ownership", "You work directly with the people making the key product and technical decisions."],
  ["03", "Built to last", "Clean architecture, documentation and a thoughtful handover keep products healthy after launch."],
];

const founderHighlights = [
  "Product strategy and technical architecture",
  "Full-stack web and mobile delivery",
  "Team leadership and delivery management",
  "Long-term technology partnerships",
];

const technologyAreas = [
  { icon: Code2, label: "Web products", stack: "React · Next.js · Node.js" },
  { icon: Smartphone, label: "Mobile apps", stack: "Flutter · Dart · Firebase" },
  { icon: BrainCircuit, label: "AI & automation", stack: "Python · AI APIs · RAG" },
  { icon: Database, label: "Data platforms", stack: "MongoDB · PostgreSQL · REST APIs" },
];

const projectExamples = [
  { label: "CRM & business workflows", name: "Cinfy.co", description: "A connected CRM and lead-generation platform built around sales pipeline and day-to-day operations.", icon: Database, accent: "text-cyan" },
  { label: "Legal technology", name: "Get Your Lawyers", description: "A legal workflow platform bringing case, contract and compliance work into a shared product experience.", icon: BrainCircuit, accent: "text-orange-300" },
  { label: "Digital growth", name: "DigiRank360", description: "A digital marketing agency website designed to make services clear and give visitors a direct path to enquire.", icon: Target, accent: "text-violet-300" },
];

export default function AboutPage() {
  const reduceMotion = useReducedMotion();
  return (
    <div className="relative overflow-hidden">
      <Seo
        title="About TechVers | Software Development & Digital Product Studio"
        description="Meet TechVers, a digital product and software development studio led by Ayodhya Gupta. We build web and mobile products, CRM platforms, AI workflows and digital experiences for growing teams."
        canonical="https://techvers.in/about"
      />
      <section className="brand-surface glossy-divider relative isolate overflow-hidden border-b">
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-15" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 pb-16 pt-10 sm:px-8 sm:pb-20 sm:pt-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-10 lg:pb-24 lg:pt-16">
          <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, ease: "easeOut" }}>
            <p className="inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-cyan"><span className="h-px w-8 bg-cyan" /> About TechVers</p>
            <h1 className="mt-5 max-w-3xl font-display text-4xl font-bold leading-[1.04] sm:text-5xl lg:text-6xl">Technology with <span className="text-gradient-cyan">clarity and character.</span></h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">TechVers is a digital innovation studio founded by Ayodhya Gupta. We help ambitious teams turn complex ideas into dependable web, mobile, AI and automation products.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/contact#contact" className="btn-cyan inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-5 text-sm font-bold">Book a Demo <ArrowRight size={16} /></Link>
              <Link to="/team" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-white/15 px-5 text-sm font-semibold transition-colors hover:border-cyan/50 hover:text-cyan">Meet the team</Link>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.98, x: 16 }} animate={{ opacity: 1, scale: 1, x: 0 }} transition={{ duration: 0.65, delay: 0.1, ease: "easeOut" }} className="relative mx-auto w-full max-w-lg lg:ml-auto">
            <div className="relative overflow-hidden rounded-xl border border-white/10 bg-card/50">
              <img src="/images/team/img2.jpeg" alt="Ayodhya Gupta, Founder and Lead Engineer at TechVers" className="aspect-4/5 w-full object-cover" style={{ objectPosition: "50% 18%" }} fetchPriority="high" />
              <div className="absolute inset-0 bg-linear-to-t from-background/85 via-transparent to-transparent" />
              <div className="absolute inset-x-5 bottom-5 border-l-2 border-cyan bg-background/75 px-4 py-3 backdrop-blur-md">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-cyan">Founder &amp; Lead Engineer</p>
                <p className="mt-1 font-display text-xl font-bold">Ayodhya Gupta</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="border-b border-white/10 py-16 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-10">
          <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.5 }}>
            <p className="inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-cyan"><span className="h-px w-8 bg-cyan" /> Leadership</p>
            <h2 className="mt-5 font-display text-3xl font-bold leading-tight sm:text-4xl">Meet the person behind the build.</h2>
            <p className="mt-4 max-w-md leading-relaxed text-muted-foreground">Ayodhya brings product thinking, engineering discipline and calm delivery leadership to every TechVers engagement.</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.5, delay: 0.08 }} className="border-l border-cyan/40 pl-5 sm:pl-8">
            <div className="flex items-start gap-4"><div className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-cyan/10 text-cyan"><Target size={20} /></div><div><h3 className="font-display text-xl font-bold sm:text-2xl">Ayodhya Gupta</h3><p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-cyan">Founder &amp; Lead Engineer</p></div></div>
            <p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground">Ayodhya leads TechVers with a simple belief: good technology should make difficult work feel simpler. He works across product strategy, architecture and delivery to help teams launch useful software without losing sight of people, performance or maintainability.</p>
            <div className="mt-6 grid gap-x-6 gap-y-3 sm:grid-cols-2">{founderHighlights.map((item) => <div key={item} className="flex items-start gap-2 text-sm text-muted-foreground"><Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />{item}</div>)}</div>
          </motion.div>
        </div>
      </section>

      <section className="relative border-b border-white/10 bg-white/[0.015]">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-18 lg:px-10 lg:py-20">
          <motion.div initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.45 }} className="mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-cyan"><span className="h-px w-7 bg-cyan" /> Our work, in context</p>
              <h2 className="mt-4 font-display text-3xl font-bold leading-tight sm:text-4xl">Different industries. Useful digital products.</h2>
            </div>
            <Link to="/work" className="inline-flex min-h-10 w-fit items-center gap-2 text-sm font-semibold text-cyan transition-colors hover:text-foreground">Explore selected work <ArrowRight size={15} /></Link>
          </motion.div>

          <div className="grid gap-3 md:grid-cols-3 sm:gap-4">
            {projectExamples.map(({ label, name, description, icon: Icon, accent }, index) => (
              <motion.article key={name} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-30px" }} transition={{ duration: 0.42, delay: index * 0.08 }} className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[linear-gradient(145deg,rgba(255,255,255,0.045),rgba(255,255,255,0.012))] p-5 transition duration-300 hover:-translate-y-1 hover:border-white/15 sm:p-6">
                <div className="flex items-start justify-between gap-4"><span className={`grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/[0.025] ${accent}`}><Icon size={19} /></span><span className="font-mono text-[10px] text-muted-foreground">0{index + 1}</span></div>
                <p className="mt-6 font-mono text-[9px] uppercase tracking-[0.15em] text-muted-foreground">{label}</p>
                <h3 className="mt-2 font-display text-xl font-bold">{name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{description}</p>
                <div aria-hidden="true" className="mt-6 flex items-center gap-1.5">
                  {[0, 1, 2, 3, 4].map((step) => <motion.span key={step} className={`h-1 rounded-full ${step < index + 3 ? "bg-cyan/70" : "bg-white/10"}`} animate={reduceMotion ? undefined : { opacity: [0.45, 1, 0.45] }} transition={{ duration: 2.2, repeat: Infinity, delay: step * 0.16 }} style={{ width: step === 0 || step === 4 ? 18 : 28 }} />)}
                  <span className="ml-2 font-mono text-[8px] uppercase tracking-wider text-muted-foreground">Product thinking</span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-white/10 bg-white/2">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-14 sm:px-8 sm:py-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14 lg:px-10">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.45 }}>
            <p className="inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-cyan"><span className="h-px w-8 bg-cyan" /> Technology in practice</p>
            <h2 className="mt-5 font-display text-3xl font-bold leading-tight sm:text-4xl">The right tools, built around the problem.</h2>
            <p className="mt-4 max-w-md leading-relaxed text-muted-foreground">We combine proven platforms and emerging technologies to create software that is useful today and ready to evolve.</p>
          </motion.div>
          <div className="grid divide-y divide-white/10 sm:grid-cols-2 sm:divide-x sm:divide-y-0">
            {technologyAreas.map(({ icon: Icon, label, stack }, index) => (
              <motion.div key={label} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.4, delay: index * 0.06 }} className={`flex gap-3 py-4 sm:px-5 sm:py-5 ${index > 1 ? "sm:border-t sm:border-white/10" : ""} ${index % 2 === 0 ? "sm:pl-0" : ""}`}>
                <div className="grid h-9 w-9 shrink-0 place-items-center rounded-md border border-cyan/20 bg-cyan/10 text-cyan"><Icon size={17} /></div>
                <div className="min-w-0"><h3 className="text-sm font-semibold text-foreground">{label}</h3><p className="mt-1 text-xs leading-relaxed text-muted-foreground">{stack}</p></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.45 }} className="mb-10 flex items-end justify-between gap-6 sm:mb-12"><div><p className="inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-cyan"><span className="h-px w-8 bg-cyan" /> How we think</p><h2 className="mt-5 font-display text-3xl font-bold sm:text-4xl">Small team. Serious standards.</h2></div><Users className="hidden h-9 w-9 text-cyan sm:block" /></motion.div>
        <div className="grid divide-y divide-white/10 border-y border-white/10 md:grid-cols-3 md:divide-x md:divide-y-0">{values.map(([number, title, text], index) => <motion.article key={number} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.4, delay: index * 0.08 }} className="py-6 md:px-6 md:py-7 first:md:pl-0 last:md:pr-0"><span className="font-mono text-xs text-cyan">{number}</span><h3 className="mt-4 font-display text-xl font-bold">{title}</h3><p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">{text}</p></motion.article>)}</div>
      </section>
    </div>
  );
}
