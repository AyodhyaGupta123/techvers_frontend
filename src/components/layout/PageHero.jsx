import { motion } from "framer-motion";
import CircularTechVisual from "../visuals/CircularTechVisual";

export default function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  imageFit = "cover",
  visual = "orbit",
  visualContent,
  children,
}) {
  const imageFitClass = imageFit === "contain" ? "object-contain" : "object-cover";

  return (
    <section className="brand-surface glossy-divider relative isolate overflow-hidden border-b">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-20" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 pb-14 pt-9 sm:px-8 sm:pb-20 sm:pt-12 lg:grid-cols-[1fr_0.9fr] lg:gap-16 lg:px-10 lg:pb-24 lg:pt-16">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
        >
          <p className="inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-cyan">
            <span className="h-px w-8 bg-cyan" /> {eyebrow}
          </p>
          <h1 className="mt-5 max-w-4xl font-display text-4xl font-bold leading-[1.04] text-foreground sm:text-5xl lg:text-6xl">{title}</h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">{description}</p>
          {children && <div className="mt-7 flex flex-wrap gap-3">{children}</div>}
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.98, x: 16 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.65, delay: 0.1, ease: "easeOut" }}
          className="relative mx-auto w-full max-w-xl lg:ml-auto"
        >
          {visualContent ? (
            visualContent
          ) : visual === "image" ? (
            <div className="relative overflow-hidden rounded-xl border border-white/10 bg-card/50 shadow-2xl">
              <img src={image} alt={imageAlt} loading="eager" fetchPriority="high" className={`aspect-4/3 w-full ${imageFitClass} object-center`} />
              <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-background/60 via-transparent to-transparent" />
              <div className="absolute inset-x-4 bottom-4 flex items-center gap-3 border-l-2 border-cyan bg-background/75 px-4 py-3 backdrop-blur-md sm:inset-x-5 sm:bottom-5">
                <span className="h-2 w-2 rounded-full bg-cyan shadow-[0_0_12px_var(--cyan)]" />
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-foreground">TechVers delivery</span>
              </div>
            </div>
          ) : (
            <CircularTechVisual />
          )}
        </motion.div>
      </div>
    </section>
  );
}
