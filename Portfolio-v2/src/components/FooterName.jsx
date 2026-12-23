import { useState } from "react";
import { motion } from "framer-motion";
import { webGeometry } from "../lib/web";

const NAME = "SUYOG GAUTAM";
const W = 1000, H = 260;
// one orb web per side, anchored just off the corners so only part of each shows
const WEBS = [
  webGeometry({ cx: 90, cy: 40, r: 230, spokes: 16, rings: 7 }),
  webGeometry({ cx: 910, cy: 220, r: 230, spokes: 16, rings: 7 }),
];

// Huge name in the footer. Hover (or tap) and the web spins its threads in,
// the letters jump in a wave and turn red, and a spider drops down on a line.
export default function FooterName() {
  const [on, setOn] = useState(false);

  return (
    <div
      onPointerEnter={(e) => e.pointerType === "mouse" && setOn(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setOn(false)}
      onClick={(e) => e.nativeEvent.pointerType !== "mouse" && setOn((v) => !v)}
      className="relative mt-20 select-none overflow-hidden py-10"
    >
      <svg aria-hidden viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" className="pointer-events-none absolute inset-0 h-full w-full [mask-image:linear-gradient(transparent,#000_25%,#000_75%,transparent)]" fill="none" stroke="#E8EEFA" strokeWidth="1">
        {WEBS.map((w, k) => (
          <motion.g key={k} animate={{ opacity: on ? 0.55 : 0.14, rotate: on ? (k ? -6 : 6) : 0 }} transition={{ duration: 0.8 }} style={{ originX: k ? "91%" : "9%", originY: k ? "85%" : "15%" }}>
            {[...w.spokePaths, ...w.ringPaths].map((d, i) => (
              <motion.path key={d} d={d} initial={false} animate={{ pathLength: on ? 1 : 0.55 }} transition={{ duration: 0.9, delay: on ? i * 0.015 : 0 }} />
            ))}
          </motion.g>
        ))}
        {/* spider dropping on its line */}
        <motion.g initial={false} animate={{ y: on ? 30 : -80 }} transition={{ type: "spring", stiffness: 90, damping: 9 }}>
          <line x1="500" y1="-200" x2="500" y2="0" strokeOpacity=".7" />
          <g transform="translate(500 10) scale(2)">
            <path d="M-4 -3-12-10M-4 0h-11M-4 3-12 9M-3 5-8 14M4 -3 12-10M4 0h11M4 3 12 9M3 5 8 14" strokeLinecap="round" />
            <ellipse cx="0" cy="2" rx="4.5" ry="6" fill="#E5383B" stroke="none" />
            <circle cx="0" cy="-5" r="3" fill="#E8EEFA" stroke="none" />
          </g>
        </motion.g>
      </svg>

      <h2 aria-label="Suyog Gautam" className="relative flex justify-center whitespace-nowrap font-display text-[11vw] font-extrabold leading-none tracking-tighter lg:text-[8.75rem]">
        {[...NAME].map((c, i) => (
          <motion.span key={i} aria-hidden className="inline-block"
            initial={false}
            animate={on ? { y: [0, -28, 0], color: "#E5383B" } : { y: 0, color: "#E8EEFA" }}
            transition={{ y: { duration: 0.5, delay: i * 0.04 }, color: { duration: 0.3, delay: on ? i * 0.04 : 0 } }}>
            {c === " " ? "\u00A0" : c}
          </motion.span>
        ))}
      </h2>
    </div>
  );
}
