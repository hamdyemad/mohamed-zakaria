import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Skills({ data }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-28 px-6 bg-stone-50">
      <motion.div
        ref={ref}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.06 } },
        }}
        className="max-w-5xl mx-auto"
      >
        <motion.p variants={fadeUp} className="section-label">
          Capabilities
        </motion.p>
        <motion.h2 variants={fadeUp} className="section-heading">
          Testing across
          <br />
          <em>the full stack</em>
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {data.map((group, i) => (
            <motion.div
              key={group.group}
              variants={fadeUp}
              custom={i}
              className="card-base p-6 card-hover group cursor-default"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-brand-50 text-xl border border-brand-100/50 group-hover:scale-110 transition-transform duration-300">
                  {group.icon}
                </span>
                <div className="font-semibold text-sm text-stone-800 tracking-wide">
                  {group.group}
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {group.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-stone-50 text-stone-600 rounded-full px-2.5 py-1 text-xs font-medium border border-stone-200/60 group-hover:bg-brand-50 group-hover:text-brand-700 group-hover:border-brand-200/50 transition-colors duration-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
