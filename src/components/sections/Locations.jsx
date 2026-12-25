import { motion } from "framer-motion";
import { MapPin, Building2, Phone, Mail, ArrowUpRight, Sparkles } from "lucide-react";

const offices = [
   {
    city: "Bhopal",
    type: "Operations & Client Office",
    address: "TechVers Office, Bhopal, Madhya Pradesh",
    note: "A hub for client engagement, planning workshops, and product alignment meetings.",
    phone: "+91 9682780369",
    leader: "Ayodhya Gupta",
    designation: "Business Lead | Head of Operations",
    image: "/images/team/img2.jpeg",
    accent: "oklch(0.82 0.16 72)",
  },
  {
    city: "Gorakhpur",
    address: "TechVers Office, Gorakhpur, Uttar Pradesh",
    note: "For in-person strategy discussions, client meetings, and business consultations.",
    phone: "+91 70713 76520",
    leader: "Er. Prabhakar Panday",
    designation: "Technical Lead & Managing Director",
    image: "/images/team/gorakhpur.png",
    accent: "oklch(0.72 0.19 48)",
  },
  
  {
    city: "Kushinagar",
    type: "Regional Business Office",
    address: "TechVers Office, Kushinagar, Uttar Pradesh",
    note: "Focused on local collaborations, onboarding calls, and project discovery sessions.",
    phone: "+91 92781 69372",
    leader: "Developer Harshita Yadav",
    designation: "Wordpress & Woocommerce Expert | Managing Regional Operations",
    image: "/images/team/kushinagar.png",
    accent: "oklch(0.72 0.18 210)",
  },

];

