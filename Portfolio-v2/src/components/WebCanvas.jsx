import { useEffect, useRef } from "react";

const LIFE = 3800; // ms a strand stays on screen
const FLY = 150; // ms for the strand to reach its target
const MAX = 14;
const SKIP = "a,button,input,textarea,select,label,[role=dialog],[data-noweb]";

let audio;
// Synthesized "thwip": a noise burst swept from high to low through a bandpass, plus a low thump.
function thwip() {
  try {
    audio ??= new AudioContext();
    const t = audio.currentTime, len = 0.22;
    const buf = audio.createBuffer(1, audio.sampleRate * len, audio.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const noise = audio.createBufferSource();
    noise.buffer = buf;
    noise.playbackRate.value = 0.9 + Math.random() * 0.2; // slight variation per shot
    const bp = audio.createBiquadFilter();
    bp.type = "bandpass"; bp.Q.value = 6;
    bp.frequency.setValueAtTime(5200, t);
    bp.frequency.exponentialRampToValueAtTime(700, t + len);
    const g = audio.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.5, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    noise.connect(bp).connect(g).connect(audio.destination);
    const thump = audio.createOscillator(), tg = audio.createGain();
    thump.frequency.setValueAtTime(160, t);
    thump.frequency.exponentialRampToValueAtTime(50, t + 0.08);
    tg.gain.setValueAtTime(0.25, t);
    tg.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);
    thump.connect(tg).connect(audio.destination);
    noise.start(t); thump.start(t);
    noise.stop(t + len); thump.stop(t + 0.1);
  } catch { /* no Web Audio: stay silent */ }
}

// Full-page overlay: click/tap anywhere (except controls) to fire a web strand
// from the shooter nozzle, or from below the screen when the shooter is out of view.
export default function WebCanvas() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const strands = [];
    let raf = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = innerWidth * dpr;
      canvas.height = innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (now) => {
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      const sy = scrollY;
      for (let i = strands.length - 1; i >= 0; i--) {
        const s = strands[i];
        const age = now - s.t0;
        if (age > LIFE) { strands.splice(i, 1); continue; }
        const p = Math.min(age / FLY, 1);
        const e = 1 - (1 - p) ** 3;
        const ox = s.ox, oy = s.oy - sy;
        const x = ox + (s.tx - ox) * e, y = s.oy + (s.ty - s.oy) * e - sy;
        const dist = Math.hypot(s.tx - s.ox, s.ty - s.oy);
        const sag = p < 1 ? 0 : Math.min((age - FLY) / 700, 1) * dist * 0.07;
        ctx.globalAlpha = age > LIFE - 900 ? (LIFE - age) / 900 : 1;
        ctx.strokeStyle = "#E8EEFA";
        ctx.lineCap = "round";
        // two fibres so the line reads as silk, not a vector stroke
        for (const [w, off] of [[1.6, 0], [0.6, 4]]) {
          ctx.lineWidth = w;
          ctx.beginPath();
          ctx.moveTo(ox, oy);
          ctx.quadraticCurveTo((ox + x) / 2 + off, (oy + y) / 2 + sag + off, x, y);
          ctx.stroke();
        }
        if (p === 1) {
          ctx.lineWidth = 1;
          ctx.beginPath();
          s.splat.forEach((len, k) => {
            const a = (k / s.splat.length) * Math.PI * 2 + s.rot;
            ctx.moveTo(x, y);
            ctx.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len);
          });
          for (const f of [0.4, 0.75]) {
            s.splat.forEach((len, k) => {
              const a = (k / s.splat.length) * Math.PI * 2 + s.rot;
              const px = x + Math.cos(a) * len * f, py = y + Math.sin(a) * len * f;
              k ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
            });
            ctx.closePath();
          }
          ctx.stroke();
          ctx.fillStyle = "#E5383B";
          ctx.beginPath();
          ctx.arc(x, y, 2.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      raf = strands.length ? requestAnimationFrame(draw) : 0;
    };

    const fire = (e) => {
      if (e.button > 0 || e.target.closest(SKIP)) return;
      const nozzle = document.getElementById("nozzle")?.getBoundingClientRect();
      const visible = nozzle && nozzle.bottom > 0 && nozzle.top < innerHeight;
      const ox = visible ? nozzle.left + nozzle.width / 2 : e.clientX * 0.6 + innerWidth * 0.2;
      const oy = visible ? nozzle.top + nozzle.height / 2 : innerHeight + 10;
      const n = 6 + Math.floor(Math.random() * 3);
      strands.push({
        ox, oy: oy + scrollY, tx: e.clientX, ty: e.clientY + scrollY, t0: performance.now(),
        rot: Math.random() * Math.PI,
        splat: Array.from({ length: n }, () => 12 + Math.random() * 14),
      });
      if (strands.length > MAX) strands.shift();
      thwip();
      window.dispatchEvent(new CustomEvent("webshot"));
      if (!raf) raf = requestAnimationFrame(draw);
    };

    resize();
    addEventListener("resize", resize);
    addEventListener("pointerdown", fire);
    return () => {
      removeEventListener("resize", resize);
      removeEventListener("pointerdown", fire);
      cancelAnimationFrame(raf);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-[60] h-full w-full" />;
}
