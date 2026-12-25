import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  MoveUpRight,
} from "lucide-react";
import { Link, useParams } from "react-router-dom";
import services from "../data/services";
import serviceEditorial from "../data/serviceEditorial";
import serviceGroups from "../data/serviceGroups";
import Seo from "../components/Seo";
import ServiceIllustration from "../components/services/ServiceIllustration";
import ServiceHeroArtwork from "../components/services/ServiceHeroArtwork";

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
  "web-development": { iconDuration: 4.2 },
  "mobile-app-development": { iconDuration: 4.6 },
  "software-development": { iconDuration: 3.8 },
  "social-media-marketing": { iconDuration: 4.4 },
  "meta-ads": { iconDuration: 3.6 },
  "video-editing": { iconDuration: 3.4 },
  "ai-solutions": { iconDuration: 4.2 },
  "whatsapp-integration": { iconDuration: 3.2 },
  "business-automation": { iconDuration: 4.8 },
  "ai-chatbots": { iconDuration: 2.8 },
  "website-maintenance": { iconDuration: 5 },
  "seo-digital-marketing": { iconDuration: 4.5 },
  "ecommerce-development": { iconDuration: 3.8 },
  "branding-graphic-design": { iconDuration: 4.8 },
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
  const editorial = serviceEditorial[service.slug];
  const serviceGroup = serviceGroups.find((group) => group.slugs.includes(service.slug));
  const illustrationKind = serviceGroup?.id === "ai-automation"
    ? "ai"
    : serviceGroup?.id === "digital-growth"
      ? "growth"
      : "product";
  const serviceIndex = services.findIndex((item) => item.slug === service.slug);
  const visualMotion =
    serviceVisualMotion[service.slug] || serviceVisualMotion["web-development"];
  const relatedServices = service.relatedSlugs
    .map((relatedSlug) => services.find((item) => item.slug === relatedSlug))
    .filter(Boolean);

  return (
    <main className="relative overflow-hidden">
      <Seo
        title={editorial.seoTitle}
        description={editorial.seoDescription}
        canonical={`https://techvers.in/services/${service.slug}`}
      />
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: service.navLabel,
          serviceType: service.eyebrow,
          description: editorial.seoDescription,
          url: `https://techvers.in/services/${service.slug}`,
          provider: {
            "@type": "Organization",
            name: "TechVers",
            url: "https://techvers.in",
          },
          areaServed: "Worldwide",
        })}
      </script>
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://techvers.in/" },
            { "@type": "ListItem", position: 2, name: "Services", item: "https://techvers.in/services" },
            { "@type": "ListItem", position: 3, name: service.navLabel, item: `https://techvers.in/services/${service.slug}` },
          ],
        })}
      </script>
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
            <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
              <Link className="transition-colors hover:text-cyan" to="/services">
                Services
              </Link>
              <span className="text-white/25">/</span>
              <span className="text-cyan">{service.navLabel}</span>
            </nav>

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

          <ServiceHeroArtwork service={service} serviceIndex={serviceIndex} visualMotion={visualMotion} />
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

      <section className="border-b border-white/10 bg-[linear-gradient(145deg,oklch(0.16_0.04_258/0.7),oklch(0.12_0.035_258/0.75))]">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-14 sm:px-8 sm:py-18 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-14 lg:px-10 lg:py-20">
          <motion.div
            {...revealProps(reduceMotion, 0, serviceIndex + 2)}
            className="max-w-xl"
          >
            <p className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-cyan">
              <span className="h-px w-6 bg-cyan" /> A practical example
            </p>
            <h2 className="mt-4 font-display text-2xl font-bold sm:text-3xl">
              What this service can look like.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {editorial.example}
            </p>
            <p className="mt-4 text-[11px] leading-relaxed text-muted-foreground/75">
              This is an illustrative scenario to show how the service could fit a real business workflow.
            </p>
          </motion.div>

          <div className="grid gap-3 sm:grid-cols-[0.85fr_1.15fr]">
            <ServiceIllustration
              service={service}
              color={service.color}
              kind={illustrationKind}
              index={serviceIndex}
            />
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-background/55 p-4 sm:p-5">
              <div className="absolute inset-x-0 top-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${service.color}, transparent)` }} />
              <div className="flex items-center justify-between gap-3 border-b border-white/[0.07] pb-3">
                <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">Example workflow</span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.1em]" style={{ color: service.color }}>
                  <span className="pulse-dot h-1.5 w-1.5 rounded-full" style={{ backgroundColor: service.color }} />
                  {service.navLabel}
                </span>
              </div>
              <div className="relative mt-4 grid gap-2">
                {editorial.exampleSteps.map((step, index) => (
                  <motion.div
                    key={step}
                    {...revealProps(reduceMotion, index * 0.05, serviceIndex + index + 3)}
                    className="relative flex min-h-11 items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] px-3 py-2.5 sm:pl-4"
                  >
                    <span className="relative z-10 grid h-7 w-7 shrink-0 place-items-center rounded-lg border border-white/10 bg-background font-mono text-[8px]" style={{ color: service.color }}>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[11px] font-medium leading-snug text-foreground/85">{step}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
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