export default function Locations({ leaderPage = false }) {
  const displayedOffices = leaderPage
    ? [
        {
          ...offices[0],
          leader: "Ayodhya Gupta",
          designation: "Business Lead | Head of Operations",
        },
        ...offices.slice(1),
      ]
    : offices;
  const featuredLeader = displayedOffices[0];
  const networkOffices = leaderPage ? displayedOffices.slice(1) : displayedOffices;

  return (
    <section id="locations" className={`brand-surface-alt brand-divider relative overflow-hidden border-y ${leaderPage ? "py-16 sm:py-24" : "py-24 sm:py-28"}`}>
      <div className="absolute inset-0 bg-grid opacity-15" />
      <div className="relative mx-auto max-w-7xl px-6">
        {leaderPage ? (
          <>
            <motion.header
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
              className="mb-10 max-w-3xl sm:mb-14"
            >
              <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-cyan">
                <span className="h-px w-8 bg-cyan" /> Leadership &amp; offices
              </p>
              <h1 className="mt-5 font-display text-4xl font-bold leading-tight text-foreground sm:text-6xl">
                People behind <span className="text-gradient-cyan">the progress.</span>
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                Meet our Bhopal business lead and connect with the teams serving clients across our office network.
              </p>
            </motion.header>

            <motion.article
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.12, ease: "easeOut" }}
              className="grid overflow-hidden rounded-2xl border border-white/10 bg-card/35 md:grid-cols-[0.9fr_1.1fr]"
            >
              <div className="relative min-h-80 overflow-hidden bg-black/20 sm:min-h-107.5">
                <img
                  src={featuredLeader.image}
                  alt={`${featuredLeader.leader}, ${featuredLeader.designation}`}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                  style={featuredLeader.image.includes("img2.jpeg") ? { objectPosition: "50% 18%" } : undefined}
                  fetchPriority="high"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-transparent sm:from-black/65 sm:via-black/5" />
                <span className="absolute left-5 top-5 rounded-md border border-white/20 bg-black/45 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-white backdrop-blur-sm">
                  Business lead
                </span>
                <span className="absolute bottom-5 left-5 inline-flex items-center gap-2 rounded-md bg-cyan px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-950">
                  <Sparkles size={13} /> {featuredLeader.city} office
                </span>
              </div>

              <div className="flex flex-col justify-center p-6 sm:p-9 lg:p-12">
                <div className="flex items-center gap-2 text-cyan">
                  <MapPin size={16} />
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em]">{featuredLeader.type}</span>
                </div>
                <h2 className="mt-5 font-display text-3xl font-bold text-foreground sm:text-4xl">{featuredLeader.leader}</h2>
                <p className="mt-2 text-sm font-medium text-cyan sm:text-base">{featuredLeader.designation}</p>
                <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">{featuredLeader.note}</p>
                <p className="mt-4 text-sm text-muted-foreground">{featuredLeader.address}</p>

                <div className="mt-8 flex flex-wrap gap-3 border-t border-white/10 pt-6">
                  <a
                    href={`tel:${featuredLeader.phone.replace(/\s/g, "")}`}
                    className="inline-flex min-h-11 items-center gap-2 rounded-md bg-cyan px-4 text-sm font-semibold text-slate-950 transition-colors hover:bg-cyan/85"
                  >
                    <Phone size={16} /> Call {featuredLeader.phone}
                  </a>
                  <a
                    href={`mailto:${featuredLeader.email}`}
                    className="inline-flex min-h-11 items-center gap-2 rounded-md border border-white/15 px-4 text-sm font-medium text-foreground transition-colors hover:border-cyan/50 hover:text-cyan"
                  >
                    <Mail size={16} /> Email <ArrowUpRight size={15} />
                  </a>
                </div>
              </div>
            </motion.article>

            <div className="mt-16 sm:mt-20">
              <div className="mb-6 flex items-end justify-between gap-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Office network</p>
                  <h2 className="mt-2 font-display text-2xl font-bold sm:text-3xl">Connect with our offices</h2>
                </div>
                <Building2 className="hidden text-cyan sm:block" size={26} />
              </div>
              <div className="grid gap-4 lg:grid-cols-2">
                {networkOffices.map((office, index) => (
                  <motion.article
                    key={office.city}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.45, delay: index * 0.1 }}
                    className="flex gap-4 rounded-xl border border-white/10 bg-card/25 p-5 transition-colors hover:border-cyan/30 sm:p-6"
                  >
                    <img
                      src={office.image}
                      alt={office.leader}
                      loading="lazy"
                      className="h-20 w-20 shrink-0 rounded-lg object-cover sm:h-24 sm:w-24"
                      style={office.image.includes("img2.jpeg") ? { objectPosition: "50% 18%" } : undefined}
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                        <h3 className="font-display text-lg font-bold">{office.city}</h3>
                        <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-cyan">{office.type}</span>
                      </div>
                      <p className="mt-1 text-sm font-semibold text-foreground">{office.leader}</p>
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{office.designation}</p>
                      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs text-muted-foreground">
                        <a href={`tel:${office.phone.replace(/\s/g, "")}`} className="inline-flex items-center gap-1.5 transition-colors hover:text-cyan"><Phone size={13} />{office.phone}</a>
                        <a href={`mailto:${office.email}`} className="inline-flex items-center gap-1.5 transition-colors hover:text-cyan"><Mail size={13} />{office.email}</a>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="max-w-3xl">
              <span className="chip">Global Presence</span>
              <h2 className="mt-6 font-display text-3xl font-bold tracking-tight sm:text-5xl">
                Meet the leader behind <span className="text-gradient-cyan">TechVers</span>.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
                Connect directly with our leadership and office network for strategy discussions, consultations, and project planning.
              </p>
            </div>

            <div className="mt-14 space-y-4">
              <div className="mb-6 flex items-end justify-between gap-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Office network</p>
                  <h3 className="mt-2 font-display text-2xl font-bold sm:text-3xl">Connect with our offices</h3>
                </div>
                <Building2 className="hidden text-cyan sm:block" size={28} />
              </div>
              {networkOffices.map((office) => (
                <article
                  key={office.city}
                  className="group relative overflow-hidden rounded-2xl border border-white/10 bg-card/40 p-5 transition duration-300 hover:-translate-y-0.5 hover:border-cyan/40 hover:bg-white/4 sm:p-6"
                >
                  <div className="flex flex-col gap-5 sm:flex-row sm:items-stretch">
                    <div className="grid aspect-4/3 w-full shrink-0 place-items-center overflow-hidden rounded-xl border border-white/10 bg-black/20 sm:aspect-auto sm:h-32 sm:w-28">
                      <img
                        src={office.image}
                        alt={`${office.leader}, ${office.designation} at TechVers`}
                        className="h-full w-full object-contain sm:object-cover"
                        style={office.image.includes("img2.jpeg") ? { objectPosition: "50% 18%" } : undefined}
                      />
                    </div>
                    <div className="flex min-w-0 flex-1 items-start gap-4">
                      <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/3 text-cyan"><MapPin size={18} /></div>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                          <h4 className="font-display text-xl font-bold">{office.city}</h4>
                          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-cyan">{office.type}</span>
                        </div>
                        <p className="mt-2 text-sm font-semibold text-foreground">{office.leader}</p>
                        <p className="mt-1 text-xs text-cyan">{office.designation}</p>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{office.address}</p>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{office.note}</p>
                      </div>
                    </div>
                    <div className="flex shrink-0 flex-col gap-2 border-t border-white/10 pt-4 text-sm sm:min-w-47.5 sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0">
                      <a href={`tel:${office.phone.replace(/\s/g, "")}`} className="flex items-center gap-2 text-muted-foreground transition hover:text-cyan"><Phone size={15} className="text-cyan" /><span>{office.phone}</span></a>
                      <a href={`mailto:${office.email}`} className="flex items-center gap-2 break-all text-muted-foreground transition hover:text-cyan"><Mail size={15} className="shrink-0 text-cyan" /><span>{office.email}</span></a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
