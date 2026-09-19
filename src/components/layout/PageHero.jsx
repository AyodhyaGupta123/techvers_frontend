export default function PageHero({ eyebrow, title, description, image, imageAlt, imageFit = "cover", children }) {
  return (
    <section className="mx-auto grid max-w-7xl gap-10 px-5 pb-20 pt-4 sm:px-8 sm:pt-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16 lg:px-10 lg:pb-24 lg:pt-10">
      <div>
        <span className="chip">{eyebrow}</span>
        <h1 className="mt-7 max-w-4xl font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">{title}</h1>
        <p className="mt-7 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">{description}</p>
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </div>
      <div className="relative mx-auto w-full max-w-xl lg:ml-auto">
        <div className="absolute -inset-4 rounded-[2rem] bg-cyan/10 blur-3xl" />
        <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-card/40 p-2 shadow-2xl">
          <img src={image} alt={imageAlt} loading="eager" className={`aspect-[4/3] w-full rounded-xl bg-background object-${imageFit} object-center`} />
          <div className="pointer-events-none absolute inset-x-5 bottom-5 rounded-xl border border-white/15 bg-background/75 px-4 py-3 backdrop-blur-xl">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-cyan">TechVers delivery</span>
          </div>
        </div>
      </div>
    </section>
  );
}
