import { ArrowRight, CheckCircle2, Code2, Layers3, MessageCircle, ShieldCheck, Sparkles, Wrench } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import PageHero from "../components/layout/PageHero";

const whatsappUrl = "https://wa.me/919682780369?text=Hello%20TechVers%2C%20I%20want%20to%20discuss%20a%20project.";

const serviceDetails = {
  "web-development": {
    eyebrow: "Web development",
    title: "Web platforms built to earn trust and scale with your business.",
    intro: "From a focused marketing site to a complex operations platform, we design and engineer fast, accessible web experiences that are ready for real users.",
    icon: Code2,
    color: "oklch(0.82 0.15 200)",
    stack: ["React", "Next.js", "Node.js", "Express.js", "MongoDB", "PostgreSQL", "Tailwind CSS"],
    deliverables: ["Responsive product and marketing interfaces", "Role-based dashboards and workflows", "REST API and database architecture", "SEO, analytics and production deployment"],
    process: "We align on users and outcomes first, map the product into clear flows, then ship in focused increments with a visible QA and launch checklist.",
  },
  "mobile-app-development": {
    eyebrow: "Mobile app development",
    title: "Mobile apps that feel natural, perform reliably and keep users coming back.",
    intro: "We build cross-platform and native-grade mobile experiences for customer journeys, internal teams and consumer products across iOS and Android.",
    icon: Layers3,
    color: "oklch(0.72 0.18 210)",
    stack: ["Flutter", "Dart", "React Native", "Firebase", "REST APIs", "Android", "iOS"],
    deliverables: ["User flows and mobile-first interface systems", "Authentication, notifications and payments", "Offline-aware data and API integration", "App Store and Play Store release support"],
    process: "We prototype the critical moments, validate the experience on real device sizes, and build a stable release pipeline around measurable product goals.",
  },
  "ai-solutions": {
    eyebrow: "AI solutions",
    title: "Useful AI systems connected to the work your team already does.",
    intro: "We turn promising AI capabilities into dependable business tools with clear guardrails, useful context and human-friendly workflows.",
    icon: Sparkles,
    color: "oklch(0.72 0.20 305)",
    stack: ["Python", "OpenAI", "LLM APIs", "RAG", "LangChain", "Vector Databases", "REST APIs"],
    deliverables: ["AI opportunity mapping and proof of concept", "Private knowledge search and RAG systems", "Structured extraction and summarisation workflows", "Evaluation, monitoring and human review loops"],
    process: "We start with a narrow, valuable use case, measure quality against real examples, and expand only when the system is useful, safe and operationally clear.",
  },
  "whatsapp-integration": {
    eyebrow: "WhatsApp integration",
    title: "Faster customer conversations through WhatsApp automation.",
    intro: "Connect lead capture, support and notifications to WhatsApp with thoughtful conversation flows that keep your team in control.",
    icon: MessageCircle,
    color: "oklch(0.78 0.17 155)",
    stack: ["WhatsApp Cloud API", "Node.js", "Twilio", "Webhooks", "CRM Sync", "Redis"],
    deliverables: ["Lead and support conversation flows", "Template messages and webhook handling", "CRM, payment and internal tool integrations", "Conversation analytics and escalation rules"],
    process: "We map the conversation states, protect opt-in and escalation paths, then test real edge cases before connecting the automation to production traffic.",
  },
  "business-automation": {
    eyebrow: "Business automation",
    title: "Less repetitive work. More time for decisions that matter.",
    intro: "We connect systems, remove manual handoffs and make operational work visible through reliable automation built around your actual processes.",
    icon: Wrench,
    color: "oklch(0.78 0.18 145)",
    stack: ["Node.js", "Python", "REST APIs", "Webhooks", "PostgreSQL", "Redis", "Cron Jobs"],
    deliverables: ["Process mapping and automation opportunities", "Data sync between business systems", "Approval, alert and reporting workflows", "Logs, retries and operational handover"],
    process: "We document the current process, identify high-confidence wins, automate with observable steps and leave your team with clear controls.",
  },
  "ai-chatbots": {
    eyebrow: "AI chatbots",
    title: "Conversational assistants that answer clearly and hand off intelligently.",
    intro: "Give customers and internal teams a helpful first response with AI assistants grounded in your content, connected to your systems and ready for human escalation.",
    icon: Sparkles,
    color: "oklch(0.74 0.18 35)",
    stack: ["GPT-4", "Claude", "Python", "RAG", "Vector Databases", "Node.js", "Analytics"],
    deliverables: ["Knowledge-grounded assistant experiences", "Lead qualification and support flows", "Human handoff and conversation history", "Quality evaluation and improvement dashboards"],
    process: "We curate the knowledge source, design the assistant's boundaries, evaluate real questions and improve the experience from measured conversations.",
  },
  "website-maintenance": {
    eyebrow: "Website maintenance",
    title: "A healthier website with fewer surprises after launch.",
    intro: "Keep your website secure, current and fast with a practical maintenance partnership that catches issues before they become business problems.",
    icon: ShieldCheck,
    color: "oklch(0.78 0.18 145)",
    stack: ["Performance Audits", "Security Updates", "SEO", "Analytics", "Monitoring", "Backups", "CI/CD"],
    deliverables: ["Security, dependency and content updates", "Performance and accessibility checks", "Monitoring, backups and incident response", "Monthly improvement recommendations"],
    process: "We establish a baseline, prioritise risk and performance, then maintain a predictable rhythm of checks, fixes and transparent reporting.",
  },
};

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const service = serviceDetails[slug] || serviceDetails["web-development"];
  const Icon = service.icon;
  const serviceImage = slug === "mobile-app-development" || slug === "whatsapp-integration" ? "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=80" : "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1200&q=80";
  const blueprint = [
    ["01", "Discover", "We understand your users, workflows, constraints and the outcome that matters most."],
    ["02", "Design", "We turn the opportunity into clear flows, a useful interface and an implementation-ready plan."],
    ["03", "Build", "We deliver in focused increments with regular reviews, testing and transparent progress."],
    ["04", "Improve", "We launch thoughtfully, observe the real experience and keep improving what matters."],
  ];

  return (
    <div className="relative overflow-hidden">
      <PageHero eyebrow={service.eyebrow} title={service.title} description={service.intro} image={serviceImage} imageAlt={`${service.eyebrow} project example`}>
        <Link to="/contact#contact" className="btn-cyan inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold">Book a Demo <ArrowRight size={16} /></Link>
        <a href={whatsappUrl} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 px-6 py-3.5 text-sm font-bold"><MessageCircle size={16} /> Ask on WhatsApp</a>
      </PageHero>

      <section className="border-y border-white/10 bg-white/[0.02] py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-5 px-5 sm:px-8 lg:grid-cols-[0.7fr_1.3fr] lg:px-10">
          <div className="rounded-2xl border border-white/10 bg-card/40 p-7 sm:p-9">
            <div className="grid h-14 w-14 place-items-center rounded-2xl" style={{ background: `${service.color.replace(")", " / 0.14)")}`, color: service.color }}><Icon size={27} /></div>
            <h2 className="mt-7 font-display text-2xl font-bold">What you get</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">A focused delivery partner from first conversation to production and beyond.</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-card/40 p-7 sm:p-9">
            <h2 className="font-display text-2xl font-bold">Delivery scope</h2>
            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              {service.deliverables.map((item) => <div key={item} className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />{item}</div>)}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div><span className="chip">Technology choices</span><h2 className="mt-6 font-display text-3xl font-bold sm:text-5xl">A stack selected for your context.</h2><p className="mt-5 leading-relaxed text-muted-foreground">{service.process}</p></div>
          <div className="flex flex-wrap content-start gap-3">{service.stack.map((tool) => <span key={tool} className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 font-mono text-xs text-muted-foreground"><CheckCircle2 className="h-4 w-4 text-cyan" />{tool}</span>)}</div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.02] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl"><span className="chip">How the engagement works</span><h2 className="mt-6 font-display text-3xl font-bold sm:text-5xl">Clear steps. Useful progress.</h2><p className="mt-5 leading-relaxed text-muted-foreground">A simple delivery rhythm keeps decisions visible and makes it easier to move from an initial idea to a product your team can confidently use.</p></div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{blueprint.map(([number, title, text]) => <article key={number} className="rounded-2xl border border-white/10 bg-card/40 p-6"><span className="font-mono text-xs text-cyan">{number}</span><h3 className="mt-5 font-display text-xl font-bold">{title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{text}</p></article>)}</div>
        </div>
      </section>

      <section className="border-t border-white/10 bg-white/[0.02] px-5 py-20 text-center sm:py-24">
        <span className="chip">Next step</span>
        <h2 className="mx-auto mt-6 max-w-3xl font-display text-3xl font-bold sm:text-5xl">Have a challenge this service can solve?</h2>
        <Link to="/contact#contact" className="btn-cyan mt-8 inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold">Book a Demo <ArrowRight size={16} /></Link>
      </section>
    </div>
  );
}
