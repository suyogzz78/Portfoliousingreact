import { useState } from "react";
import { motion } from "framer-motion";
import { SectionHead } from "../components/Chrome";
import { SkillsInfo } from "../constant";
import { webGeometry } from "../lib/web";

const S = 760, C = S / 2, R = 270;
const flat = SkillsInfo.flatMap((c) => c.skills.map((name) => ({ name, cat: c.title })));
const geo = webGeometry({ cx: C, cy: C, r: R, spokes: flat.length, rings: 6 });
const RADII = [0.58, 0.8, 1];

// Skills drawn as an orb web: one spoke per skill, grouped into category sectors.
export default function Skills() {
  const [cat, setCat] = useState(null);
  const [hover, setHover] = useState(null);
  const active = (s) => (hover ? hover === s.name : !cat || cat === s.cat);

  return (
    <section id="skills" className="relative scroll-mt-20 border-y border-steel/10 bg-navy-900/60 py-28 md:py-36">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHead index="02" label="Skills" title="The web I work across.">
          Each strand is a tool I use. Pick a sector to trace it.
        </SectionHead>

        <div className="mb-10 flex flex-wrap gap-2" role="group" aria-label="Filter skills by category">
          {[null, ...SkillsInfo.map((c) => c.title)].map((t) => (
            <button key={t ?? "all"} onClick={() => setCat(t)} aria-pressed={cat === t}
              className={`rounded-full border px-4 py-2 font-mono text-xs uppercase tracking-widest transition ${cat === t ? "border-signal bg-signal text-white" : "border-steel/30 text-steel hover:border-signal hover:text-silk"}`}>
              {t ?? "All"}
            </button>
          ))}
        </div>

        {/* desktop: the web */}
        <div className="hidden justify-center md:flex">
          <svg viewBox={`0 0 ${S} ${S}`} className="w-full max-w-[760px]" role="img" aria-label={`Skills: ${flat.map((s) => s.name).join(", ")}`}>
            <g fill="none" stroke="#8FA6CC" strokeOpacity=".22" strokeWidth="1">
              {geo.ringPaths.map((d) => <path key={d} d={d} />)}
            </g>
            {flat.map((s, i) => {
              const a = geo.angles[i];
              const rr = R * RADII[i % 3];
              const [x, y] = geo.pt(a, rr);
              const [lx, ly] = geo.pt(a, rr + 18);
              const on = active(s);
              const cos = Math.cos(a);
              return (
                <g key={s.name} onMouseEnter={() => setHover(s.name)} onMouseLeave={() => setHover(null)} className="cursor-pointer">
                  <motion.path d={geo.spokePaths[i]} stroke={hover === s.name || (cat && on) ? "#E5383B" : on ? "#E8EEFA" : "#8FA6CC"} animate={{ strokeOpacity: on ? 0.8 : 0.12 }} strokeWidth={on ? 1.4 : 1} />
                  <motion.circle cx={x} cy={y} animate={{ r: hover === s.name ? 8 : on ? 5 : 3 }} fill={hover === s.name ? "#E5383B" : on ? "#E8EEFA" : "#13306B"} stroke="#E8EEFA" strokeOpacity=".4" />
                  <circle cx={x} cy={y} r="18" fill="transparent" />
                  <motion.text x={lx} y={ly} dy="0.35em" textAnchor={Math.abs(cos) < 0.3 ? "middle" : cos > 0 ? "start" : "end"}
                    className="font-mono" fontSize="13" fill="#E8EEFA" animate={{ opacity: on ? 1 : 0.25 }}>
                    {s.name}
                  </motion.text>
                </g>
              );
            })}
            <circle cx={C} cy={C} r="6" fill="#E5383B" />
            <text x={C} y={C + 30} textAnchor="middle" className="font-mono" fontSize="11" letterSpacing="3" fill="#8FA6CC">
              {(hover ? flat.find((s) => s.name === hover).cat : cat ?? "ALL SKILLS").toUpperCase()}
            </text>
          </svg>
        </div>

        {/* mobile: labels are unreadable in a scaled web, so list them */}
        <div className="grid gap-6 md:hidden">
          {SkillsInfo.filter((c) => !cat || c.title === cat).map((c) => (
            <div key={c.title}>
              <h3 className="mb-3 font-mono text-xs uppercase tracking-widest text-steel">{c.title}</h3>
              <div className="flex flex-wrap gap-2">
                {c.skills.map((s) => <span key={s} className="rounded-md border border-steel/25 bg-navy-800 px-3 py-1.5 text-sm">{s}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
