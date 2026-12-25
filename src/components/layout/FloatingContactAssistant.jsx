import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, MessageCircle, RotateCcw, X } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { Link } from "react-router-dom";

const whatsappUrl = "https://wa.me/919682780369?text=Hello%20TechVers%2C%20I%20want%20to%20discuss%20a%20project.";

const answers = {
  services: {
    question: "What services does TechVers offer?",
    answer: "TechVers works across web and mobile products, custom software, AI and automation, plus digital growth and creative services.",
    link: "/services",
    linkText: "Explore all services",
  },
  process: {
    question: "How does a project get started?",
    answer: "We start by understanding your users, goals and constraints, then agree on a practical scope and first milestone.",
    link: "/process",
    linkText: "See the project process",
  },
  contact: {
    question: "I want to talk to the team.",
    answer: "Sure. Share a short note on WhatsApp and the team can take it from there.",
    link: whatsappUrl,
    linkText: "Continue on WhatsApp",
    external: true,
  },
};

export default function FloatingContactAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const reduceMotion = useReducedMotion();

  const resetChat = () => setSelectedAnswer(null);

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-40 flex items-end justify-between px-4 sm:bottom-6 sm:px-6">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with TechVers on WhatsApp"
        className="pointer-events-auto group relative grid h-12 w-12 place-items-center rounded-full border border-white/20 bg-[#20bd66] text-white shadow-[0_12px_35px_-12px_rgba(0,0,0,0.75)] transition duration-300 hover:-translate-y-1 hover:scale-105 hover:bg-[#19a957] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-300 sm:h-14 sm:w-14"
      >
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-1 rounded-full border border-emerald-300/70"
          animate={reduceMotion ? undefined : { scale: [1, 1.18, 1], opacity: [0.6, 0.12, 0.6], boxShadow: ["0 0 10px rgba(34,197,94,0.16)", "0 0 24px rgba(34,197,94,0.42)", "0 0 10px rgba(34,197,94,0.16)"] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        />
        <span className="pointer-events-none absolute inset-0 rounded-full shadow-[0_0_20px_rgba(34,197,94,0.34)]" />
        <FaWhatsapp size={25} aria-hidden="true" className="relative z-10" />
        <span className="pointer-events-none absolute left-full ml-3 hidden whitespace-nowrap rounded-lg border border-white/10 bg-background/95 px-3 py-2 text-xs font-medium text-foreground opacity-0 shadow-xl transition-opacity group-hover:opacity-100 sm:block">Chat on WhatsApp</span>
      </a>

      <div className="pointer-events-none absolute bottom-16 right-4 w-[min(22rem,calc(100vw-2rem))] sm:bottom-[4.5rem] sm:right-6">
        <AnimatePresence>
          {isOpen && (
            <motion.section
              id="techvers-assistant-panel"
              role="dialog"
              aria-label="TechVers assistant"
              initial={reduceMotion ? false : { opacity: 0, y: 12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="pointer-events-auto overflow-hidden rounded-2xl border border-white/10 bg-[linear-gradient(145deg,rgba(11,20,36,0.98),rgba(5,10,20,0.98))] shadow-[0_24px_80px_-24px_rgba(0,0,0,0.9)] backdrop-blur-2xl"
            >
              <div className="flex items-center gap-3 border-b border-white/[0.08] px-4 py-3.5">
                <span className="relative grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-xl border border-cyan/20 bg-cyan/[0.06] p-1.5">
                  <img src="/favicon.png" alt="" className="h-full w-full object-contain" />
                </span>
                <span className="min-w-0 flex-1"><span className="block text-sm font-semibold">TechVers assistant</span><span className="mt-0.5 block text-[11px] text-muted-foreground">Quick answers to help you get started</span></span>
                <button type="button" onClick={() => setIsOpen(false)} aria-label="Close assistant" className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-white/[0.06] hover:text-foreground focus-visible:outline-2 focus-visible:outline-cyan"><X size={17} /></button>
              </div>

              <div className="min-h-[16rem] max-h-[min(58vh,30rem)] overflow-y-auto p-4">
                <div className="max-w-[90%] rounded-2xl rounded-tl-sm border border-white/[0.08] bg-white/[0.035] px-3.5 py-3 text-xs leading-relaxed text-foreground/85">
                  {selectedAnswer?.answer || "Hi! What can I help you with today? Choose a topic below, or contact our team directly."}
                </div>

                {selectedAnswer?.link && (
                  <div className="mt-3">
                    {selectedAnswer.external ? (
                      <a href={selectedAnswer.link} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-9 items-center gap-2 rounded-lg border border-emerald-300/20 bg-emerald-300/[0.06] px-3 text-xs font-semibold text-emerald-200 transition-colors hover:bg-emerald-300/[0.1]">{selectedAnswer.linkText}<ArrowRight size={13} /></a>
                    ) : (
                      <Link to={selectedAnswer.link} onClick={() => setIsOpen(false)} className="inline-flex min-h-9 items-center gap-2 rounded-lg border border-cyan/20 bg-cyan/[0.05] px-3 text-xs font-semibold text-cyan transition-colors hover:bg-cyan/[0.1]">{selectedAnswer.linkText}<ArrowRight size={13} /></Link>
                    )}
                  </div>
                )}

                {selectedAnswer && <p className="mt-4 text-right text-[10px] text-muted-foreground">{selectedAnswer.question}</p>}
              </div>

              <div className="border-t border-white/[0.08] p-3.5">
                {selectedAnswer ? (
                  <button type="button" onClick={resetChat} className="inline-flex min-h-9 items-center gap-2 rounded-lg px-2 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-cyan"><RotateCcw size={13} /> Ask another question</button>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    <button type="button" onClick={() => setSelectedAnswer(answers.services)} className="rounded-full border border-white/10 bg-white/[0.025] px-3 py-2 text-[11px] text-muted-foreground transition-colors hover:border-cyan/25 hover:text-cyan focus-visible:outline-2 focus-visible:outline-cyan">Explore services</button>
                    <button type="button" onClick={() => setSelectedAnswer(answers.process)} className="rounded-full border border-white/10 bg-white/[0.025] px-3 py-2 text-[11px] text-muted-foreground transition-colors hover:border-cyan/25 hover:text-cyan focus-visible:outline-2 focus-visible:outline-cyan">Project process</button>
                    <button type="button" onClick={() => setSelectedAnswer(answers.contact)} className="rounded-full border border-white/10 bg-white/[0.025] px-3 py-2 text-[11px] text-muted-foreground transition-colors hover:border-cyan/25 hover:text-cyan focus-visible:outline-2 focus-visible:outline-cyan">Talk to the team</button>
                  </div>
                )}
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </div>

      <button
        type="button"
        aria-label={isOpen ? "Close TechVers assistant" : "Open TechVers assistant"}
        aria-expanded={isOpen}
        aria-controls="techvers-assistant-panel"
        onClick={() => setIsOpen((open) => !open)}
        className="pointer-events-auto group relative grid h-12 w-12 place-items-center rounded-full border border-white/20 bg-[#0b1424] p-2.5 shadow-[0_12px_35px_-12px_rgba(0,0,0,0.8)] transition duration-300 hover:-translate-y-1 hover:border-cyan/45 hover:shadow-[0_14px_38px_-12px_rgba(0,211,235,0.24)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan sm:h-14 sm:w-14"
      >
        {!isOpen && (
          <motion.span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-1 rounded-full border border-cyan/70"
            animate={reduceMotion ? undefined : { scale: [1, 1.2, 1], opacity: [0.68, 0.12, 0.68], boxShadow: ["0 0 10px rgba(34,211,238,0.16)", "0 0 26px rgba(34,211,238,0.48)", "0 0 10px rgba(34,211,238,0.16)"] }}
            transition={{ duration: 2.7, repeat: Infinity, ease: "easeInOut", delay: 0.25 }}
          />
        )}
        <span className="pointer-events-none absolute inset-0 rounded-full shadow-[0_0_20px_rgba(34,211,238,0.28)]" />
        {isOpen ? <X size={19} className="relative z-10 text-cyan" /> : <img src="/favicon.png" alt="" className="relative z-10 h-full w-full object-contain" />}
        {!isOpen && <span aria-hidden="true" className="absolute -right-0.5 -top-0.5 grid h-4 w-4 place-items-center rounded-full border border-[#0b1424] bg-cyan text-[#07111d]"><MessageCircle size={9} /></span>}
        <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-lg border border-white/10 bg-background/95 px-3 py-2 text-xs font-medium text-foreground opacity-0 shadow-xl transition-opacity group-hover:opacity-100 sm:block">Ask TechVers</span>
      </button>
    </div>
  );
}
