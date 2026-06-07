import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Lock, ArrowUpRight, Layers } from "lucide-react";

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

const tagVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: (i) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: 0.3, delay: 0.3 + i * 0.03 },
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

function ProjectCard({ project, index }) {
  const {
    company,
    category,
    title,
    description,
    stack,
    github,
    demo,
    bgFrom,
    bgTo,
    logoText,
    image,
    restricted,
  } = project;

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
            className="w-4 h-4 rounded-full border-[3px] border-white shadow-md z-10 relative"
            style={{ background: `linear-gradient(135deg, ${bgFrom}, ${bgTo})` }}
          />
          {/* Glow ring */}
          <motion.div
            variants={glowVariants}
            className="absolute -inset-1 rounded-full blur-sm z-0"
            style={{ background: `linear-gradient(135deg, ${bgFrom}, ${bgTo})` }}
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
        className="ml-10 md:ml-14 bg-white border border-stone-200/60 rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-stone-200/40 transition-shadow duration-500"
      >
        {/* Gradient accent bar */}
        <div
          className="h-1 w-full"
          style={{ background: `linear-gradient(90deg, ${bgFrom}, ${bgTo})` }}
        />

        <div className="p-6 md:p-7">
          {/* Header */}
          <div className="flex items-start gap-4 mb-4">
            {/* Logo */}
            <motion.div
              variants={{
                rest: { rotate: 0 },
                hover: { rotate: -3, transition: { type: "spring", stiffness: 300 } },
              }}
              className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center overflow-hidden shadow-sm"
              style={{ background: `linear-gradient(135deg, ${bgFrom}, ${bgTo})` }}
            >
              {image ? (
                <img src={image} alt={`${company} logo`} className="w-8 h-8 object-contain" />
              ) : (
                <span className="text-white text-[0.6rem] font-bold tracking-wider">
                  {logoText.split(" ")[0]}
                </span>
              )}
            </motion.div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[0.65rem] font-bold uppercase tracking-[0.15em] text-brand-600">
                  {company}
                </span>
                <span className="text-stone-300">·</span>
                <span className="text-[0.65rem] text-stone-400">{category}</span>
              </div>
              <h3 className="font-serif text-lg md:text-xl text-stone-900 leading-snug group-hover:text-brand-800 transition-colors duration-300">
                {title}
              </h3>
            </div>

            {restricted && (
              <span className="flex items-center gap-1 text-[0.6rem] text-stone-400 bg-stone-50 border border-stone-200 rounded-full px-2 py-0.5 flex-shrink-0">
                <Lock size={8} />
                NDA
              </span>
            )}
          </div>

          {/* Description */}
          <p className="text-sm text-stone-500 leading-relaxed mb-5">
            {description}
          </p>

          {/* Tech stack — animated tags */}
          <div className="flex flex-wrap gap-1.5 mb-5">
            {stack.map((s, i) => (
              <motion.span
                key={s}
                custom={i}
                variants={tagVariants}
                className="bg-stone-50 text-stone-600 rounded-lg px-2.5 py-1 text-xs font-medium border border-stone-200/60 group-hover:bg-brand-50 group-hover:text-brand-700 group-hover:border-brand-200/50 transition-colors duration-300 cursor-default"
              >
                {s}
              </motion.span>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4 pt-4 border-t border-stone-100">
            {github && (
              <a
                href={github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-stone-500 hover:text-brand-700 transition-colors"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
                Source Code
                <ArrowUpRight size={12} className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
              </a>
            )}
            {demo && (
              <a
                href={demo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-stone-500 hover:text-brand-700 transition-colors"
              >
                <ExternalLink size={14} />
                Live Demo
                <ArrowUpRight size={12} className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
              </a>
            )}
            {!github && !demo && (
              <span className="flex items-center gap-1.5 text-xs text-stone-400 italic">
                <Lock size={10} />
                Confidential enterprise project
              </span>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects({ data }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="projects" className="py-28 px-6 bg-white">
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
            <Layers size={14} className="text-brand-500" />
            <span className="section-label mb-0">Featured Work</span>
          </div>
          <h2 className="section-heading mb-0">
            Projects &<br />
            <em>experience</em>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {data.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
