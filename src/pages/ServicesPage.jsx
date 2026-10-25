import { motion } from "framer-motion";
import { ArrowRight, Bot, Code2, LineChart, Smartphone } from "lucide-react";
import { Link } from "react-router-dom";
import Services from "../components/sections/Services";
import PageHero from "../components/layout/PageHero";

const capabilities = [
  { icon: Code2, title: "Web platforms", text: "React, Next.js and Node.js products designed for speed, accessibility and long-term ownership." },
  { icon: Smartphone, title: "Flutter apps", text: "Cross-platform mobile experiences with Flutter and Dart, backed by secure APIs and Firebase services." },
  { icon: Bot, title: "AI and automation", text: "Practical AI assistants, workflow automation, RAG systems and integrations that save teams time." },
  { icon: LineChart, title: "Growth and care", text: "Analytics, monitoring, security updates and continuous improvements after the first release." },
];

export default function ServicesPage() {
  return (
    <div>
      <PageHero
        eyebrow="Capabilities"
        title="The right technology for the job."
        description="Explore how we combine product thinking, clean engineering and measurable delivery across web, mobile and intelligent systems."
        image="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80"
        imageAlt="Modern software development workspace"
      >
        <Link to="/contact#contact" className="btn-cyan inline-flex min-h-11 items-center gap-2 rounded-md px-5 text-sm font-bold">Discuss a project <ArrowRight size={16} /></Link>
        <Link to="/work" className="inline-flex min-h-11 items-center gap-2 rounded-md border border-white/15 px-5 text-sm font-semibold transition-colors hover:border-cyan/50 hover:text-cyan">See our work</Link>
      </PageHero>
      <Services />
      <section className="border-y border-white/10 bg-white/2">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
          <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.45 }} className="mb-9 max-w-2xl sm:mb-12">
            <p className="inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-cyan"><span className="h-px w-8 bg-cyan" /> How we help</p>
            <h2 className="mt-5 font-display text-3xl font-bold sm:text-4xl">One team, from first idea to what comes next.</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">Choose the capabilities your product needs today, with a delivery team ready to support what you build next.</p>
          </motion.div>
          <div className="grid border-y border-white/10 sm:grid-cols-2 sm:divide-x sm:divide-white/10">
            {capabilities.map(({ icon: Icon, title, text }, index) => (
              <motion.article
                key={title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: index * 0.07 }}
                className={`flex gap-4 py-6 sm:p-6 lg:py-8 ${index > 1 ? "border-t border-white/10" : ""} ${index % 2 === 0 ? "sm:pl-0" : ""}`}
              >
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-cyan/20 bg-cyan/10 text-cyan"><Icon size={19} /></div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">0{index + 1}</p>
                  <h3 className="mt-1 font-display text-xl font-bold">{title}</h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">{text}</p>
                </div>
              </motion.article>
            ))}
          </div>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">Have a specific product challenge? Let’s map the right first step together.</p>
            <Link to="/contact#contact" className="btn-cyan inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-md px-5 text-sm font-bold">Discuss your product <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
