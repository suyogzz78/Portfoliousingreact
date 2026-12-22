import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import WebShooter from "../components/WebShooter";
import { CornerWeb } from "../components/Chrome";
import { LINKS } from "../constant";

const line = { hidden: { y: "110%" }, show: (i) => ({ y: 0, transition: { delay: 0.15 + i * 0.1, duration: 0.8, ease: [0.2, 0.8, 0.2, 1] } }) };

export default function Hero() {
  const [fired, setFired] = useState(0);
  useEffect(() => {
    const f = () => setFired((n) => n + 1);
    addEventListener("webshot", f);
    return () => removeEventListener("webshot", f);
  }, []);

  return (
    <section id="top" className="relative flex min-h-[100svh] items-center overflow-hidden pt-16">
      <CornerWeb className="absolute left-0 top-0 h-64 w-64 md:h-96 md:w-96" size={384} />
      <div aria-hidden className="absolute -right-40 top-1/4 h-[36rem] w-[36rem] rounded-full bg-navy-600/25 blur-[120px]" />
      <div aria-hidden className="absolute right-[10%] top-[55%] h-64 w-64 rounded-full bg-signal/15 blur-[110px]" />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 px-5 md:px-8 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-6 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-steel">
            <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-60" /><span className="relative inline-flex h-2 w-2 rounded-full bg-signal" /></span>
            Suyog Gautam · AI Engineer · Nepal
          </motion.p>

          <h1 className="font-display text-[clamp(2.75rem,7.5vw,6rem)] font-extrabold leading-[0.92] tracking-tight">
            {["I build AI", "that holds up", "in production."].map((t, i) => (
              <span key={t} className="block overflow-hidden pb-1">
                <motion.span custom={i} variants={line} initial="hidden" animate="show" className={`block ${i === 2 ? "text-transparent [-webkit-text-stroke:1.5px_#E5383B]" : ""}`}>
                  {t}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="mt-7 max-w-lg text-lg text-steel">
            RAG chatbots, retrieval pipelines and the full-stack apps around them. Designed, shipped and run solo.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.75 }} className="mt-9 flex flex-wrap gap-3">
            <a href="#work" className="group rounded-full bg-signal px-6 py-3 font-medium text-white shadow-[0_10px_30px_-10px_#E5383B] transition hover:bg-[#ff4a4d]">
              See the work <span className="inline-block transition group-hover:translate-x-1">→</span>
            </a>
            <a href={LINKS.github} target="_blank" rel="noreferrer" className="rounded-full border border-silk/25 px-6 py-3 font-medium transition hover:border-signal hover:text-signal">
              GitHub
            </a>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3, duration: 1, ease: [0.2, 0.8, 0.2, 1] }} className="relative">
          <WebShooter className="w-full max-w-[560px] drop-shadow-[0_30px_60px_rgba(29,67,150,0.45)] lg:ml-auto" />
          <div className="mt-2 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-steel lg:ml-auto lg:max-w-[560px]">
            <span>Click anywhere to fire ↗</span>
            <span aria-live="polite">Webs fired: <span className="text-silk">{String(fired).padStart(3, "0")}</span></span>
          </div>
        </motion.div>
      </div>

      <a href="#about" className="absolute bottom-6 left-1/2 -translate-x-1/2 font-mono text-[11px] uppercase tracking-[0.25em] text-steel transition hover:text-silk">
        Scroll ↓
      </a>
    </section>
  );
}
