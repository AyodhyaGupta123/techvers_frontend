import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Globe2 } from "lucide-react";
import SectionHeader from "./SectionHeader";
import RkImage from "../../assets/projects/rkdwelling.png";
import DigiRankImage from "../../assets/projects/digirank.png";
import CinfyImage from "../../assets/projects/cinfy.png";

const projects = [
  {
    tag: "Mobile App",
    year: "2026",
    title: "AyuvaPro Website — E-Commerce App/Website",
    desc: "Full-featured iOS & Android shopping app with real-time inventory, payments, and personalized discovery.",
    stack: ["React.js", "React Native", "Node.js", "MongoDB", "Stripe/Razorpay"],
    img: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=80",
    link: "https://www.ayuvapro.com/",
  },
  {
    tag: "EdTech Platform",
    year: "2025",
    title: "Clif.ai — Global Learning & Career Platform",
    desc: "AI-powered global learning platform guiding students from education to employment with personalized paths.",
    stack: ["React", "Node.js", "MySQL", "AI APIs"],
    img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=900&auto=format&fit=crop",
    link: "https://clif.ai/",
  },
  {
    tag: "Web App",
    year: "2026",
    title: "OmnyX IT Global — Import/Export & Logistics Platform",
    desc: "Business intelligence dashboard with real-time analytics, custom KPIs, and team workflows.",
    stack: ["React", "Node.js", "MongoDB", "Express.js", "OpenAI", "Data Visualization" , "Logistics Management"],
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&auto=format&fit=crop",
    link: "https://www.omnyxglobal.com/",
  },
  {
    tag: "LegalTech SaaS",
    year: "2025",
    title: "Get Your Lawyers — AI-Powered Legal Workflow Platform",
    desc: "Enterprise legal management platform helping law firms and legal teams manage litigation, contracts, case repositories, hearings, and compliance workflows through AI-powered automation.",
    stack: ["React", "Node.js", "AI", "Case Management", "Legal Workflow"],
    img: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1200&q=80",
    link: "https://www.getyourlawyers.com/",
  },
  {
    tag: "AI + WhatsApp",
    year: "2024",
    title: "LeadBot — WhatsApp AI Agent",
    desc: "Intelligent WhatsApp automation bot handling 500+ daily conversations and qualification flows.",
    stack: ["Node.js", "Twilio API", "GPT-4", "Redis"],
    img: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8aG90ZWwlMjByb29tfGVufDB8fDB8fHww",
    link: "https://hotelthegalaxy.in",
  },
  {
    tag: "E-commerce",
    year: "2023",
    title: "Eagleincensesticks — International Export",
    desc: "AI-powered e-commerce platform for international trade and export management.",
    stack: ["React", "Node.js", "Express", "MongoDB", "AI APIs"],
    img: "https://res.cloudinary.com/dflevy9ms/image/upload/v1784637947/eagle/products/vo5cw0saymmlvikgha2u.png",
    link: "https://eagleincensesticks.com/",
  },
  {
    tag: "Cinfy.co",
    year: "2025",
    title: "Cinfy.co — Complete CRM & ERP Solution",
    desc: "Custom CRM & lead-generation infrastructure to attract, capture, nurture, and convert leads at scale — replacing scattered spreadsheets with one connected system for sales, pipeline, and business operations.",
    stack: ["Next.js", "Node.js", "PostgreSQL", "Tailwind CSS"],
    img: CinfyImage,
    link: "https://cinfy.co/",
  },
  {
    tag: "Digital Marketing Agency",
    year: "2025",
    title: "DigiRank360 — Marketing Agency Website",
    desc: "Conversion-focused digital marketing website built to present services, highlight growth results, and generate quality inbound leads for a performance marketing brand.",
    stack: ["React", "Node.js", "Express.js", "MongoDB", "MERN"],
    img: DigiRankImage,
    link: "https://www.digirank360.com",
  },
  {
    tag: "Architecture & Interior Design",
    year: "2025",
    title: "RK Dwelling Creation — Architecture & Interior Studio",
    desc: "Premium architecture portfolio website designed to showcase projects, design philosophy, and client trust through a refined, immersive online presentation.",
    stack: ["React", "Node.js", "Express.js", "MongoDB", "MERN"],
     img: RkImage,
    link: "https://rkdwellingcreation.in/",
  },
];

