import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  Check,
  CheckCircle2,
  MessageCircle,
  MoveUpRight,
} from "lucide-react";
import { Link, useParams } from "react-router-dom";
import services from "../data/services";
import Seo from "../components/Seo";

const whatsappUrl =
  "https://wa.me/919682780369?text=Hello%20TechVers%2C%20I%20want%20to%20discuss%20a%20project.";

const steps = [
  {
    number: "01",
    title: "Discover",
    text: "We understand your audience, workflows, constraints and the outcome that matters most.",
  },
  {
    number: "02",
    title: "Design",
    text: "We turn the opportunity into clear user journeys, a useful experience and a practical plan.",
  },
  {
    number: "03",
    title: "Build",
    text: "We deliver in focused increments, with regular reviews, testing and visible progress.",
  },
  {
    number: "04",
    title: "Improve",
    text: "We launch thoughtfully, learn from real use and keep improving what matters.",
  },
];

const revealDirections = [
  { y: 18 },
  { x: -22 },
  { scale: 0.94 },
  { x: 22 },
  { y: -18 },
  { rotate: -2, y: 12 },
  { rotate: 2, y: 12 },
  { x: -16, y: 8 },
  { x: 16, y: 8 },
  { scale: 0.92, y: 8 },
  { y: 24 },
  { x: -12, y: -12 },
  { x: 12, y: -12 },
  { rotate: -3, scale: 0.96 },
];

const serviceVisualMotion = {
  "web-development": {
    ring: { rotate: [0, 360] },
    icon: { y: [0, -7, 0] },
    ringDuration: 34,
    iconDuration: 4.2,
    haloDuration: 5.5,
  },
  "mobile-app-development": {
    ring: { rotate: [0, -360] },
    icon: { y: [0, -10, 0], rotate: [-4, 4, -4] },
    ringDuration: 42,
    iconDuration: 4.6,
    haloDuration: 6,
  },
  "software-development": {
    ring: { scale: [1, 1.08, 1] },
    icon: { scale: [1, 1.08, 1] },
    ringDuration: 5.5,
    iconDuration: 3.8,
    haloDuration: 5,
    ringEase: "easeInOut",
  },
  "social-media-marketing": {
    ring: { rotate: [0, 180, 360] },
    icon: { x: [0, 7, 0], y: [0, -5, 0] },
    ringDuration: 28,
    iconDuration: 4.4,
    haloDuration: 5.8,
  },
  "meta-ads": {
    ring: { rotate: [0, -360], scale: [1, 1.05, 1] },
    icon: { scale: [1, 1.12, 1] },
    ringDuration: 32,
    iconDuration: 3.6,
    haloDuration: 4.8,
    ringEase: "easeInOut",
  },
  "video-editing": {
    ring: { rotate: [0, 360] },
    icon: { x: [-8, 8, -8], rotate: [-2, 2, -2] },
    ringDuration: 40,
    iconDuration: 3.4,
    haloDuration: 5.2,
  },
  "ai-solutions": {
    ring: { scale: [0.94, 1.1, 0.94], rotate: [0, 180, 360] },
    icon: { scale: [1, 1.1, 1], rotate: [0, 5, 0] },
    ringDuration: 7,
    iconDuration: 4.2,
    haloDuration: 4.5,
    ringEase: "easeInOut",
  },
  "whatsapp-integration": {
    ring: { scale: [1, 1.07, 1] },
    icon: { y: [0, -12, 0] },
    ringDuration: 6,
    iconDuration: 3.2,
    haloDuration: 4.8,
    ringEase: "easeInOut",
  },
  "business-automation": {
    ring: { rotate: [0, -360] },
    icon: { x: [-6, 6, -6] },
    ringDuration: 24,
    iconDuration: 4.8,
    haloDuration: 6.2,
  },
  "ai-chatbots": {
    ring: { opacity: [0.35, 0.9, 0.35] },
    icon: { scale: [1, 1.06, 1], opacity: [1, 0.78, 1] },
    ringDuration: 4.2,
    iconDuration: 2.8,
    haloDuration: 3.8,
    ringEase: "easeInOut",
  },
  "website-maintenance": {
    ring: { scale: [1, 1.035, 1], rotate: [0, 0, 8, 0] },
    icon: { rotate: [0, 0, 5, 0] },
    ringDuration: 6.5,
    iconDuration: 5,
    haloDuration: 5.6,
    ringEase: "easeInOut",
  },
  "seo-digital-marketing": {
    ring: { rotate: [0, 360] },
    icon: { scale: [1, 1.07, 1] },
    ringDuration: 12,
    iconDuration: 4.5,
    haloDuration: 5,
  },
  "ecommerce-development": {
    ring: { rotate: [0, -360] },
    icon: { x: [0, 5, 0], y: [0, -8, 0] },
    ringDuration: 36,
    iconDuration: 3.8,
    haloDuration: 5.4,
  },
  "branding-graphic-design": {
    ring: { rotate: [0, 90, 180, 270, 360] },
    icon: { rotate: [0, -6, 6, 0], scale: [1, 1.04, 1] },
    ringDuration: 46,
    iconDuration: 4.8,
    haloDuration: 6.4,
  },
};

