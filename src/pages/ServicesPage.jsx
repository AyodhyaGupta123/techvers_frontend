import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Lightbulb,
} from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";
import PageHero from "../components/layout/PageHero";
import Seo from "../components/Seo";
import serviceEditorial from "../data/serviceEditorial";
import serviceGroups from "../data/serviceGroups";
import services from "../data/services";
import ServiceIllustration from "../components/services/ServiceIllustration";
import { ServiceCatalogVisual } from "../components/visuals/PageStoryVisuals";

function ServiceGuideCard({ service, group, index }) {
  const Icon = service.icon;
  const kind = group.id === "ai-automation" ? "ai" : group.id === "digital-growth" ? "growth" : "product";
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: reduceMotion ? 0.15 : 0.45, delay: reduceMotion ? 0 : (index % 2) * 0.06 }}
      className="glossy-card group grid gap-4 rounded-2xl p-4 sm:gap-5 sm:p-5 lg:grid-cols-[1fr_11rem] lg:gap-4"
    >
      <div className="flex min-w-0 flex-col">
        <div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.13em]">
          <span className="grid h-7 w-7 place-items-center rounded-lg border border-white/[0.08] bg-white/[0.025]" style={{ color: service.color }}><Icon size={14} /></span>
          <span className="truncate text-muted-foreground">{service.eyebrow}</span>
        </div>
        <h3 className="mt-3 font-display text-xl font-semibold leading-tight tracking-[-0.025em] sm:text-2xl">{service.navLabel}</h3>
        <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-[13px]">{service.intro}</p>

        <div className="mt-4 rounded-xl border border-white/[0.07] bg-white/[0.025] p-3 sm:p-3.5">
          <p className="flex items-center gap-2 font-mono text-[8px] font-semibold uppercase tracking-[0.14em] text-cyan sm:text-[9px]"><Lightbulb size={12} /> Example use</p>
          <p className="mt-1.5 text-[11px] leading-relaxed text-foreground/75 sm:text-xs">{serviceEditorial[service.slug]?.example}</p>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {service.tags.map((tag) => (
            <span key={tag} className="rounded-md border border-white/[0.07] bg-white/[0.02] px-2 py-1 font-mono text-[8px] uppercase tracking-[0.05em] text-muted-foreground">{tag}</span>
          ))}
        </div>

        <Link to={`/services/${service.slug}`} className="mt-auto inline-flex min-h-10 items-center gap-2 pt-3 text-xs font-semibold text-foreground/80 transition-colors hover:text-cyan">
          Full service breakdown <ArrowUpRight size={14} />
        </Link>
      </div>

      <ServiceIllustration service={service} color={group.color} kind={kind} index={index} />
    </motion.article>
  );
}

function ServiceCategory({ group, index }) {
  const Icon = group.icon;
  const reduceMotion = useReducedMotion();
  const groupServices = group.slugs
    .map((slug) => services.find((service) => service.slug === slug))
    .filter(Boolean);

  return (
    <section id={group.id} className="scroll-mt-28 border-t border-white/[0.08] pt-10 sm:pt-14">
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: reduceMotion ? 0.15 : 0.4 }}
        className="mb-6 flex flex-col gap-3 sm:mb-8 sm:flex-row sm:items-end sm:justify-between"
      >
        <div>
          <p className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.17em]" style={{ color: group.color }}>
            <Icon size={13} /> Discipline {group.number}
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight sm:text-3xl">{group.title}</h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">{group.description}</p>
        </div>
        <span className="w-fit rounded-full border border-white/[0.08] bg-white/[0.025] px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.1em] text-muted-foreground">
          {String(groupServices.length).padStart(2, "0")} services
        </span>
      </motion.div>

      <div className="grid items-stretch gap-3 xl:grid-cols-2 xl:gap-4">
        {groupServices.map((service, serviceIndex) => (
          <ServiceGuideCard
            key={service.slug}
            service={service}
            group={group}
            index={index * 5 + serviceIndex}
          />
        ))}
      </div>
    </section>
  );
}

