import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, Calendar, ArrowRight } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
  }),
};

const typeColors = {
  "Full-time": "bg-brand-50 text-brand-700 border-brand-200/60",
  Contract: "bg-amber-50 text-amber-700 border-amber-200/60",
  "Part-time": "bg-blue-50 text-blue-700 border-blue-200/60",
};

export default function Experience({ data }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="py-28 px-6 bg-stone-50">
      <motion.div
        ref={ref}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.08 } },
        }}
        className="max-w-5xl mx-auto"
      >
        <motion.p variants={fadeUp} className="section-label">
          Career Timeline
        </motion.p>
        <motion.h2 variants={fadeUp} className="section-heading">
          Where I've
          <br />
          <em>been building</em>
        </motion.h2>

        <div className="relative">
          {data.map((item, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              custom={i}
              className="relative pl-8 md:pl-12 pb-12 last:pb-0 group"
            >
              {/* Timeline connector */}
              {i < data.length - 1 && (
                <div className="absolute left-[11px] md:left-[15px] top-10 bottom-0 w-px bg-gradient-to-b from-brand-300 to-stone-200" />
              )}

              {/* Timeline dot */}
              <div className="absolute left-0 md:left-1 top-1.5 w-6 h-6 rounded-full bg-white border-2 border-brand-400 flex items-center justify-center group-hover:border-brand-500 group-hover:shadow-md group-hover:shadow-brand-100 transition-all duration-300">
                <div className="w-2 h-2 rounded-full bg-brand-400 group-hover:bg-brand-500 transition-colors" />
              </div>

              {/* Card */}
              <div className="bg-white border border-stone-200/60 rounded-2xl p-6 md:p-7 hover:shadow-lg hover:shadow-stone-200/40 hover:-translate-y-0.5 transition-all duration-400">
                {/* Header */}
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-700">
                    <Briefcase size={12} />
                    {item.company}
                  </span>
                  <span
                    className={`text-[0.6rem] font-semibold px-2 py-0.5 rounded-full border ${
                      typeColors[item.type] || "bg-stone-50 text-stone-500 border-stone-200"
                    }`}
                  >
                    {item.type}
                  </span>
                  {item.period && (
                    <span className="inline-flex items-center gap-1 text-xs text-stone-400 ml-auto">
                      <Calendar size={11} />
                      {item.period}
                    </span>
                  )}
                </div>

                {/* Role */}
                <h3 className="font-serif text-xl md:text-2xl text-stone-900 mb-4">
                  {item.role}
                </h3>

                {/* Bullets */}
                <ul className="space-y-2.5">
                  {item.bullets.map((b, j) => (
                    <li
                      key={j}
                      className="flex items-start gap-3 text-sm text-stone-500 leading-relaxed"
                    >
                      <ArrowRight
                        size={14}
                        className="text-brand-400 flex-shrink-0 mt-0.5"
                      />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
