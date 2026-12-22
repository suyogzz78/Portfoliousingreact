import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";
import { FiArrowUpRight, FiX } from "react-icons/fi";
import { CornerWeb, SectionHead } from "../components/Chrome";
import { featured, projects } from "../constant";

// Looping diagram of a RAG request: query → retrieve chunks → grounded answer.
function RagDiagram() {
  const docs = [[250, 50], [250, 120], [250, 190]];
  const draw = (delay) => ({ initial: { pathLength: 0 }, whileInView: { pathLength: 1 }, transition: { delay, duration: 0.6, repeat: Infinity, repeatDelay: 2.4, repeatType: "loop" } });
  return (
    <svg viewBox="0 0 420 240" className="w-full" role="img" aria-label="A query retrieves three document chunks which ground the answer">
      <g fill="none" stroke="#E8EEFA" strokeWidth="1.3">
        {docs.map(([x, y], i) => <motion.path key={i} d={`M70 120 Q160 ${y} ${x - 30} ${y}`} {...draw(0.2 + i * 0.12)} />)}
        {docs.map(([x, y], i) => <motion.path key={`b${i}`} d={`M${x + 30} ${y} Q330 ${y} 360 120`} {...draw(1 + i * 0.12)} />)}
      </g>
      <circle cx="56" cy="120" r="14" fill="#E5383B" />
      <text x="56" y="152" textAnchor="middle" fontSize="10" fill="#8FA6CC" className="font-mono">QUERY</text>
      {docs.map(([x, y], i) => (
        <g key={i}>
          <rect x={x - 30} y={y - 16} width="60" height="32" rx="6" fill="#0B1D47" stroke="#8FA6CC" strokeOpacity=".5" />
          <path d={`M${x - 18} ${y - 4}h36M${x - 18} ${y + 4}h24`} stroke="#8FA6CC" strokeOpacity=".7" />
        </g>
      ))}
      <text x="250" y="232" textAnchor="middle" fontSize="10" fill="#8FA6CC" className="font-mono">RETRIEVE</text>
      <circle cx="372" cy="120" r="14" fill="#E8EEFA" />
      <text x="372" y="152" textAnchor="middle" fontSize="10" fill="#8FA6CC" className="font-mono">ANSWER</text>
    </svg>
  );
}

function Placeholder({ title }) {
  return (
    <div className="halftone flex h-full w-full items-center justify-center bg-navy-800">
      <span className="font-display text-6xl font-extrabold text-silk/20">{title.slice(0, 2).toUpperCase()}</span>
    </div>
  );
}

function Modal({ project, onClose }) {
  const close = useRef(null);
  useEffect(() => {
    close.current?.focus();
    document.body.style.overflow = "hidden";
    const esc = (e) => e.key === "Escape" && onClose();
    addEventListener("keydown", esc);
    return () => {
      document.body.style.overflow = "";
      removeEventListener("keydown", esc);
    };
  }, [onClose]);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="fixed inset-0 z-[80] flex items-end justify-center bg-navy-950/80 p-4 backdrop-blur-sm md:items-center">
      <motion.div role="dialog" aria-modal="true" aria-labelledby="modal-title" onClick={(e) => e.stopPropagation()}
        initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 40, opacity: 0 }}
        className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-steel/20 bg-navy-900">
        <div className="aspect-[16/8] overflow-hidden">
          {project.image ? <img src={project.image} alt="" className="h-full w-full object-cover" /> : <Placeholder title={project.title} />}
        </div>
        <button ref={close} onClick={onClose} aria-label="Close" className="absolute right-4 top-4 rounded-full bg-navy-950/80 p-2 transition hover:bg-signal"><FiX size={18} /></button>
        <div className="p-6 md:p-8">
          <p className="font-mono text-xs uppercase tracking-widest text-signal">{project.kicker}</p>
          <h3 id="modal-title" className="mt-2 font-display text-3xl font-bold">{project.title}</h3>
          <p className="mt-4 text-steel">{project.description}</p>
          <div className="mt-5 flex flex-wrap gap-2">{project.tags.map((t) => <span key={t} className="rounded-md bg-navy-800 px-2.5 py-1 font-mono text-xs">{t}</span>)}</div>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={project.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full bg-silk px-5 py-2.5 font-medium text-navy-950"><FaGithub /> Code</a>
            {project.webapp && <a href={project.webapp} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full border border-silk/30 px-5 py-2.5 font-medium hover:border-silk">Live <FiArrowUpRight /></a>}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const [open, setOpen] = useState(null);

  return (
    <section id="work" className="relative mx-auto max-w-6xl scroll-mt-20 px-5 py-28 md:px-8 md:py-36">
      <SectionHead index="03" label="Work" title={<>Case files. <span className="text-steel">Production first.</span></>} />

      <motion.article initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}
        className="relative mb-6 grid overflow-hidden rounded-3xl border border-signal/40 bg-gradient-to-br from-navy-800 via-navy-900 to-signal/10 md:grid-cols-2">
        <CornerWeb className="absolute left-0 top-0 h-48 w-48" size={192} />
        <div className="relative p-8 md:p-12">
          <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-signal">
            <span className="h-1.5 w-1.5 rounded-full bg-signal" /> Live in production
          </p>
          <h3 className="mt-4 font-display text-3xl font-bold md:text-5xl">{featured.title}</h3>
          <p className="mt-5 text-steel">{featured.description}</p>
          <ul className="mt-6 grid gap-3">
            {featured.bots.map((b) => (
              <li key={b.name} className="rounded-xl border border-steel/20 bg-navy-950/50 px-4 py-3">
                <p className="font-display text-lg font-bold">{b.name}</p>
                <p className="text-sm text-steel">{b.desc}</p>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-2">{featured.tags.map((t) => <span key={t} className="rounded-md border border-steel/25 px-2.5 py-1 font-mono text-xs">{t}</span>)}</div>
        </div>
        <div className="flex items-center border-t border-steel/10 p-6 md:border-l md:border-t-0 md:p-10"><RagDiagram /></div>
      </motion.article>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <motion.button key={p.id} onClick={() => setOpen(p)}
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (i % 3) * 0.08, duration: 0.6 }}
            className="group relative overflow-hidden rounded-2xl border border-steel/15 bg-navy-900 text-left transition hover:-translate-y-1 hover:border-signal hover:shadow-[0_20px_40px_-20px_#E5383B]">
            <div className="relative aspect-[16/10] overflow-hidden">
              {p.image ? <img src={p.image} alt="" loading="lazy" className="h-full w-full object-cover grayscale transition duration-500 group-hover:scale-105 group-hover:grayscale-0" /> : <Placeholder title={p.title} />}
              <div className="absolute inset-0 bg-navy-700/50 mix-blend-multiply transition group-hover:opacity-0" />
              <CornerWeb className="absolute right-0 top-0 h-28 w-28 -scale-x-100 scale-y-100 opacity-0 transition duration-500 group-hover:opacity-100" size={112} />
            </div>
            <div className="p-5">
              <p className="font-mono text-[11px] uppercase tracking-widest text-steel">{p.kicker}</p>
              <h3 className="mt-1 flex items-center justify-between font-display text-xl font-bold">
                {p.title} <FiArrowUpRight className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-signal" />
              </h3>
              <p className="mt-2 line-clamp-2 text-sm text-steel">{p.description}</p>
            </div>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>{open && <Modal project={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </section>
  );
}
