import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, Calendar, MapPin, ArrowRight, ChevronDown, Sparkles } from "lucide-react";

const cardVariants = {
  hidden: { opacity: 0, x: -40, scale: 0.96 },
  visible: (i) => ({
    opacity: 1,
    x: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      delay: i * 0.15,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

const bulletVariants = {
  hidden: { opacity: 0, x: -10 },
  visible: (i) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.3, delay: 0.4 + i * 0.04 },
  }),
};

const glowVariants = {
  rest: { opacity: 0, scale: 0.8 },
  hover: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

const typeColors = {
  "Full-time": { bg: "bg-brand-50", text: "text-brand-700", border: "border-brand-200/60", dot: "bg-brand-500" },
  "Part-time": { bg: "bg-blue-50", text: "text-blue-700", border: "border-blue-200/60", dot: "bg-blue-500" },
  Internship: { bg: "bg-purple-50", text: "text-purple-700", border: "border-purple-200/60", dot: "bg-purple-500" },
};

function BulletItem({ text, index }) {
  return (
    <motion.li
      custom={index}
      variants={bulletVariants}
      className="flex items-start gap-3 text-sm text-stone-500 leading-relaxed"
    >
      <ArrowRight size={14} className="text-brand-400 flex-shrink-0 mt-0.5" />
      <span>{text}</span>
    </motion.li>
  );
}

function ExperienceCard({ item, index }) {
  const colors = typeColors[item.type] || typeColors["Full-time"];

  return (
    <motion.div
      variants={cardVariants}
      custom={index}
      whileHover="hover"
      className="relative group"
    >
      {/* Timeline dot + connector */}
      <div className="absolute left-0 md:left-2 top-8 bottom-0">
        <div className="relative">
          {/* Dot */}
          <motion.div
            variants={{
              rest: { scale: 1 },
              hover: { scale: 1.3, transition: { type: "spring", stiffness: 400 } },
            }}
            className={`w-4 h-4 rounded-full border-[3px] border-white shadow-md z-10 relative ${colors.dot}`}
          />
          {/* Glow ring */}
          <motion.div
            variants={glowVariants}
            className={`absolute -inset-1 rounded-full blur-sm z-0 ${colors.dot}`}
          />
        </div>
        {/* Connector line */}
        <div className="absolute left-[5px] top-5 bottom-[-48px] w-px bg-gradient-to-b from-stone-300 to-transparent" />
      </div>

      {/* Card */}
      <motion.div
        variants={{
          rest: { y: 0 },
          hover: { y: -4, transition: { duration: 0.3 } },
        }}
        className="ml-10 md:ml-14 bg-white border border-stone-200/60 rounded-2xl p-6 md:p-7 hover:shadow-xl hover:shadow-stone-200/40 transition-shadow duration-500"
      >
        {/* Header */}
        <div className="flex flex-wrap items-center gap-2 mb-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-700">
            <Briefcase size={12} />
            {item.company}
          </span>
          <span
            className={`text-[0.6rem] font-semibold px-2 py-0.5 rounded-full border ${colors.bg} ${colors.text} ${colors.border}`}
          >
            {item.type}
          </span>
        </div>

        {/* Role */}
        <h3 className="font-serif text-xl md:text-2xl text-stone-900 mb-2">
          {item.role}
        </h3>

        {/* Meta */}
        <div className="flex flex-wrap items-center gap-3 mb-5 text-xs text-stone-400">
          {item.period && (
            <span className="inline-flex items-center gap-1">
              <Calendar size={11} />
              {item.period}
            </span>
          )}
          {item.location && (
            <span className="inline-flex items-center gap-1">
              <MapPin size={11} />
              {item.location}
            </span>
          )}
        </div>

        {/* Projects (nested) or direct bullets */}
        {item.projects ? (
          <div className="space-y-4">
            {item.projects.map((project, j) => (
              <motion.div
                key={j}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + j * 0.1 }}
                className="bg-stone-50/80 border border-stone-100 rounded-xl p-4 hover:bg-stone-50 transition-colors"
              >
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-5 h-5 rounded-md bg-brand-100 flex items-center justify-center">
                    <ChevronDown size={12} className="text-brand-600" />
                  </div>
                  <span className="text-sm font-semibold text-stone-700">
                    {project.name}
                  </span>
                </div>
                <ul className="space-y-2">
                  {project.bullets.map((b, k) => (
                    <BulletItem key={k} text={b} index={k} />
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        ) : (
          <ul className="space-y-2.5">
            {item.bullets.map((b, j) => (
              <BulletItem key={j} text={b} index={j} />
            ))}
          </ul>
        )}
      </motion.div>
    </motion.div>
  );
}

export default function Experience({ data }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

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
        {/* Section header */}
        <motion.div
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
          }}
          className="mb-14"
        >
          <div className="inline-flex items-center gap-2 mb-3">
            <Sparkles size={14} className="text-brand-500" />
            <span className="section-label mb-0">Career Timeline</span>
          </div>
          <h2 className="section-heading mb-0">
            Where I've
            <br />
            <em>been building</em>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {data.map((item, i) => (
            <ExperienceCard key={i} item={item} index={i} />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
