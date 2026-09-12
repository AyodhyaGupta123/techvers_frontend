import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Services from "../components/sections/Services";
import PageHero from "../components/layout/PageHero";

const capabilities = [
  ["Web platforms", "React, Next.js and Node.js products designed for speed, accessibility and long-term ownership."],
  ["Flutter apps", "Cross-platform mobile experiences with Flutter and Dart, backed by secure APIs and Firebase services."],
  ["AI and automation", "Practical AI assistants, workflow automation, RAG systems and integrations that save teams time."],
  ["Growth and care", "Analytics, monitoring, security updates and continuous improvements after the first release."],
];

export default function ServicesPage() {
  return <div><PageHero eyebrow="Capabilities" title="The right technology for the job." description="Explore how we combine product thinking, clean engineering and measurable delivery across web, mobile and intelligent systems." image="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80" imageAlt="Modern software development workspace" /><Services /><section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-10"><div className="grid gap-5 md:grid-cols-2">{capabilities.map(([title, text]) => <article key={title} className="rounded-2xl border border-white/10 bg-card/40 p-6 sm:p-7"><h2 className="font-display text-2xl font-bold">{title}</h2><p className="mt-3 leading-relaxed text-muted-foreground">{text}</p></article>)}</div><Link to="/contact" className="btn-cyan mt-10 inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold">Discuss your product <ArrowRight size={16} /></Link></section></div>;
}
