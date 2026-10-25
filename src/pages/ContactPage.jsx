import { ArrowUpRight, Mail, MessageCircle, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import CTA from "../components/sections/Cta";

const whatsappUrl = "https://wa.me/919183079576?text=Hello%20TechVers%2C%20I%20want%20to%20discuss%20a%20project.";

export default function ContactPage() {
  return (
    <div className="pt-24 sm:pt-28 lg:pt-32">
      <section className="mx-auto max-w-7xl px-5 pb-6 sm:px-8 lg:px-10">
        <div className="rounded-[2rem] border border-white/10 bg-[radial-gradient(circle_at_top,_oklch(0.82_0.15_200/0.12),_transparent_50%)] bg-white/[0.02] p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <span className="chip">Contact TechVers</span>
              <h1 className="mt-5 font-display text-4xl font-bold leading-[1.02] tracking-tight sm:text-5xl lg:text-6xl">
                Book a <span className="text-gradient-cyan">demo</span> with our team.
              </h1>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
                Tell us what you are building, where you are stuck and what success looks like. We will reply with a clear next step.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href={whatsappUrl} target="_blank" rel="noreferrer" className="btn-cyan inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold">
                <MessageCircle size={17} /> WhatsApp us
              </a>
              <a href="mailto:official@techvers.in" className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.02] px-5 py-3 text-sm font-bold transition hover:border-cyan/50 hover:bg-white/[0.04]">
                <Mail size={17} /> Email us
              </a>
            </div>
          </div>
        </div>
      </section>

      <CTA />

      <section className="border-y border-white/10 bg-white/[0.02] py-20">
        <div className="mx-auto grid max-w-7xl gap-5 px-6 md:grid-cols-3">
          <a href={whatsappUrl} target="_blank" rel="noreferrer" className="rounded-2xl border border-white/10 bg-card/40 p-7 transition hover:-translate-y-1 hover:border-cyan/40 hover:bg-white/[0.04]"><MessageCircle className="text-cyan" /><h2 className="mt-5 font-display text-xl font-bold">WhatsApp</h2><p className="mt-2 text-sm text-muted-foreground">+91 91830 79576</p></a>
          <a href="tel:+919183079576" className="rounded-2xl border border-white/10 bg-card/40 p-7 transition hover:-translate-y-1 hover:border-cyan/40 hover:bg-white/[0.04]"><Phone className="text-cyan" /><h2 className="mt-5 font-display text-xl font-bold">Call us</h2><p className="mt-2 text-sm text-muted-foreground">+91 91830 79576</p></a>
          <a href="mailto:official@techvers.in" className="rounded-2xl border border-white/10 bg-card/40 p-7 transition hover:-translate-y-1 hover:border-cyan/40 hover:bg-white/[0.04]"><Mail className="text-cyan" /><h2 className="mt-5 font-display text-xl font-bold">Email</h2><p className="mt-2 text-sm text-muted-foreground">official@techvers.in</p></a>
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.02] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-card/40 p-2"><img src="https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=1200&q=80" alt="TechVers founder and product engineering team" loading="lazy" className="aspect-[4/3] w-full rounded-xl object-cover" /></div>
            <div><span className="chip">Hire with confidence</span><h2 className="mt-6 font-display text-3xl font-bold sm:text-5xl">Bring us the brief. We will bring structure.</h2><p className="mt-5 leading-relaxed text-muted-foreground">Whether you need a Flutter developer, a full-stack product team, an AI implementation partner or long-term maintenance, we start with the context behind the request. That lets us recommend the right people, scope and technology instead of pushing a pre-packaged solution.</p><div className="mt-8 grid gap-4 sm:grid-cols-2"><div><h3 className="font-display font-bold">Useful first call</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">Goals, users, current blockers, timeline and the next sensible step.</p></div><div><h3 className="font-display font-bold">Clear delivery</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">Defined ownership, milestones, communication and a practical handover.</p></div></div></div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 sm:py-24 lg:px-10"><div className="max-w-2xl"><span className="chip">What to share</span><h2 className="mt-6 font-display text-3xl font-bold sm:text-5xl">The more context, the better the first answer.</h2><p className="mt-5 leading-relaxed text-muted-foreground">You do not need a perfect specification. A short description of your users, current product, desired outcome, preferred timeline and available materials is enough to begin a useful conversation.</p></div><div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{["What are you building?", "Who will use it?", "Where are you stuck?", "What should happen next?"] .map((item, index) => <div key={item} className="rounded-2xl border border-white/10 bg-card/40 p-6"><span className="font-mono text-xs text-cyan">0{index + 1}</span><p className="mt-5 font-display font-bold">{item}</p></div>)}</div></section>

      <div className="mx-auto max-w-7xl px-6 py-16">
        <Link to="/services" className="text-sm font-semibold text-cyan">Explore our services <ArrowUpRight size={15} className="inline" /></Link>
      </div>
    </div>
  );
}
