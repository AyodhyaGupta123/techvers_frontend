import { motion } from "framer-motion";
import { ArrowRight, Blocks, Handshake, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import Team from "../components/sections/Team";
import PageHero from "../components/layout/PageHero";
import Seo from "../components/Seo";
import { TeamCollaborationVisual } from "../components/visuals/PageStoryVisuals";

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
      <Seo
        title="Meet the TechVers Team | Software, AI & Creative Specialists"
        description="Meet the TechVers team of software engineers, AI specialists, cybersecurity professionals and creative experts working together on web, mobile and digital product projects."
        canonical="https://techvers.in/team"
      />
      <PageHero
        eyebrow="The people behind the work"
        title="Meet the people behind your next digital product."
        description="TechVers brings software engineering, AI, cybersecurity and creative expertise together around your product goals. Meet the team and see how shared context keeps decisions connected from planning through delivery."
        visualContent={<TeamCollaborationVisual />}
      >
        <a href="#team" className="btn-cyan inline-flex min-h-11 items-center gap-2 rounded-md px-5 text-sm font-bold">
          Meet the team <ArrowRight size={16} />
        </a>
        <Link to="/contact#contact" className="inline-flex min-h-11 items-center gap-2 rounded-md border border-white/15 px-5 text-sm font-semibold transition-colors hover:border-cyan/50 hover:text-cyan">
          Work with us
        </Link>
      </PageHero>

      <Team />

      <section className="border-b border-white/10">
        <div className="mx-auto grid max-w-7xl gap-7 px-5 py-14 sm:px-8 sm:py-16 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-14 lg:px-10">
          <motion.div initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.45 }}>
            <p className="inline-flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.17em] text-cyan"><span className="h-px w-7 bg-cyan" /> Collaboration in practice</p>
            <h2 className="mt-4 font-display text-2xl font-bold leading-tight sm:text-3xl">A CRM product connects more than screens.</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Cinfy.co is featured in our work as a CRM and lead-generation platform. Products like this bring product planning, interface design, engineering and data structure together so teams can manage leads and sales activity in one workflow.</p>
            <Link to="/work" className="mt-5 inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-cyan transition-colors hover:text-foreground">See selected projects <ArrowRight size={15} /></Link>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-30px" }} transition={{ duration: 0.45, delay: 0.08 }} className="rounded-2xl border border-white/[0.08] bg-[#08101e]/75 p-4 sm:p-5">
            <div className="flex items-center justify-between gap-3 border-b border-white/[0.08] pb-3"><div><p className="font-mono text-[9px] uppercase tracking-[0.14em] text-cyan">Example product flow</p><p className="mt-1 text-sm font-semibold">Lead captured, then team follows up</p></div><span className="rounded-full border border-white/10 px-2.5 py-1 font-mono text-[8px] uppercase tracking-wider text-muted-foreground">Cinfy.co</span></div>
            <div className="mt-4 grid gap-2 sm:grid-cols-3">
              {[
                ["Interface", "A clear lead form"],
                ["Engineering", "Connected records"],
                ["Workflow", "Visible follow-up"],
              ].map(([label, detail], index) => (
                <div key={label} className="relative rounded-xl border border-white/[0.08] bg-white/[0.025] p-3">
                  <span className="font-mono text-[8px] uppercase tracking-wider text-muted-foreground">0{index + 1} / {label}</span>
                  <p className="mt-2 text-xs font-semibold">{detail}</p>
                  {index < 2 && <ArrowRight aria-hidden="true" size={13} className="absolute -right-2.5 top-1/2 z-10 hidden -translate-y-1/2 text-cyan sm:block" />}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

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
