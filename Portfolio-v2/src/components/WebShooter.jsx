import { useEffect, useRef, useState } from "react";
import { animate, motion } from "framer-motion";

const PIVOT = [175, 130]; // rotation centre in SVG units
const SHOTS_PER_CARTRIDGE = 10;

// Original wrist-mounted shooter. Aims at the cursor, recoils on each shot,
// and its fluid window drains and refills.
export default function WebShooter({ className = "" }) {
  const svg = useRef(null);
  const rig = useRef(null);
  const [shots, setShots] = useState(0);
  const [flash, setFlash] = useState(0);

  useEffect(() => {
    let angle = 0, kick = 0, target = 0, flip = 1, side = 1;
    const [px, py] = PIVOT;
    // rotate to aim, recoil along the barrel, and roll over when aiming left so the top stays up
    const apply = () => rig.current?.setAttribute("transform",
      `rotate(${angle} ${px} ${py}) translate(${kick} 0) translate(0 ${py}) scale(1 ${flip}) translate(0 ${-py})`);
    const aim = (e) => {
      const r = svg.current.getBoundingClientRect();
      const cx = r.left + (px / 420) * r.width, cy = r.top + (py / 260) * r.height;
      target = (Math.atan2(e.clientY - cy, e.clientX - cx) * 180) / Math.PI;
      // taps have no hover to aim with first, so snap before the canvas reads the nozzle
      if (e.type === "pointerdown" && e.pointerType !== "mouse") {
        angle = target;
        flip = side = Math.cos((angle * Math.PI) / 180) < 0 ? -1 : 1;
        apply();
      }
    };
    let raf;
    const tick = () => {
      angle += ((((target - angle) % 360) + 540) % 360 - 180) * 0.12; // shortest way round
      const c = Math.cos((angle * Math.PI) / 180);
      if (Math.abs(c) > 0.15) side = Math.sign(c); // dead zone so it doesn't jitter when aiming straight up/down
      flip += (side - flip) * 0.18;
      apply();
      raf = requestAnimationFrame(tick);
    };
    const shot = () => {
      setShots((n) => n + 1);
      setFlash((n) => n + 1);
      animate(-14, 0, { type: "spring", stiffness: 500, damping: 14, onUpdate: (v) => (kick = v) });
    };
    addEventListener("pointermove", aim);
    addEventListener("pointerdown", aim);
    addEventListener("webshot", shot);
    raf = requestAnimationFrame(tick);
    return () => {
      removeEventListener("pointermove", aim);
      removeEventListener("pointerdown", aim);
      removeEventListener("webshot", shot);
      cancelAnimationFrame(raf);
    };
  }, []);

  const level = 1 - (shots % SHOTS_PER_CARTRIDGE) / SHOTS_PER_CARTRIDGE;

  return (
    <svg ref={svg} viewBox="0 0 420 260" overflow="visible" className={className} role="img" aria-label="Wrist-mounted web shooter that aims at your cursor">
      <defs>
        <linearGradient id="metal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2A4A8C" />
          <stop offset=".45" stopColor="#13306B" />
          <stop offset="1" stopColor="#071330" />
        </linearGradient>
        <linearGradient id="sleeve" x1="0" x2="1">
          <stop offset="0" stopColor="#040A1C" stopOpacity="0" />
          <stop offset="1" stopColor="#0B1D47" />
        </linearGradient>
        <linearGradient id="fluid" x1="0" x2="1">
          <stop offset="0" stopColor="#8FA6CC" />
          <stop offset="1" stopColor="#E8EEFA" />
        </linearGradient>
        <pattern id="weave" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <path d="M0 5h10M5 0v10" stroke="#1D4396" strokeWidth=".6" opacity=".5" />
        </pattern>
        <clipPath id="window"><rect x="135" y="58" width="90" height="20" rx="10" /></clipPath>
      </defs>

      <g ref={rig}>
        {/* forearm */}
        <path d="M-40 92 H150 V168 H-40 Z" fill="url(#sleeve)" />
        <path d="M-40 92 H150 V168 H-40 Z" fill="url(#weave)" opacity=".7" />

        {/* cuff */}
        <rect x="60" y="70" width="230" height="120" rx="28" fill="url(#metal)" stroke="#8FA6CC" strokeOpacity=".55" strokeWidth="1.5" />
        <path d="M60 104 H290" stroke="#E8EEFA" strokeOpacity=".08" strokeWidth="14" />
        {/* suit-red bands */}
        <path d="M60 150 H290 V164 H60 Z" fill="#E5383B" opacity=".9" />
        <path d="M60 168 H290" stroke="#E5383B" strokeOpacity=".5" strokeWidth="2" />
        {[112, 152, 192, 232].map((x) => (
          <line key={x} x1={x} y1="78" x2={x} y2="182" stroke="#040A1C" strokeOpacity=".6" strokeWidth="2" />
        ))}
        {[[78, 84], [78, 176], [272, 84], [272, 176]].map(([x, y]) => (
          <circle key={`${x}${y}`} cx={x} cy={y} r="3" fill="#8FA6CC" opacity=".6" />
        ))}

        {/* status LEDs */}
        {[0, 1, 2].map((i) => (
          <motion.circle key={i} cx="88" cy={112 + i * 14} r="3.2" fill={i === 2 && level < 0.35 ? "#E5383B" : "#8FA6CC"}
            animate={{ opacity: [0.35, 1, 0.35] }} transition={{ duration: 1.6, repeat: Infinity, delay: i * 0.25 }} />
        ))}

        {/* cartridge + fluid window */}
        <rect x="120" y="46" width="120" height="44" rx="22" fill="#0B1D47" stroke="#E5383B" strokeOpacity=".8" strokeWidth="1.5" />
        <rect x="135" y="58" width="90" height="20" rx="10" fill="#040A1C" />
        <g clipPath="url(#window)">
          <motion.rect x="135" y="58" height="20" fill="url(#fluid)" animate={{ width: 90 * level }} transition={{ type: "spring", stiffness: 120, damping: 18 }} />
        </g>
        <path d="M142 62 h60" stroke="#fff" strokeOpacity=".35" strokeWidth="2" strokeLinecap="round" />

        {/* nozzle housing */}
        <path d="M286 98 L340 112 Q348 114 348 122 V138 Q348 146 340 148 L286 162 Z" fill="url(#metal)" stroke="#8FA6CC" strokeOpacity=".55" strokeWidth="1.5" />
        <circle cx="352" cy="130" r="9" fill="#040A1C" stroke="#E5383B" strokeWidth="2" />
        <circle id="nozzle" cx="352" cy="130" r="3.5" fill="#E8EEFA" />
        <motion.circle key={flash} cx="356" cy="130" fill="#E8EEFA" initial={{ r: 4, opacity: flash ? 0.9 : 0 }} animate={{ r: 22, opacity: 0 }} transition={{ duration: 0.35 }} />

        {/* trigger pad */}
        <motion.rect key={`t${flash}`} x="196" y="186" width="56" height="14" rx="7" fill="#E5383B" initial={{ y: flash ? 182 : 186 }} animate={{ y: 186 }} transition={{ duration: 0.2 }} />
      </g>
    </svg>
  );
}
