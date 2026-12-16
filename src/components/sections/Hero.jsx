import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Award,
  Check,
  Code2,
  Clock,
  Layers3,
  Megaphone,
  MessageCircle,
  Smartphone,
  Sparkles,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";

const featuredServices = [
  { label: "Website development", slug: "web-development" },
  { label: "Mobile apps", slug: "mobile-app-development" },
  { label: "AI solutions", slug: "ai-solutions" },
  { label: "Social media", slug: "social-media-marketing" },
  { label: "Meta ads", slug: "meta-ads" },
  { label: "WhatsApp Business", slug: "whatsapp-integration" },
];

const stats = [
  { icon: Award, value: "50+", label: "Projects Delivered" },
  { icon: Code2, value: "10+", label: "Website Experts" },
  { icon: Users, value: "100+", label: "Smart Contracts" },
  { icon: Clock, value: "10+", label: "Years Experience" },
];

const orbitServices = [
  { icon: Code2, label: "Web", className: "left-0 top-[20%]" },
  { icon: Sparkles, label: "AI", className: "right-0 top-[27%]" },
  { icon: Smartphone, label: "Mobile", className: "bottom-[14%] left-[5%]" },
  { icon: Megaphone, label: "Growth", className: "bottom-[10%] right-[4%]" },
];