function revealProps(reduceMotion, delay = 0, direction = 0) {
  const offset = revealDirections[direction % revealDirections.length];

  return {
    initial: reduceMotion ? false : { opacity: 0, ...offset },
    whileInView: { opacity: 1, x: 0, y: 0, scale: 1, rotate: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: { duration: 0.45, delay, ease: "easeOut" },
  };
}

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const service = services.find((item) => item.slug === slug);
  const reduceMotion = useReducedMotion();

  if (!service) {
    return (
      <main className="grid min-h-[70vh] place-items-center px-5 pt-24 text-center">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-cyan">
            Service not found
          </p>
          <h1 className="mt-4 font-display text-3xl font-bold">
            Let’s find the right service.
          </h1>
          <Link
            to="/services"
            className="btn-cyan mt-7 inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold"
          >
            Browse all services <ArrowRight size={16} />
          </Link>
        </div>
      </main>
    );
  }

  const Icon = service.icon;
  const serviceIndex = services.findIndex((item) => item.slug === service.slug);
  const visualMotion =
    serviceVisualMotion[service.slug] || serviceVisualMotion["web-development"];
  const relatedServices = service.relatedSlugs
    .map((relatedSlug) => services.find((item) => item.slug === relatedSlug))
    .filter(Boolean);

  return (
    <main className="relative overflow-hidden">
      <Seo
        title={`${service.navLabel} Services | TechVers`}
        description={service.intro}
        canonical={`https://techvers.in/services/${service.slug}`}
      />
      <section className="relative isolate overflow-hidden border-b border-white/10">
        <div className="bg-grid pointer-events-none absolute inset-0 opacity-20" />
        <div className="pointer-events-none absolute -right-36 top-16 h-96 w-96 rounded-full bg-cyan/10 blur-[120px]" />
        <div className="pointer-events-none absolute -left-36 bottom-0 h-80 w-80 rounded-full bg-blue-500/10 blur-[110px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 pb-16 pt-16 sm:gap-14 sm:px-8 sm:pb-24 sm:pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-10 lg:pb-28 lg:pt-24">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
          >
            <div className="mb-8 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
              <Link className="transition-colors hover:text-cyan" to="/services">
                Services
              </Link>
              <span className="text-white/25">/</span>
              <span className="text-cyan">{service.navLabel}</span>
            </div>

            <p className="inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-cyan">
              <span className="h-px w-8 bg-cyan" />
              {service.eyebrow}
            </p>
            <h1 className="mt-6 max-w-3xl font-display text-4xl font-bold leading-[1.04] tracking-tight sm:text-5xl lg:text-6xl">
              {service.title}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {service.intro}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/contact#contact"
                className="btn-cyan inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold transition-transform hover:-translate-y-0.5 sm:w-auto"
              >
                Discuss your project <ArrowRight size={16} />
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-6 py-3.5 text-sm font-bold transition-colors hover:border-white/30 hover:bg-white/[0.06] sm:w-auto"
              >
                <MessageCircle size={16} /> WhatsApp us
              </a>
            </div>

            <a
              href="#service-overview"
              className="mt-10 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:text-cyan"
            >
              Explore the service <ArrowDown size={13} />
            </a>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, scale: 0.96, x: 14 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: "easeOut" }}
            className="relative mx-auto w-full max-w-xl lg:ml-auto"
          >
            <div className="absolute -inset-5 rounded-[2rem] bg-cyan/5 blur-2xl" />
            <div className="relative overflow-hidden rounded-[1.6rem] border border-white/10 bg-[linear-gradient(145deg,oklch(0.20_0.045_255/0.92),oklch(0.14_0.04_255/0.96))] p-5 shadow-[0_35px_100px_-40px_rgba(0,0,0,0.9)] sm:p-7">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-cyan shadow-[0_0_14px_var(--cyan)]" />
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                    TechVers / Service overview
                  </span>
                </div>
                <span className="font-mono text-[10px] text-white/35">01—04</span>
              </div>

              <div className="relative mt-6 flex min-h-64 items-center justify-center overflow-hidden rounded-2xl border border-white/[0.07] bg-black/10">
                <motion.div
                  className="absolute h-56 w-56 rounded-full border border-dashed border-cyan/[0.18]"
                  animate={reduceMotion ? undefined : visualMotion.ring}
                  transition={{
                    duration: visualMotion.ringDuration,
                    repeat: Infinity,
                    ease: visualMotion.ringEase || "linear",
                  }}
                />
                <div className="absolute h-40 w-40 rounded-full border border-white/[0.08]" />
                <div className="absolute h-24 w-24 rounded-full border border-white/[0.1]" />
                <motion.div
                  className="absolute h-52 w-52 rounded-full opacity-20 blur-3xl"
                  animate={reduceMotion ? undefined : {
                    opacity: [0.12, 0.26, 0.12],
                    scale: [0.92, 1.08, 0.92],
                  }}
                  transition={{
                    duration: visualMotion.haloDuration,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  style={{ backgroundColor: service.color }}
                />
                <motion.div
                  animate={reduceMotion ? undefined : visualMotion.icon}
                  transition={{
                    duration: visualMotion.iconDuration,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="relative grid h-24 w-24 place-items-center rounded-3xl border border-white/15 bg-background/80 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.8)] backdrop-blur"
                  style={{ color: service.color }}
                >
                  <Icon size={42} strokeWidth={1.4} />
                  <span className="absolute -right-2 -top-2 grid h-7 w-7 place-items-center rounded-full border border-cyan/30 bg-background text-cyan">
                    <Check size={14} />
                  </span>
                </motion.div>
                <span className="absolute left-4 top-5 rounded-full border border-white/10 bg-background/80 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-muted-foreground sm:left-8 sm:top-8">
                  Strategy
                </span>
                <span className="absolute bottom-5 left-5 rounded-full border border-white/10 bg-background/80 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-muted-foreground sm:bottom-8 sm:left-9">
                  Experience
                </span>
                <span className="absolute right-4 top-10 rounded-full border border-white/10 bg-background/80 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-muted-foreground sm:right-8">
                  Technology
                </span>
                <span className="absolute bottom-6 right-5 rounded-full border border-white/10 bg-background/80 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-muted-foreground sm:bottom-8 sm:right-10">
                  Delivery
                </span>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-2">
                {service.tags.slice(0, 3).map((tag) => (
                  <div
                    key={tag}
                    className="truncate rounded-lg border border-white/[0.08] bg-white/[0.025] px-3 py-2.5 text-center font-mono text-[9px] uppercase tracking-[0.08em] text-muted-foreground"
                  >
                    {tag}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="service-overview" className="border-b border-white/10 bg-white/[0.02]">
        <div className="mx-auto grid max-w-7xl gap-5 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[0.72fr_1.28fr] lg:px-10 lg:py-24">
          <motion.article
            {...revealProps(reduceMotion, 0, serviceIndex)}
            className="rounded-2xl border border-white/10 bg-card/45 p-7 sm:p-9"
          >
            <div
              className="grid h-14 w-14 place-items-center rounded-2xl border border-white/10 bg-white/[0.04]"
              style={{ color: service.color }}
            >
              <Icon size={26} strokeWidth={1.6} />
            </div>
            <p className="mt-7 font-mono text-[10px] uppercase tracking-[0.16em] text-cyan">
              Built around your goals
            </p>
            <h2 className="mt-3 font-display text-2xl font-bold sm:text-3xl">
              A considered approach. A useful outcome.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              {service.process}
            </p>
          </motion.article>

          <motion.article
            {...revealProps(reduceMotion, 0.1, serviceIndex + 1)}
            className="rounded-2xl border border-white/10 bg-card/45 p-7 sm:p-9"
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-cyan">
                  What we can deliver
                </p>
                <h2 className="mt-3 font-display text-2xl font-bold sm:text-3xl">
                  Delivery scope
                </h2>
              </div>
              <span className="hidden font-mono text-xs text-muted-foreground sm:block">
                01—{String(service.deliverables.length).padStart(2, "0")}
              </span>
            </div>
            <div className="mt-7 grid gap-x-8 gap-y-5 sm:grid-cols-2">
              {service.deliverables.map((item, index) => (
                <motion.div
                  key={item}
                  {...revealProps(reduceMotion, index * 0.04, serviceIndex + index + 2)}
                  className="flex items-start gap-3"
                >
                  <span className="mt-0.5 font-mono text-[10px] text-cyan/70">
                    0{index + 1}
                  </span>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {item}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.article>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <motion.div {...revealProps(reduceMotion, 0, serviceIndex + 3)}>
            <p className="inline-flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-cyan">
              <span className="h-px w-8 bg-cyan" /> Tools with a purpose
            </p>
            <h2 className="mt-5 font-display text-3xl font-bold leading-tight sm:text-4xl">
              The right stack for your context.
            </h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Good technology choices support the people using the product and
              the team maintaining it. We select tools to fit your goals,
              integrations and roadmap.
            </p>
          </motion.div>
          <div className="flex content-start flex-wrap gap-3">
            {service.stack.map((tool, index) => (
              <motion.span
                key={tool}
                {...revealProps(reduceMotion, index * 0.04, serviceIndex + index + 4)}
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.035] px-4 py-3 font-mono text-xs text-muted-foreground transition-colors hover:border-cyan/30 hover:text-foreground"
              >
                <CheckCircle2 className="h-4 w-4 text-cyan" />
                {tool}
              </motion.span>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.02]">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24 lg:px-10">
          <motion.div {...revealProps(reduceMotion, 0, serviceIndex + 5)} className="max-w-2xl">
            <p className="inline-flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-cyan">
              <span className="h-px w-8 bg-cyan" /> How we work
            </p>
            <h2 className="mt-5 font-display text-3xl font-bold sm:text-4xl">
              Clear steps. Useful progress.
            </h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              A straightforward delivery rhythm makes decisions visible and
              helps move your project from an initial idea to a result your
              team can confidently use.
            </p>
          </motion.div>
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
            {steps.map((step, index) => (
              <motion.article
                key={step.number}
                {...revealProps(reduceMotion, index * 0.07, serviceIndex + index + 6)}
                className="group rounded-2xl border border-white/10 bg-card/40 p-6 transition-colors hover:border-cyan/30"
              >
                <span className="font-mono text-xs text-cyan">{step.number}</span>
                <h3 className="mt-8 font-display text-xl font-bold">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {step.text}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24 lg:px-10">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <motion.div {...revealProps(reduceMotion, 0, serviceIndex + 7)}>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-cyan">
              Explore more
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">
              More ways we can help.
            </h2>
          </motion.div>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground transition-colors hover:text-cyan"
          >
            View all services <MoveUpRight size={15} />
          </Link>
        </div>
        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          {relatedServices.map((related, index) => {
            const RelatedIcon = related.icon;
            return (
              <motion.div
                key={related.slug}
                {...revealProps(reduceMotion, index * 0.07, serviceIndex + index + 8)}
              >
                <Link
                  to={`/services/${related.slug}`}
                  className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-card/35 p-5 transition-colors hover:border-cyan/30 hover:bg-card/70"
                >
                  <span
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[0.04]"
                    style={{ color: related.color }}
                  >
                    <RelatedIcon size={20} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-display font-semibold">
                      {related.navLabel}
                    </span>
                    <span className="mt-1 block truncate text-xs text-muted-foreground">
                      {related.eyebrow}
                    </span>
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-cyan" />
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>

      <motion.section
        {...revealProps(reduceMotion, 0, serviceIndex + 9)}
        className="relative overflow-hidden border-t border-white/10 bg-white/[0.02] px-5 py-16 text-center sm:px-8 sm:py-24 lg:px-10"
      >
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan/10 blur-[110px]" />
        <motion.div {...revealProps(reduceMotion, 0.08, serviceIndex + 10)} className="relative mx-auto max-w-3xl">
          <span className="chip">Your next step</span>
          <h2 className="mt-6 font-display text-3xl font-bold sm:text-5xl">
            Ready to make this happen?
          </h2>
          <p className="mx-auto mt-5 max-w-xl leading-relaxed text-muted-foreground">
            Tell us what you are working toward. We’ll help you figure out a
            clear, practical next step.
          </p>
          <Link
            to="/contact#contact"
            className="btn-cyan mt-8 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold sm:w-auto"
          >
            Start a conversation <ArrowRight size={16} />
          </Link>
        </motion.div>
      </motion.section>
    </main>
  );
}
