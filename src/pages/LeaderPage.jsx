import { motion } from "framer-motion";
import { ArrowRight, MessageSquareText } from "lucide-react";
import { Link } from "react-router-dom";
import Locations from "../components/sections/Locations";
import Seo from "../components/Seo";

export default function LeaderPage() {
  return (
    <div className="relative overflow-hidden">
      <Seo
        title="Leadership & Offices | TechVers"
        description="Meet the TechVers leadership team and connect with our Bhopal, Gorakhpur, and Kushinagar offices."
        canonical="https://techvers.in/leader"
      />
      <Locations leaderPage />
      <section className="border-t border-white/10 bg-white/2">
        <div className="mx-auto flex max-w-7xl flex-col gap-7 px-5 py-14 sm:px-8 sm:py-16 lg:flex-row lg:items-center lg:justify-between lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45 }}
            className="max-w-2xl"
          >
            <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-cyan">
              <MessageSquareText size={15} /> Start a conversation
            </p>
            <h2 className="mt-4 font-display text-2xl font-bold sm:text-3xl">Let’s talk through your next project.</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Share your goals, timeline, or current challenge with our team. We’ll help identify a practical next step.
            </p>
          </motion.div>
          <Link
            to="/contact#contact"
            className="btn-cyan inline-flex min-h-11 shrink-0 items-center justify-center gap-2 self-start rounded-md px-5 text-sm font-bold transition-transform hover:-translate-y-0.5 lg:self-center"
          >
            Contact TechVers <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}
