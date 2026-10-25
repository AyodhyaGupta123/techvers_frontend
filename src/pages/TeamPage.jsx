import { motion } from "framer-motion";
import { ArrowRight, Blocks, Handshake, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import Team from "../components/sections/Team";
import PageHero from "../components/layout/PageHero";

const teamPrinciples = [
  {
    icon: Blocks,
    title: "Different skills, shared context",
    description: "Engineering, analytics, security and creative work come together around the same product goals and user needs.",
  },
  {
    icon: Handshake,
    title: "Close collaboration",
    description: "The people shaping the work stay involved through decisions, reviews and delivery, keeping communication direct.",
  },
  {
    icon: ShieldCheck,
    title: "Care beyond launch",
    description: "We consider reliability, maintainability and handover as part of a good product, not as afterthoughts.",
  },
];

export default function TeamPage() {
  return (
    <div>
      <PageHero
        eyebrow="The people behind the work"
        title="A multidisciplinary team, close to the craft."
        description="Designers, engineers, analysts and specialists work together to turn difficult briefs into useful products, with clear ownership from planning through delivery."
        image="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&q=80"
        imageAlt="TechVers multidisciplinary technology team"
        imageFit="cover"
      >
        <a href="#team" className="btn-cyan inline-flex min-h-11 items-center gap-2 rounded-md px-5 text-sm font-bold">
          Meet the team <ArrowRight size={16} />
        </a>
        <Link to="/contact#contact" className="inline-flex min-h-11 items-center gap-2 rounded-md border border-white/15 px-5 text-sm font-semibold transition-colors hover:border-cyan/50 hover:text-cyan">
          Work with us
        </Link>
      </PageHero>

      <Team />

      <section className="border-y border-white/10 bg-white/2">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="mb-9 max-w-2xl sm:mb-12"
          >
            <p className="inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-cyan">
              <span className="h-px w-8 bg-cyan" /> How we work together
            </p>
            <h2 className="mt-5 font-display text-3xl font-bold sm:text-4xl">One team, focused on what works.</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Good outcomes come from thoughtful collaboration, practical decisions and shared responsibility for the finished product.
            </p>
          </motion.div>

          <div className="grid border-y border-white/10 md:grid-cols-3 md:divide-x md:divide-white/10">
            {teamPrinciples.map(({ icon: Icon, title, description }, index) => (
              <motion.article
                key={title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="py-6 md:px-6 md:py-7 first:md:pl-0 last:md:pr-0"
              >
                <div className="grid h-10 w-10 place-items-center rounded-md border border-cyan/20 bg-cyan/10 text-cyan">
                  <Icon size={18} />
                </div>
                <h3 className="mt-5 font-display text-xl font-bold">{title}</h3>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">{description}</p>
              </motion.article>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm leading-relaxed text-muted-foreground">Have a product goal in mind? Let’s find the right people and first step.</p>
            <Link to="/contact#contact" className="inline-flex min-h-10 items-center gap-2 font-semibold text-cyan transition-colors hover:text-foreground">
              Start a conversation <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
