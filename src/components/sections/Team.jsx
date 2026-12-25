import { motion } from "framer-motion";
import SectionHeader from "../sections/SectionHeader";
import { Briefcase, Award, ShieldCheck, Users, Sparkles, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const team = [
  {
    name: "Dr. Kapil Chaturvedi",
    role: "Technical Lead & AI Strategist",
    badge: "Lead Consultant",
    badgeColor: "oklch(0.78 0.18 155)",
    category: "Strategy & Intelligence",
    tags: ["Data Analyst", "Data Scientist", "Data Visualization", "Predictive Modeling"],
    bio: "Spearheading enterprise AI strategies, advanced predictive analytics architecture, and deep machine learning integrations with over a decade of rigorous domain research. Instrumental in turning complex datasets into scalable, profit-driven enterprise ecosystems.",
    img: "images/team/img1.jpg",
    expertise: "10+ Years",
    highlight: "Ex-Lead Researcher & Enterprise AI Consultant"
  },
  {
    name: "Ayodhya Gupta",
    role: "Founder & Lead Engineer",
    badge: "Founder",
    badgeColor: "oklch(0.82 0.16 72)",
    category: "Executive Leadership",
    tags: ["Strategy", "Full-Stack", "System Architecture", "Cloud Scale"],
    bio: "Driving the corporate vision, technological standardisation, and core engineering product pipelines. Expert in scalable systems architecture, high-performance web frameworks, and directing multi-disciplinary tech units towards rapid market execution.",
    img: "images/team/img2.jpeg",
    expertise: "4+ Years",
    highlight: "Founder & Chief Technological Architect"
  },

  {
    name: "Ravi Pandey",
    role: "Cyber Security & Forensics Expert",
    badge: "Cybersecurity Specialist",
    badgeColor: "oklch(0.82 0.16 72)",
    category: "Security & Compliance",
    tags: ["Cyber Forensics", "VAPT & Audit", "Network Security", "Compliance"],
    bio: "Protecting critical digital assets through comprehensive Vulnerability Assessment & Penetration Testing (VAPT), security audits, advanced forensic investigations, and enterprise-grade infrastructure compliance frameworks.",
    img: "images/team/img4.png",
    expertise: "6+ Years",
    highlight: "Information Security & Forensics Specialist"
  },
  // {
  //   name: "Yash Sahu",
  //   role: "Professional Video Editor & Content Creator",
  //   badge: "Video-Editor",
  //   badgeColor: "oklch(0.75 0.18 65)",
  //   category: "Creative Media",
  //   tags: ["Video Editing", "Content Production", "Visual Storytelling", "Brand Marketing"],
  //   bio: "Crafting engaging visual stories, high-retention digital media, and cutting-edge post-production workflows that elevate brand presence, audience engagement, and digital marketing outreach across high-scale channels.",
  //   img: "images/team/img5.png",
  //   expertise: "7+ Years",
  //   highlight: "Senior Media Producer & Storyteller"
  // },
  {
    name: "Vansh Sahu",
    role: "Video Editor",
    badge: "Creative Specialist",
    badgeColor: "oklch(0.82 0.16 72)",
    category: "Creative Media",
    tags: ["Premiere Pro", "After Effects", "DaVinci Resolve", "Motion Graphics"],
    bio: "Specializing in dynamic motion graphics, cinematic color grading, and seamless digital editing using advanced industry software suites. Brings creative concepts to life with meticulous attention to pacing and visual aesthetics.",
    img: "images/team/img5.jpeg",
    expertise: "3+ Years",
    highlight: "Motion Graphics & Post-Production Expert"
  },
  {
    name: "Vaibhav Tripathi",
    role: "Flutter App Developer",
    badge: "Mobile Specialist",
    badgeColor: "oklch(0.72 0.18 210)",
    category: "Core Engineering",
    tags: ["Flutter", "Dart", "Firebase", "Cross-Platform UI"],
    bio: "Building robust, cross-platform mobile ecosystems with smooth UI/UX interactions and high-performance state management, backed by solid enterprise development experience gained at Care Health Insurance MNC.",
    img: "images/team/img6.png",
    expertise: "Care Health Insurance MNC",
    highlight: "Enterprise Mobile App Architect"
  },
    {
    name: "Shubham Rai",
    role: "Full-Stack AI Developer & Lead Manager",
    badge: "Developer",
    badgeColor: "oklch(0.75 0.18 65)",
    category: "Core Engineering",
    tags: ["MERN Stack", "Next.js", "DevOps", "Cloud Infrastructure"],
    bio: "Managing complex product lifecycles, full-stack enterprise applications, and cloud-native serverless deployments. Expert at streamlining modern framework tooling to deliver seamless, ultra-fast production platforms for global clients.",
    img: "images/team/img3.jpg",
    expertise: "3+ Years",
    highlight: "Engineering Operations & Full-Stack Lead"
  },
    {
      name: "Harshita Yadav",
      role: "WordPress & WooCommerce Expert",
      badge: "Regional Lead",
      badgeColor: "oklch(0.72 0.18 210)",
      category: "Regional Operations",
      tags: ["WordPress", "WooCommerce", "Operations", "Client Growth"],
      bio: "Leading regional operations in Kushinagar while delivering scalable WordPress and WooCommerce solutions. Focused on client onboarding, practical digital operations, and reliable growth-focused implementations.",
      img: "images/team/kushinagar.png",
      expertise: "Regional Operations",
      highlight: "WordPress, WooCommerce & Regional Growth Lead"
    },
];

export default function Team({ showCta = true }) {
  return (
    <section id="team" className="brand-surface-alt brand-divider relative overflow-hidden border-y py-16 sm:py-20 lg:py-24">
      {/* Background Decorative Grids */}
      <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        
        {/* Section Header */}
        <SectionHeader
          eyebrow="Leadership & Collective Expertise"
          title="Meet the Minds Driving"
          accent="TechVers Innovation"
          description="A multidisciplinary collective of visionary strategists, software architects, security experts, and creative directors united to build world-class digital futures."
        />


        {/* Team Grid */}
        <div className="mx-auto mt-10 grid gap-4 sm:mt-14 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
          {team.map((m, i) => {
            const tint = m.badgeColor.replace(")", " / 0.15)");
            return (
              <motion.article
                key={m.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: i * 0.08 }}
                whileHover={{ y: -6 }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/15 bg-card/40 backdrop-blur-md transition-all duration-300 hover:border-white/30 shadow-xl"
              >
                {/* Top Accent Gradient Bar */}
                <div
                  className="absolute inset-x-0 top-0 h-[3px] z-10"
                  style={{ background: `linear-gradient(90deg, transparent, ${m.badgeColor}, transparent)` }}
                />

                <div>
                  {/* Image Container with Proper Top Framing */}
                  <div className="relative aspect-[4/4.5] overflow-hidden bg-muted/20">
                    <img
                      src={m.img}
                      alt={m.name}
                      loading="lazy"
                      className="h-full w-full object-cover grayscale-0 transition-all duration-700 group-hover:scale-105 md:grayscale md:group-hover:grayscale-0"
                      style={m.img.includes("img2.jpeg") ? { objectPosition: "50% 18%" } : { objectPosition: "50% 0%" }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />

                    {/* Role Badge */}
                    <span
                      className="absolute left-4 top-4 rounded-md px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-white shadow-md"
                      style={{ background: m.badgeColor }}
                    >
                      {m.badge}
                    </span>

                    {/* Category Tag Top Right */}
                    <span className="absolute right-4 top-4 rounded-md px-2.5 py-1 bg-black/40 backdrop-blur-md font-mono text-[9px] uppercase tracking-wider text-white/80 border border-white/10">
                      {m.category}
                    </span>

                    {/* Name & Role Overlay */}
                    <div className="absolute inset-x-0 bottom-0 p-5">
                      <h3 className="font-display text-2xl font-bold text-white drop-shadow-md">{m.name}</h3>
                      <div className="mt-0.5 font-mono text-[11px] uppercase tracking-wider text-white/80 font-semibold">{m.role}</div>
                    </div>
                  </div>

                  {/* Body Content / Structured Bio */}
                  <div className="p-6">
                    {/* Professional Highlight Text */}
                    <div className="mb-3 inline-flex items-center gap-1.5 text-[11px] font-mono text-cyan-400 bg-cyan-500/10 px-2.5 py-1 rounded-md border border-cyan-500/20">
                      <Sparkles size={12} />
                      <span>{m.highlight}</span>
                    </div>

                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {m.bio}
                    </p>

                    {/* Skill Tags */}
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {m.tags.map((t) => (
                        <span
                          key={t}
                          className="rounded-md px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider font-medium"
                          style={{ background: tint, color: m.badgeColor }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer with Experience Metric */}
                <div className="px-6 pb-6 pt-4 border-t border-white/5 flex items-center justify-between text-xs text-muted-foreground">
                  <div className="inline-flex items-center gap-2 font-medium">
                    <Briefcase size={14} className="text-cyan-400 shrink-0" />
                    <span>Experience: <strong className="text-foreground">{m.expertise}</strong></span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {showCta ? <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-24 rounded-3xl border border-white/15 bg-gradient-to-r from-card/60 via-card/30 to-card/60 p-8 sm:p-12 backdrop-blur-xl text-center relative overflow-hidden shadow-2xl"
        >
          <div className="absolute inset-0 bg-grid opacity-10 pointer-events-none" />
          <div className="relative z-10 max-w-2xl mx-auto">
            <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              Want to Build Something Exceptional With Us?
            </h3>
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
              Whether you need enterprise-grade web development, custom AI implementation, robust cybersecurity audits, or high-impact digital content—our team is ready to scale your business.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <a
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg transition-all hover:opacity-90 hover:scale-105"
              >
                <span>Let's Discuss Your Project</span>
                <ArrowRight size={16} />
              </a>
              <a
                href="/work"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-6 py-3.5 text-sm font-medium text-foreground transition-all hover:bg-white/10 hover:border-white/30"
              >
                <span>View Our Case Studies</span>
              </a>
            </div>
          </div>
        </motion.div> : (
          <div className="mt-7 flex justify-center sm:mt-9">
            <Link to="/team" className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/12 bg-white/[0.025] px-5 text-sm font-semibold text-foreground transition-colors hover:border-cyan/30 hover:text-cyan">
              Meet the full team <ArrowRight size={15} />
            </Link>
          </div>
        )}

      </div>
    </section>
  );
}