export default function ServicesPage() {
  const { categoryId } = useParams();
  const selectedGroup = serviceGroups.find((group) => group.id === categoryId);
  const displayedGroups = selectedGroup ? [selectedGroup] : serviceGroups;
  const totalServices = serviceGroups.reduce((total, group) => total + group.slugs.length, 0);
  const displayedServices = displayedGroups
    .flatMap((group) => group.slugs)
    .map((slug) => services.find((service) => service.slug === slug))
    .filter(Boolean);

  if (categoryId && !selectedGroup) return <Navigate to="/services" replace />;

  return (
    <main>
      <Seo
        title={selectedGroup ? `${selectedGroup.title} Services | TechVers` : "Our Services | Software, AI & Digital Growth | TechVers"}
        description={selectedGroup ? `${selectedGroup.description} Explore ${selectedGroup.slugs.length} related services, practical examples and delivery details from TechVers.` : "Explore TechVers services across product engineering, AI and automation, and digital growth. See practical examples and how each service can help your business."}
        canonical={`https://techvers.in/services${selectedGroup ? `/category/${selectedGroup.id}` : ""}`}
      />
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: selectedGroup ? selectedGroup.title : "TechVers services",
          numberOfItems: displayedServices.length,
          itemListElement: displayedServices.map((service, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: {
              "@type": "Service",
              name: service.navLabel,
              description: serviceEditorial[service.slug]?.seoDescription || service.intro,
              url: `https://techvers.in/services/${service.slug}`,
            },
          })),
        })}
      </script>
      <PageHero
        eyebrow={selectedGroup ? `Service category / ${selectedGroup.number}` : "Services & capabilities"}
        title={selectedGroup ? selectedGroup.title : "The right expertise for what you want to build."}
        description={selectedGroup ? `${selectedGroup.description} Explore ${selectedGroup.slugs.length} related services, each with a practical example, animated graphic and dedicated details.` : `Explore ${totalServices} services across product engineering, AI and automation, and digital growth. Each includes a practical example so you can see where it fits.`}
        visualContent={<ServiceCatalogVisual groups={serviceGroups} group={selectedGroup} services={displayedServices} totalServices={totalServices} />}
      >
        <Link to="/contact#contact" className="btn-cyan inline-flex min-h-11 items-center gap-2 rounded-lg px-5 text-sm font-bold">
          Discuss a project <ArrowRight size={15} />
        </Link>
        <a href="#service-guide" className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/15 px-5 text-sm font-semibold transition-colors hover:border-cyan/40 hover:text-cyan">
          Browse services <ArrowDown size={14} />
        </a>
      </PageHero>

      <div id="service-guide" className="brand-surface relative overflow-hidden py-8 sm:py-10">
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.08]" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          {selectedGroup ? (
            <Link to="/services" className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.025] px-3.5 py-2.5 text-xs font-semibold text-muted-foreground transition-colors hover:border-cyan/25 hover:text-cyan">
              <ArrowRight size={13} className="rotate-180" /> All service categories
            </Link>
          ) : (
            <nav aria-label="Service categories" className="grid gap-2 sm:grid-cols-3 sm:gap-3">
              {serviceGroups.map((group) => {
              const Icon = group.icon;
              return (
                <Link key={group.id} to={`/services/category/${group.id}`} className="group flex min-h-14 items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.025] px-3.5 py-2.5 transition-colors hover:border-white/15 hover:bg-white/[0.045] sm:px-4">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-white/[0.08] bg-black/10" style={{ color: group.color }}><Icon size={15} /></span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-xs font-semibold text-foreground">{group.title}</span>
                    <span className="mt-0.5 block font-mono text-[8px] uppercase tracking-[0.1em] text-muted-foreground">{String(group.slugs.length).padStart(2, "0")} services</span>
                  </span>
                  <ArrowDown size={13} className="shrink-0 -rotate-45 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan" />
                </Link>
              );
              })}
            </nav>
          )}

          <div className="mt-10 space-y-12 sm:mt-14 sm:space-y-16">
            {displayedGroups.map((group, index) => (
              <ServiceCategory key={group.id} group={group} index={index} />
            ))}
          </div>
        </div>
      </div>

      <section className="relative overflow-hidden border-t border-white/10 px-5 py-16 text-center sm:px-8 sm:py-20 lg:px-10">
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan/[0.08] blur-[110px]" />
        <div className="relative mx-auto max-w-3xl">
          <span className="chip">Your next step</span>
          <h2 className="mt-5 font-display text-3xl font-bold sm:text-4xl">{selectedGroup ? `Ready to discuss ${selectedGroup.title.toLowerCase()}?` : "Need help choosing a service?"}</h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Tell us what you are trying to solve. We can help you choose a practical place to start.
          </p>
          <Link to="/contact#contact" className="btn-cyan mt-6 inline-flex min-h-11 items-center gap-2 rounded-lg px-5 text-sm font-bold">
            Talk to our team <ArrowRight size={15} />
          </Link>
        </div>
      </section>
    </main>
  );
}
