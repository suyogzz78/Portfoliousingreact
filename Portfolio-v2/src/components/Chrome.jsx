import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { LINKS } from "../constant";
import { webGeometry } from "../lib/web";

const NAV = [
  ["about", "Origin"],
  ["skills", "Skills"],
  ["work", "Work"],
  ["journey", "Journey"],
  ["contact", "Contact"],
];

// Aiming reticle that replaces the cursor on mouse devices.
export function Reticle() {
  const x = useMotionValue(-100), y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 600, damping: 40 }), sy = useSpring(y, { stiffness: 600, damping: 40 });
  const [hot, setHot] = useState(false);
  const [on, setOn] = useState(false);

  useEffect(() => {
    if (!matchMedia("(pointer: fine)").matches) return;
    setOn(true);
    document.documentElement.classList.add("has-reticle");
    const move = (e) => {
      x.set(e.clientX); y.set(e.clientY);
      setHot(!!e.target.closest?.("a,button,input,textarea,label"));
    };
    addEventListener("pointermove", move);
    return () => {
      removeEventListener("pointermove", move);
      document.documentElement.classList.remove("has-reticle");
    };
  }, [x, y]);

  if (!on) return null;
  return (
    <motion.div aria-hidden style={{ x: sx, y: sy }} className="pointer-events-none fixed left-0 top-0 z-[100]">
      <motion.div animate={{ scale: hot ? 1.6 : 1, rotate: hot ? 45 : 0 }} className="-ml-4 -mt-4 h-8 w-8">
        <svg viewBox="0 0 32 32" className="h-8 w-8" fill="none" stroke="#E8EEFA" strokeWidth="1.2">
          <circle cx="16" cy="16" r="9" strokeOpacity=".7" />
          <path d="M16 2v6M16 24v6M2 16h6M24 16h6" />
          <circle cx="16" cy="16" r="1.6" fill="#E5383B" stroke="none" />
        </svg>
      </motion.div>
    </motion.div>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(scrollY > 40);
    addEventListener("scroll", f, { passive: true });
    return () => removeEventListener("scroll", f);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${scrolled || open ? "border-b border-steel/10 bg-navy-950/80 backdrop-blur-md" : ""}`}>
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8" aria-label="Main">
        <a href="#top" className="flex items-center gap-2 font-display text-lg font-bold tracking-tight">
          <img src="/web.svg" alt="" className="h-7 w-7" /> Suyog<span className="text-signal">.</span>
        </a>
        <ul className="hidden items-center gap-8 md:flex">
          {NAV.map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} className="font-mono text-xs uppercase tracking-[0.18em] text-steel transition hover:text-signal">{label}</a>
            </li>
          ))}
        </ul>
        <a href={LINKS.cv} download className="hidden rounded-full border border-silk/25 px-4 py-2 text-sm font-medium transition hover:border-signal hover:bg-signal hover:text-white md:block">
          Download CV
        </a>
        <button className="md:hidden font-mono text-xs uppercase tracking-widest" aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen((o) => !o)}>
          {open ? "Close" : "Menu"}
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.ul id="mobile-nav" initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden md:hidden">
            {[...NAV, ["cv", "Download CV"]].map(([id, label]) => (
              <li key={id} className="border-t border-steel/10">
                <a href={id === "cv" ? LINKS.cv : `#${id}`} download={id === "cv" || undefined} onClick={() => setOpen(false)} className="block px-5 py-4 font-display text-2xl">
                  {label}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}

// A silk thread hanging down the right edge; a small spider rides it as you scroll.
export function ScrollThread() {
  const { scrollYProgress } = useScroll();
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const h = useTransform(p, (v) => `${4 + v * 88}vh`);
  return (
    <div aria-hidden className="pointer-events-none fixed right-6 top-0 z-40 hidden lg:block">
      <motion.div style={{ height: h }} className="relative w-px bg-gradient-to-b from-transparent via-silk/40 to-silk/70">
        <svg viewBox="0 0 24 24" className="absolute -bottom-3 -left-[11px] h-6 w-6">
          <g stroke="#E8EEFA" strokeWidth="1" fill="none" strokeLinecap="round">
            <path d="M9 10 4 6M9 12H3M9 14l-5 3M10 15l-3 6M15 10l5-4M15 12h6M15 14l5 3M14 15l3 6" />
          </g>
          <ellipse cx="12" cy="12" rx="3.2" ry="4.2" fill="#E5383B" />
          <circle cx="12" cy="7.5" r="2" fill="#E8EEFA" />
          <circle cx="12" cy="12.5" r="1.1" fill="#E8EEFA" />
        </svg>
      </motion.div>
    </div>
  );
}

export function SectionHead({ index, label, title, children }) {
  return (
    <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.6 }} className="mb-12 md:mb-16">
      <p className="mb-4 font-mono text-xs uppercase tracking-[0.22em] text-steel">
        <span className="text-signal">{index}</span> / {label}
      </p>
      <h2 className="max-w-3xl font-display text-4xl font-bold leading-[1.02] tracking-tight md:text-6xl">{title}</h2>
      {children && <p className="mt-5 max-w-xl text-steel">{children}</p>}
    </motion.div>
  );
}

// Decorative web anchored in a corner.
export function CornerWeb({ className = "", size = 220 }) {
  const { spokePaths, ringPaths } = webGeometry({ cx: 0, cy: 0, r: size, spokes: 24, rings: 7 });
  // keep the quarter that sits inside the box: spokes 6..12 point right/down from the top-left anchor
  return (
    <svg aria-hidden viewBox={`0 0 ${size} ${size}`} className={`pointer-events-none ${className}`} fill="none" stroke="#E8EEFA" strokeWidth=".8">
      <g opacity=".22">
        {spokePaths.slice(6, 13).map((d) => <path key={d} d={d} />)}
        {ringPaths.map((d) => <path key={d} d={d} />)}
      </g>
    </svg>
  );
}
