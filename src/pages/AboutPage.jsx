import { ArrowRight, CheckCircle2, ExternalLink, Target, Users } from "lucide-react";
import { Link } from "react-router-dom";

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

export default function AboutPage() {
  return (
    <div className="relative overflow-hidden">
      <section className="mx-auto grid max-w-7xl gap-12 px-5 pb-20 pt-12 sm:px-8 sm:pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-20 lg:px-10 lg:pb-28">
        <div>
          <span className="chip">About TechVers</span>
          <h1 className="mt-7 max-w-4xl font-display text-4xl font-bold leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl">Technology with <span className="text-gradient-cyan">clarity and character.</span></h1>
          <p className="mt-7 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">TechVers is a digital innovation studio founded by Ayodhya Gupta. We help ambitious teams turn complex ideas into dependable web, mobile, AI and automation products.</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link to="/contact" className="btn-cyan inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold">Start a conversation <ArrowRight size={16} /></Link>
            <Link to="/team" className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 px-6 py-3.5 text-sm font-bold transition hover:border-cyan/50 hover:bg-white/[0.04]">Meet the team</Link>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-md lg:ml-auto">
          <div className="absolute -inset-5 rounded-[2rem] bg-cyan/10 blur-3xl" />
          <div className="relative overflow-hidden rounded-[1.5rem] border border-white/15 bg-card/50 p-2 shadow-2xl">
            <img src="images/team/img2.jpeg" alt="Ayodhya Gupta, Founder and Lead Engineer at TechVers" className="aspect-[4/5] w-full rounded-[1.1rem] object-cover object-center" />
            <div className="absolute inset-x-6 bottom-6 rounded-xl border border-white/15 bg-background/80 p-4 backdrop-blur-xl"><p className="font-mono text-[10px] uppercase tracking-[0.2em] text-cyan">Founder spotlight</p><p className="mt-1 font-display text-lg font-bold">Ayodhya Gupta</p><p className="text-sm text-muted-foreground">Founder & Lead Engineer</p></div>
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.02] py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:px-10">
          <div><span className="chip">Leadership</span><h2 className="mt-6 font-display text-3xl font-bold leading-tight sm:text-5xl">Meet the person behind the build.</h2><p className="mt-5 leading-relaxed text-muted-foreground">Ayodhya brings product thinking, engineering discipline and calm delivery leadership to every TechVers engagement.</p><a href="https://www.linkedin.com" target="_blank" rel="noreferrer" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-cyan hover:text-white"><ExternalLink size={16} /> Connect with Ayodhya</a></div>
          <div className="rounded-2xl border border-white/10 bg-card/40 p-6 sm:p-8">
            <div className="flex items-start gap-4"><div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-cyan/10 text-cyan"><Target size={22} /></div><div><h3 className="font-display text-2xl font-bold">Ayodhya Gupta</h3><p className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-cyan">Founder & Lead Engineer</p></div></div>
            <p className="mt-6 leading-relaxed text-muted-foreground">Ayodhya leads TechVers with a simple belief: good technology should make difficult work feel simpler. He works across product strategy, architecture and delivery to help teams launch useful software without losing sight of people, performance or maintainability.</p>
            <div className="mt-7 grid gap-3 sm:grid-cols-2">{founderHighlights.map((item) => <div key={item} className="flex items-start gap-2 text-sm text-muted-foreground"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />{item}</div>)}</div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
        <div className="mb-12 flex items-end justify-between gap-6"><div><span className="chip">How we think</span><h2 className="mt-6 font-display text-3xl font-bold sm:text-5xl">Small team. Serious standards.</h2></div><Users className="hidden h-10 w-10 text-cyan sm:block" /></div>
        <div className="grid gap-4 md:grid-cols-3">{values.map(([number, title, text]) => <article key={number} className="rounded-2xl border border-white/10 bg-card/40 p-6 sm:p-7"><span className="font-mono text-xs text-cyan">{number}</span><h3 className="mt-5 font-display text-xl font-bold">{title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{text}</p></article>)}</div>
      </section>
    </div>
  );
}