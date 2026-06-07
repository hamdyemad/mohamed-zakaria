import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Award } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function About({ data }) {
  const { paragraphs, certifications } = data;
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-28 px-6 bg-white">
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
          About Me
        </motion.p>
        <motion.h2 variants={fadeUp} className="section-heading">
          Quality at the
          <br />
          <em>heart of everything</em>
        </motion.h2>

        <div className="grid md:grid-cols-5 gap-12 md:gap-16">
          {/* Bio */}
          <motion.div variants={fadeUp} className="md:col-span-3 space-y-5">
            {paragraphs.map((p, i) => (
              <motion.p
                key={i}
                variants={fadeUp}
                custom={i}
                className="text-stone-500 leading-[1.8] text-[0.9rem]"
              >
                {p}
              </motion.p>
            ))}
          </motion.div>

          {/* Certifications */}
          <motion.div variants={fadeUp} className="md:col-span-2">
            <div className="flex items-center gap-2 mb-5">
              <Award size={16} className="text-brand-600" />
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-brand-600">
                Certifications
              </p>
            </div>
            <div className="space-y-3">
              {certifications.map((c, i) => (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  custom={i}
                  className="card-base p-4 card-hover group"
                >
                  <div className="flex items-start gap-3">
                    <span className="flex-shrink-0 bg-brand-50 text-brand-700 rounded-lg px-2.5 py-1.5 text-[0.65rem] font-bold tracking-wider border border-brand-100">
                      {c.badge}
                    </span>
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-stone-700 leading-snug">
                        {c.name}
                      </div>
                      <div className="text-xs text-stone-400 mt-0.5">{c.issuer}</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
