import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { SectionHead } from "../components/Chrome";
import { journey } from "../constant";

// Timeline hung from a single thread that spins out as you scroll.
export default function Journey() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 25 });

  return (
    <section id="journey" className="relative scroll-mt-20 border-y border-steel/10 bg-navy-900/60 py-28 md:py-36">
      <div className="mx-auto max-w-4xl px-5 md:px-8">
        <SectionHead index="04" label="Journey" title="The thread so far." />
        <ol ref={ref} className="relative ml-2 md:ml-0">
          <motion.span aria-hidden style={{ scaleY }} className="absolute left-0 top-0 h-full w-px origin-top bg-gradient-to-b from-signal via-silk/60 to-silk/30 md:left-[9.5rem]" />
          {journey.map((j, i) => (
            <motion.li key={j.title} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.5 }}
              className="relative grid gap-2 pb-14 pl-8 last:pb-0 md:grid-cols-[9.5rem_1fr] md:gap-10 md:pl-0">
              <p className="font-mono text-xs uppercase tracking-widest text-steel md:pt-1 md:text-right md:pr-6">{j.when}</p>
              <span aria-hidden className={`absolute left-0 top-1 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-silk md:left-[9.5rem] ${i === 0 ? "bg-signal" : "bg-navy-950"}`} />
              <div className="md:pl-6">
                <div className="flex items-center gap-3">
                  {j.img && <img src={j.img} alt="" className="h-9 w-9 rounded-full object-cover ring-1 ring-steel/30" />}
                  <div>
                    <h3 className="font-display text-2xl font-bold">{j.title}</h3>
                    <p className="text-sm text-steel">{j.place}</p>
                  </div>
                </div>
                <p className="mt-3 max-w-lg text-steel">{j.desc}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
