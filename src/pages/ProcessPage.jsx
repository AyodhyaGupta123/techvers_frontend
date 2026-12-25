import { motion } from "framer-motion";
import { ArrowRight, FileCheck2, MessagesSquare, ScanEye } from "lucide-react";
import { Link } from "react-router-dom";
import Process from "../components/sections/Process";
import PageHero from "../components/layout/PageHero";
import Seo from "../components/Seo";
import { DeliveryFlowVisual } from "../components/visuals/PageStoryVisuals";

const collaborationDetails = [
  {
    icon: MessagesSquare,
    title: "One clear conversation",
    description: "Goals, open questions and decisions stay in one shared loop, so stakeholders know what is happening and why.",
  },
  {
    icon: ScanEye,
    title: "Progress you can see",
    description: "Work is broken into reviewable milestones, with regular demonstrations and feedback before the next step.",
  },
  {
    icon: FileCheck2,
    title: "A thoughtful handover",
    description: "Releases include the notes, documentation and context your team needs to confidently operate what was built.",
  },
];

export default function ProcessPage() {
  return (
    <div>
      <Seo
        title="Our Software Development Process | TechVers"
        description="See how TechVers takes a software project from discovery and product planning through design, development, quality checks, launch and handover."
        canonical="https://techvers.in/process"
      />
      <PageHero
        eyebrow="How we work"
        title="A clear software development process, from idea to launch."
        description="Our web and software development process brings product discovery, design, engineering and quality checks into one visible journey. Shared decisions and reviewable milestones help teams move forward with clarity."
        visualContent={<DeliveryFlowVisual />}
      >
        <Link to="/contact#contact" className="btn-cyan inline-flex min-h-11 items-center gap-2 rounded-md px-5 text-sm font-bold">
          Plan your project <ArrowRight size={16} />
        </Link>
        <Link to="/work" className="inline-flex min-h-11 items-center gap-2 rounded-md border border-white/15 px-5 text-sm font-semibold transition-colors hover:border-cyan/50 hover:text-cyan">
          See the results
        </Link>
      </PageHero>

      <Process />

      <section className="border-b border-white/10">
        <div className="mx-auto grid max-w-7xl gap-7 px-5 py-14 sm:px-8 sm:py-16 lg:grid-cols-[0.7fr_1.3fr] lg:items-center lg:gap-14 lg:px-10">
          <div>
            <p className="inline-flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.17em] text-cyan"><span className="h-px w-7 bg-cyan" /> Example in practice</p>
            <h2 className="mt-4 font-display text-2xl font-bold leading-tight sm:text-3xl">What the process can look like for a CRM product.</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Cinfy.co is presented in our portfolio as a CRM and lead-generation platform. A project in this space needs connected lead records, visible pipeline stages and practical workflows for the team.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              ["01", "Map the pipeline", "Understand how a lead moves from enquiry to follow-up."],
              ["02", "Connect the workspace", "Bring lead details and sales activity into a clear system."],
              ["03", "Review real journeys", "Check common team tasks before launch and handover."],
            ].map(([number, title, description], index) => (
              <motion.article key={number} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-30px" }} transition={{ duration: 0.4, delay: index * 0.07 }} className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4 sm:p-5">
                <span className="font-mono text-[10px] tracking-wider text-cyan">{number}</span>
                <h3 className="mt-3 font-display text-base font-bold">{title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{description}</p>
              </motion.article>
            ))}
          </div>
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
              <span className="h-px w-8 bg-cyan" /> Working together
            </p>
            <h2 className="mt-5 font-display text-3xl font-bold sm:text-4xl">No black boxes. No surprises.</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              A strong process should make collaboration easier, not add ceremony. Here is what you can expect while we build together.
            </p>
          </motion.div>

          <div className="grid border-y border-white/10 md:grid-cols-3 md:divide-x md:divide-white/10">
            {collaborationDetails.map(({ icon: Icon, title, description }, index) => (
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

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">Have a goal in mind? We can help turn it into a practical first milestone.</p>
            <Link to="/contact#contact" className="inline-flex min-h-11 shrink-0 items-center gap-2 font-semibold text-cyan transition-colors hover:text-foreground">
              Start a conversation <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
