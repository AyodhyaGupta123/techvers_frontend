import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Bot, Code2, Mail, MessageCircle, Phone, Smartphone } from "lucide-react";
import { Link } from "react-router-dom";
import CTA from "../components/sections/Cta";
import Seo from "../components/Seo";

const whatsappUrl = "https://wa.me/919183079576?text=Hello%20TechVers%2C%20I%20want%20to%20discuss%20a%20project.";

const hiringOptions = [
  { icon: Code2, title: "Hire a developer", description: "Add web, backend or full-stack engineering capacity to your delivery." },
  { icon: Smartphone, title: "Build a product team", description: "Bring design, mobile and engineering skills together around a shared roadmap." },
  { icon: Bot, title: "Get AI implementation support", description: "Explore assistants, workflow automation and practical AI integrations." },
];

export default function ContactPage() {
  return (
    <div>
      <Seo
        title="Hire Developers & Contact TechVers"
        description="Hire web, mobile and AI developers or discuss a complete product team with TechVers. Share your project goals and get a clear next step."
        canonical="https://techvers.in/contact"
      />
      <section className="relative isolate overflow-hidden border-b border-white/10 bg-white/1.5">
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-15" />
        <div className="relative mx-auto flex max-w-7xl flex-col gap-7 px-5 pb-14 pt-10 sm:px-8 sm:pb-18 sm:pt-14 lg:flex-row lg:items-end lg:justify-between lg:px-10 lg:pb-20 lg:pt-16">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="max-w-3xl">
            <p className="inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-cyan"><span className="h-px w-8 bg-cyan" /> Hire developers · Contact TechVers</p>
            <h1 className="mt-5 font-display text-4xl font-bold leading-[1.04] sm:text-5xl lg:text-6xl">Bring us the brief. <span className="text-gradient-cyan">We’ll bring structure.</span></h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">Hire a specialist, add a complete product team, or get help moving an idea forward. Tell us what you need and we’ll respond with a clear next step.</p>
          </motion.div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <a href="#contact" className="btn-cyan inline-flex min-h-11 items-center gap-2 rounded-md px-5 text-sm font-bold">Share your brief <ArrowRight size={16} /></a>
            <a href={whatsappUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-md border border-white/15 px-5 text-sm font-semibold transition-colors hover:border-cyan/50 hover:text-cyan"><MessageCircle size={16} /> WhatsApp</a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
        <div className="mb-7 max-w-2xl">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-cyan">Ways to work together</p>
          <h2 className="mt-3 font-display text-2xl font-bold sm:text-3xl">The right support for your next step.</h2>
        </div>
        <div className="grid divide-y divide-white/10 border-y border-white/10 md:grid-cols-3 md:divide-x md:divide-y-0">
          {hiringOptions.map(({ icon: Icon, title, description }, index) => (
            <motion.article key={title} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.4, delay: index * 0.07 }} className="py-5 md:px-5 md:py-6 first:md:pl-0 last:md:pr-0">
              <Icon size={19} className="text-cyan" />
              <h3 className="mt-4 font-display text-lg font-bold">{title}</h3>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">{description}</p>
            </motion.article>
          ))}
        </div>
      </section>

      <CTA />

      <section className="border-y border-white/10 bg-white/2 py-12 sm:py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-10">
          <div><p className="font-mono text-[10px] uppercase tracking-[0.16em] text-cyan">Prefer a direct line?</p><h2 className="mt-2 font-display text-xl font-bold">Choose how you’d like to reach us.</h2></div>
          <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm">
            <a href="tel:+919183079576" className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-cyan"><Phone size={15} className="text-cyan" />+91 91830 79576</a>
            <a href="mailto:official@techvers.in" className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-cyan"><Mail size={15} className="text-cyan" />official@techvers.in</a>
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/2 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-card/40 p-2"><img src="https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=1200&q=80" alt="TechVers founder and product engineering team" loading="lazy" className="aspect-4/3 w-full rounded-xl object-cover" /></div>
            <div><span className="chip">Hire with confidence</span><h2 className="mt-6 font-display text-3xl font-bold sm:text-5xl">Bring us the brief. We will bring structure.</h2><p className="mt-5 leading-relaxed text-muted-foreground">Whether you need a Flutter developer, a full-stack product team, an AI implementation partner or long-term maintenance, we start with the context behind the request. That lets us recommend the right people, scope and technology instead of pushing a pre-packaged solution.</p><div className="mt-8 grid gap-4 sm:grid-cols-2"><div><h3 className="font-display font-bold">Useful first call</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">Goals, users, current blockers, timeline and the next sensible step.</p></div><div><h3 className="font-display font-bold">Clear delivery</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">Defined ownership, milestones, communication and a practical handover.</p></div></div></div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10"><div className="max-w-2xl"><span className="chip">What to share</span><h2 className="mt-6 font-display text-3xl font-bold sm:text-4xl">A little context makes the first reply useful.</h2><p className="mt-4 leading-relaxed text-muted-foreground">You do not need a perfect specification. A short description of your users, current product, desired outcome and timeline is enough to begin.</p></div><div className="mt-9 grid divide-y divide-white/10 border-y border-white/10 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">{["What are you building?", "Who will use it?", "Where are you stuck?", "What should happen next?"].map((item, index) => <motion.div key={item} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.35, delay: index * 0.06 }} className="py-5 sm:px-4 sm:first:pl-0 lg:px-4"><span className="font-mono text-xs text-cyan">0{index + 1}</span><p className="mt-3 font-display font-semibold">{item}</p></motion.div>)}</div></section>

      <div className="mx-auto max-w-7xl px-6 py-16">
        <Link to="/services" className="text-sm font-semibold text-cyan">Explore our services <ArrowUpRight size={15} className="inline" /></Link>
      </div>
    </div>
  );
}