function HeroVisual({ reduceMotion }) {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto aspect-square w-full max-w-[500px]"
    >
      <div className="absolute inset-[8%] rounded-full bg-cyan/10 blur-[70px]" />
      <div className="bg-grid absolute inset-[8%] rounded-full opacity-25 [mask-image:radial-gradient(circle,black_25%,transparent_72%)]" />
      <motion.div
        className="absolute inset-[12%] rounded-full border border-cyan/15"
        animate={reduceMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 42, repeat: Infinity, ease: "linear" }}
      >
        <span className="absolute left-[13%] top-[20%] h-2 w-2 rounded-full bg-cyan shadow-[0_0_18px_var(--cyan)]" />
      </motion.div>
      <motion.div
        className="absolute inset-[21%] rounded-full border border-dashed border-white/10"
        animate={reduceMotion ? undefined : { rotate: -360 }}
        transition={{ duration: 56, repeat: Infinity, ease: "linear" }}
      />

      <div className="absolute inset-[24%] rounded-full border border-cyan/15 bg-cyan/[0.025] shadow-[inset_0_0_60px_oklch(0.82_0.15_200/0.06)]" />
      <motion.div
        className="absolute inset-[31%] grid place-items-center rounded-full border border-white/10 bg-[linear-gradient(145deg,oklch(0.22_0.055_250/0.96),oklch(0.13_0.04_255/0.96))] shadow-[0_25px_90px_-25px_oklch(0.65_0.20_250/0.45)]"
        animate={reduceMotion ? undefined : { y: [0, -8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="relative grid h-24 w-24 place-items-center rounded-[1.7rem] border border-cyan/25 bg-cyan/[0.08] text-cyan shadow-[0_0_55px_-15px_oklch(0.82_0.15_200/0.5)] sm:h-28 sm:w-28">
          <Layers3 size={48} strokeWidth={1.3} />
          <span className="absolute -right-2 -top-2 grid h-8 w-8 place-items-center rounded-full border border-cyan/30 bg-background text-cyan">
            <Check size={15} strokeWidth={2.5} />
          </span>
        </div>
        <div className="absolute bottom-[17%] flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground">
          <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-cyan" />
          Built for what&apos;s next
        </div>
      </motion.div>

      {orbitServices.map(({ icon: Icon, label, className }, index) => (
        <motion.div
          key={label}
          className={`absolute z-10 inline-flex items-center gap-2 rounded-xl border border-white/10 bg-background/85 px-3 py-2.5 shadow-[0_16px_40px_-18px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:px-4 ${className}`}
          animate={reduceMotion ? undefined : { y: [0, index % 2 ? 7 : -7, 0] }}
          transition={{
            duration: 4 + index * 0.6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: index * 0.25,
          }}
        >
          <Icon className="h-4 w-4 text-cyan" strokeWidth={1.8} />
          <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-foreground sm:text-[10px]">
            {label}
          </span>
        </motion.div>
      ))}

      <div className="absolute bottom-[28%] left-[28%] h-px w-[44%] rotate-[-35deg] bg-gradient-to-r from-transparent via-cyan/40 to-transparent" />
    </div>
  );
}

export default function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative isolate overflow-hidden bg-background">
      <div className="bg-grid absolute inset-0 opacity-45" />
      <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-background via-background/40 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-background to-transparent" />
      <motion.div
        className="sphere"
        style={{ width: 520, height: 520, left: "-12%", top: "4%" }}
        animate={reduceMotion ? undefined : { x: [0, 24, 0], y: [0, -18, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="sphere"
        style={{
          width: 480,
          height: 480,
          right: "-12%",
          bottom: "2%",
          background:
            "radial-gradient(circle at 30% 30%, oklch(0.82 0.15 200 / 0.3), transparent 70%)",
        }}
        animate={reduceMotion ? undefined : { x: [0, -22, 0], y: [0, 18, 0] }}
        transition={{ duration: 19, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative z-10 mx-auto grid min-h-[calc(100svh-5rem)] max-w-7xl items-center gap-8 px-5 pb-12 pt-16 sm:px-8 sm:pb-16 sm:pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:px-10 lg:pt-20">
        <div className="text-center lg:text-left">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="mx-auto inline-flex items-center gap-2.5 rounded-full border border-cyan/20 bg-cyan/[0.06] px-4 py-2 backdrop-blur lg:mx-0"
          >
            <Sparkles className="h-3.5 w-3.5 text-cyan" />
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-cyan sm:text-[11px]">
              Digital product & growth studio
            </span>
          </motion.div>

          <h1 className="mt-7 font-display text-[clamp(2.8rem,6.6vw,5.8rem)] font-bold leading-[0.99] tracking-[-0.055em]">
            <span className="block overflow-hidden pb-1">
              <motion.span
                initial={reduceMotion ? false : { opacity: 0, y: "110%" }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block"
              >
                Digital ideas.
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-1">
              <motion.span
                initial={reduceMotion ? false : { opacity: 0, y: "110%" }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.32, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="text-gradient-cyan inline-block"
              >
                Real impact.
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.48, duration: 0.6 }}
            className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg lg:mx-0"
          >
            We bring technology, creative and growth together to build digital
            experiences that move your business forward.
          </motion.p>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.58, duration: 0.55 }}
            className="mt-7 flex flex-wrap items-center justify-center gap-2 lg:justify-start"
            aria-label="Featured services"
          >
            {featuredServices.map((service) => (
              <Link
                key={service.slug}
                to={`/services/${service.slug}`}
                className="rounded-full border border-white/10 bg-white/[0.025] px-3 py-2 text-[11px] text-muted-foreground transition-colors hover:border-cyan/30 hover:bg-cyan/[0.06] hover:text-foreground focus-visible:border-cyan/50 focus-visible:text-foreground"
              >
                {service.label}
              </Link>
            ))}
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.68, duration: 0.55 }}
            className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start"
          >
            <Link
              to="/contact#contact"
              className="group btn-cyan inline-flex items-center justify-center gap-3 rounded-xl px-7 py-3.5 text-sm font-bold transition-transform hover:-translate-y-0.5"
            >
              Let&apos;s talk about your project
              <ArrowRight
                size={17}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
            <a
              href="https://wa.me/919682780369?text=Hello%20TechVers%2C%20I%20want%20to%20discuss%20a%20project."
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-6 py-3.5 text-sm font-semibold text-foreground backdrop-blur transition-colors hover:border-white/30 hover:bg-white/[0.08]"
            >
              <MessageCircle size={16} /> Chat on WhatsApp
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: 0.94, x: 16 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ delay: 0.24, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto w-full max-w-[520px] lg:ml-auto"
        >
          <HeroVisual reduceMotion={reduceMotion} />
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.72, duration: 0.6 }}
          className="grid grid-cols-2 gap-3 border-t border-white/10 pt-6 sm:grid-cols-4 lg:col-span-2 lg:gap-0 lg:pt-7"
        >
          {stats.map(({ icon: Icon, value, label }, index) => (
            <div
              key={label}
              className={`flex items-center justify-center gap-3 py-2 sm:justify-start lg:px-7 ${
                index > 0 ? "lg:border-l lg:border-white/10" : "lg:pl-0"
              }`}
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-cyan/15 bg-cyan/[0.06] text-cyan">
                <Icon size={18} strokeWidth={1.7} />
              </span>
              <span className="text-left">
                <span className="block font-display text-xl font-bold leading-none sm:text-2xl">
                  {value}
                </span>
                <span className="mt-1 block font-mono text-[9px] uppercase tracking-[0.12em] text-muted-foreground sm:text-[10px]">
                  {label}
                </span>
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
