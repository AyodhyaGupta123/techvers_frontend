import { MapPin, Building2, Phone, Mail } from "lucide-react";

const offices = [
  {
    city: "Gorakhpur",
    type: "Managing Director Office",
    address: "TechVers Office, Gorakhpur, Uttar Pradesh",
    note: "For in-person strategy discussions, client meetings, and business consultations.",
    phone: "+91 96827 80369",
    email: "gorakhpur@techvers.in",
    leader: "Dr. Kapil Chaturvedi",
    designation: "Technical Lead & AI Strategist",
    image: "/images/team/img1.jpg",
    accent: "oklch(0.82 0.15 200)",
  },
  {
    city: "Kushinagar",
    type: "Regional Business Office",
    address: "TechVers Office, Kushinagar, Uttar Pradesh",
    note: "Focused on local collaborations, onboarding calls, and project discovery sessions.",
    phone: "+91 96827 80369",
    email: "kushinagar@techvers.in",
    leader: "Ayodhya Gupta",
    designation: "Founder & Lead Engineer",
    image: "/images/team/img2.jpeg",
    accent: "oklch(0.72 0.18 210)",
  },
  {
    city: "Bhopal",
    type: "Operations & Client Office",
    address: "TechVers Office, Bhopal, Madhya Pradesh",
    note: "A hub for client engagement, planning workshops, and product alignment meetings.",
    phone: "+91 96827 80369",
    email: "bhopal@techvers.in",
    leader: "Shubham Rai",
    designation: "Full-Stack AI Developer & Lead Manager",
    image: "/images/team/img3.jpg",
    accent: "oklch(0.65 0.20 250)",
  },
  {
    city: "Other Locations",
    type: "Remote + Expansion Network",
    address: "Pan-India support and virtual meetings across cities",
    note: "We work with clients across India through remote collaboration, scheduled meetings, and regional outreach.",
    phone: "+91 96827 80369",
    email: "official@techvers.in",
    leader: "Ravi Pandey",
    designation: "Cyber Security & Forensics Expert",
    image: "/images/team/img4.png",
    accent: "oklch(0.78 0.18 155)",
  },
];

export default function Locations() {
  return (
    <section id="locations" className="relative overflow-hidden bg-background py-24 sm:py-28">
      <div className="absolute inset-0 bg-grid opacity-15" />
      <div className="relative mx-auto max-w-7xl px-6">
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

            {offices.map((office) => (
              <article
                key={office.city}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-card/40 p-5 transition duration-300 hover:-translate-y-0.5 hover:border-cyan/40 hover:bg-white/4 sm:p-6"
              >
                <div className="flex flex-col gap-5 sm:flex-row sm:items-stretch">
                  <img
                    src={office.image}
                    alt={`${office.leader}, ${office.designation} at TechVers`}
                    className="h-48 w-full shrink-0 rounded-xl object-cover object-center sm:h-32 sm:w-28"
                  />
                  <div className="flex min-w-0 flex-1 items-start gap-4">
                    <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/3 text-cyan">
                      <MapPin size={18} />
                    </div>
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
                    <a href={`tel:${office.phone.replace(/\s/g, "")}`} className="flex items-center gap-2 text-muted-foreground transition hover:text-cyan">
                      <Phone size={15} className="text-cyan" />
                      <span>{office.phone}</span>
                    </a>
                    <a href={`mailto:${office.email}`} className="flex items-center gap-2 break-all text-muted-foreground transition hover:text-cyan">
                      <Mail size={15} className="shrink-0 text-cyan" />
                      <span>{office.email}</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
        </div>
      </div>
    </section>
  );
}