export default function Projects() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="projects" className="brand-surface brand-divider relative isolate overflow-hidden border-y py-24 sm:py-28">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.08]" />
      <div className="pointer-events-none absolute left-[-16rem] top-1/3 h-96 w-96 rounded-full bg-cyan/[0.055] blur-[140px]" />
      <div className="pointer-events-none absolute right-[-14rem] bottom-16 h-96 w-96 rounded-full bg-blue-500/[0.055] blur-[140px]" />

      <SectionHeader
        eyebrow="What We've Built"
        title="Live"
        accent="Projects"
        description="Real products shipped to real users — built with care, code, and creativity."
      />

      <div className="relative mx-auto mt-14 grid max-w-7xl gap-5 px-5 sm:px-8 md:grid-cols-2 lg:px-10 lg:grid-cols-3">
        {projects.map((p, i) => (
          <motion.article
            key={`${p.title}-${i}`}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: (i % 3) * 0.08 }}
            whileHover={prefersReducedMotion ? undefined : { y: -8 }}
            className="group relative isolate flex min-h-[32rem] flex-col overflow-hidden rounded-[1.35rem] border border-white/[0.09] bg-[linear-gradient(145deg,rgba(255,255,255,0.055),rgba(255,255,255,0.018)_52%,rgba(255,255,255,0.03))] shadow-[0_22px_70px_-48px_rgba(0,0,0,0.95)] backdrop-blur-xl transition-all duration-500 hover:border-cyan/25 hover:shadow-[0_28px_80px_-38px_oklch(0.72_0.19_48/0.24)]"
          >
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_100%_0%,rgba(34,211,238,0.055),transparent_35%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-8 h-12 w-px origin-center scale-y-0 bg-gradient-to-b from-transparent via-cyan/80 to-transparent transition-transform duration-500 group-hover:scale-y-100"
            />
            <div className="relative m-3 overflow-hidden rounded-[1rem] border border-white/[0.07] bg-black/20">
              <img
                src={p.img}
                alt={p.title}
                loading="lazy"
                className="aspect-[16/10] w-full object-cover transition-all duration-700 group-hover:scale-[1.055]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090d18]/90 via-transparent to-black/5" />
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-[-120%] bg-gradient-to-r from-transparent via-white/[0.09] to-transparent skew-x-12 transition-transform duration-1000 group-hover:translate-x-[120%]"
              />
              <div
                className="absolute left-3.5 top-3.5 inline-flex items-center gap-2 rounded-full border border-cyan/20 bg-[#090d18]/75 px-3 py-1.5 backdrop-blur-xl"
              >
                <span className={prefersReducedMotion ? "h-1.5 w-1.5 rounded-full bg-cyan" : "pulse-dot h-1.5 w-1.5 rounded-full bg-cyan"} />
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-cyan">
                  Live
                </span>
              </div>
              <a
                href={p.link}
                target="_blank"
                rel="noreferrer"
                aria-label={`Visit ${p.title}`}
                className="absolute right-3.5 top-3.5 grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-[#090d18]/75 text-white backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:border-cyan/40 hover:bg-cyan hover:text-slate-950 group-hover:scale-100"
              >
                <ArrowUpRight size={16} />
              </a>
              <span className="absolute bottom-3 left-3.5 font-mono text-[9px] uppercase tracking-[0.16em] text-white/55">
                Case {String(i + 1).padStart(2, "0")}
              </span>
            </div>
            <div className="relative flex flex-1 flex-col px-5 pb-5 sm:px-6">
              <div className="flex items-center justify-between gap-3">
                <span className="rounded-md border border-cyan/15 bg-cyan/[0.055] px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-cyan">
                  {p.tag}
                </span>
                <span className="font-mono text-[10px] text-muted-foreground">{p.year}</span>
              </div>
              <h3 className="mt-4 max-w-md font-display text-xl font-bold leading-[1.16] tracking-[-0.025em] transition-colors duration-300 group-hover:text-cyan sm:text-[1.35rem]">
                {p.title}
              </h3>
              <p className="mt-3 line-clamp-3 text-sm leading-[1.65] text-muted-foreground">{p.desc}</p>
              <div className="mt-auto pt-5">
              <div className="flex flex-wrap gap-1.5 border-t border-white/[0.07] pt-4">
                {p.stack.map((t) => (
                  <span
                    key={t}
                    className="rounded-md border border-white/[0.07] bg-white/[0.025] px-2 py-1 font-mono text-[8.5px] uppercase tracking-[0.07em] text-muted-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <a
                href={p.link}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex min-h-9 items-center gap-2 text-xs font-semibold text-foreground transition-colors hover:text-cyan"
              >
                <Globe2 size={14} className="text-cyan" />
                View live project
                <ExternalLink size={13} />
              </a>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      <div className="mt-14 flex justify-center">
        <a
          href="/contact#contact"
          className="btn-cyan inline-flex items-center gap-2 rounded-xl px-7 py-3.5 text-sm font-bold uppercase tracking-wider transition hover:-translate-y-0.5"
        >
          Book a Demo <ArrowUpRight size={16} />
        </a>
      </div>
    </section>
  );
}