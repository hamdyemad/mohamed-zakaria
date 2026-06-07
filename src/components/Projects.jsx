import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ExternalLink, Lock, ArrowUpRight, ChevronRight } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
  }),
};

function ProjectCard({ project, index }) {
  const [hovered, setHovered] = useState(false);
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
      variants={fadeUp}
      custom={index}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative rounded-2xl overflow-hidden border border-stone-200/60 bg-white hover:shadow-2xl hover:shadow-stone-200/40 transition-all duration-500"
    >
      {/* Top gradient bar */}
      <div
        className="h-1.5 w-full"
        style={{ background: `linear-gradient(90deg, ${bgFrom}, ${bgTo})` }}
      />

      <div className="p-6 md:p-8">
        {/* Header row: logo + company badge */}
        <div className="flex items-start justify-between mb-5">
          <div className="flex items-center gap-4">
            {/* Logo container */}
            <div
              className="relative flex items-center justify-center w-14 h-14 rounded-xl overflow-hidden flex-shrink-0"
              style={{
                background: `linear-gradient(135deg, ${bgFrom}, ${bgTo})`,
              }}
            >
              {image ? (
                <img
                  src={image}
                  alt={`${company} logo`}
                  className="w-10 h-10 object-contain"
                />
              ) : (
                <span className="text-white text-xs font-bold tracking-wider">
                  {logoText.split(" ")[0]}
                </span>
              )}
            </div>

            <div>
              <h3 className="font-serif text-xl md:text-2xl text-stone-900 leading-snug group-hover:text-brand-800 transition-colors">
                {title}
              </h3>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-xs font-semibold text-brand-600">
                  {company}
                </span>
                <span className="text-stone-300">·</span>
                <span className="text-xs text-stone-400">{category}</span>
              </div>
            </div>
          </div>

          {/* Restricted badge */}
          {restricted && (
            <span className="flex items-center gap-1 text-[0.6rem] text-stone-400 bg-stone-50 border border-stone-200 rounded-full px-2.5 py-1 flex-shrink-0">
              <Lock size={9} />
              NDA
            </span>
          )}
        </div>

        {/* Description */}
        <p className="text-sm text-stone-500 leading-relaxed mb-5">
          {description}
        </p>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-1.5 mb-6">
          {stack.map((s) => (
            <span
              key={s}
              className="bg-stone-50 text-stone-600 rounded-md px-2.5 py-1 text-xs font-medium border border-stone-200/60 hover:bg-brand-50 hover:text-brand-700 hover:border-brand-200/50 transition-colors cursor-default"
            >
              {s}
            </span>
          ))}
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-3 pt-4 border-t border-stone-100">
          {github && (
            <a
              href={github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-stone-600 hover:text-brand-700 transition-colors"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
              Source Code
              <ArrowUpRight size={12} className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
            </a>
          )}
          {demo && (
            <a
              href={demo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-stone-600 hover:text-brand-700 transition-colors"
            >
              <ExternalLink size={14} />
              Live Demo
              <ArrowUpRight size={12} className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
            </a>
          )}
          {!github && !demo && (
            <span className="text-xs text-stone-400 italic">
              Confidential enterprise project
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects({ data }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="py-28 px-6 bg-white">
      <motion.div
        ref={ref}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.1 } },
        }}
        className="max-w-5xl mx-auto"
      >
        <motion.p variants={fadeUp} className="section-label">
          Featured Work
        </motion.p>
        <motion.h2 variants={fadeUp} className="section-heading">
          Projects &<br />experience
        </motion.h2>

        <div className="grid gap-6">
          {data.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
