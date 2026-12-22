import { motion } from "framer-motion";
import Tilt from "react-parallax-tilt";
import { SectionHead } from "../components/Chrome";
import profile from "../assets/profile1.jpg";

// Origin story told as three comic panels.
const PANELS = [
  { n: "01", title: "The bite", text: "Started with C, C++ and competitive programming. Learned that clean logic beats clever tricks." },
  { n: "02", title: "Learning to swing", text: "Went full stack with React, Node, Express and MongoDB. Shipped stores, platforms and a proctoring system." },
  { n: "03", title: "Now", text: "AI engineer. I build RAG chatbots with LangChain that run in production, and train supervised ML models for classification and regression." },
];

export default function About() {
  return (
    <section id="about" className="relative mx-auto max-w-6xl scroll-mt-20 px-5 py-28 md:px-8 md:py-36">
      <SectionHead index="01" label="Origin" title={<>Every engineer has an <em className="font-normal italic text-steel">origin story.</em></>} />

      <div className="grid gap-4 md:grid-cols-6 md:grid-rows-2">
        <motion.figure initial={{ opacity: 0, rotate: -2, y: 30 }} whileInView={{ opacity: 1, rotate: -1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="md:col-span-2 md:row-span-2">
          <Tilt tiltMaxAngleX={8} tiltMaxAngleY={8} glareEnable glareMaxOpacity={0.15} glareColor="#E8EEFA" className="h-full">
            <div className="relative h-full min-h-[22rem] overflow-hidden rounded-2xl border-2 border-silk/80 bg-navy-800">
              <img src={profile} alt="Suyog Gautam" className="absolute inset-0 h-full w-full object-cover mix-blend-luminosity" />
              <div className="halftone absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/20 to-navy-700/30" />
              <figcaption className="absolute bottom-4 left-4 right-4 rounded-md bg-silk px-3 py-2 font-mono text-[11px] uppercase tracking-widest text-navy-950">
                Suyog Gautam · Solo developer
              </figcaption>
            </div>
          </Tilt>
        </motion.figure>

        {PANELS.map((p, i) => (
          <motion.article
            key={p.n}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 * i, duration: 0.6 }}
            className={`halftone group relative overflow-hidden rounded-2xl border-2 p-6 transition-colors md:p-8 ${i === 2 ? "border-signal bg-gradient-to-br from-signal/25 via-navy-900 to-navy-900 md:col-span-4" : "border-silk/80 bg-navy-900 hover:border-signal md:col-span-2"}`}
          >
            <span className="absolute right-5 top-4 font-display text-6xl font-extrabold text-silk/[0.06] transition group-hover:text-signal/20">{p.n}</span>
            <p className="mb-8 inline-block -rotate-2 bg-signal px-2 py-1 font-mono text-[11px] uppercase tracking-widest text-white">Panel {p.n}</p>
            <h3 className="font-display text-2xl font-bold md:text-3xl">{p.title}</h3>
            <p className="mt-3 max-w-md text-steel">{p.text}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
