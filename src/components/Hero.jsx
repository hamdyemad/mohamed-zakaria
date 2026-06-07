import { motion } from "framer-motion";
import { ArrowDown, Sparkles } from "lucide-react";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.3 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero({ data }) {
  const { name, title, bio, stats } = data;
  const [first, last] = name.split(" ");

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-20 px-6 bg-stone-50 overflow-hidden"
    >
      {/* decorative elements */}
      <div
        aria-hidden
        className="absolute top-[-15%] right-[-8%] w-[600px] h-[600px] rounded-full pointer-events-none opacity-60"
        style={{
          background:
            "radial-gradient(circle, rgba(16,185,129,0.08) 0%, transparent 70%)",
        }}
      />
      <div
        aria-hidden
        className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] rounded-full pointer-events-none opacity-40"
        style={{
          background:
            "radial-gradient(circle, rgba(16,185,129,0.05) 0%, transparent 70%)",
        }}
      />
      <span
        aria-hidden
        className="absolute bottom-0 right-0 font-serif text-[14rem] md:text-[18rem] leading-none select-none pointer-events-none opacity-[0.03]"
      >
        QA
      </span>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative max-w-5xl mx-auto w-full"
      >
        {/* availability badge */}
        <motion.div variants={fadeUp} className="mb-8">
          <span className="badge-emerald">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-500" />
            </span>
            Available for new opportunities
          </span>
        </motion.div>

        {/* name */}
        <motion.h1
          variants={fadeUp}
          className="font-serif text-6xl sm:text-7xl md:text-8xl lg:text-9xl leading-[0.9] text-stone-900 tracking-tight mb-4"
        >
          {first}
          <br />
          <span className="text-brand-700">{last}</span>
        </motion.h1>

        {/* title */}
        <motion.p
          variants={fadeUp}
          className="text-lg md:text-xl font-light text-stone-400 mb-5 tracking-wide"
        >
          {title}
        </motion.p>

        {/* bio */}
        <motion.p
          variants={fadeUp}
          className="text-base text-stone-500 max-w-xl leading-relaxed mb-10 text-balance"
        >
          {bio}
        </motion.p>

        {/* CTAs */}
        <motion.div variants={fadeUp} className="flex flex-wrap gap-3 mb-16">
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 bg-stone-900 text-white text-sm font-medium px-7 py-3.5 rounded-full hover:bg-brand-800 transition-all duration-300 hover:shadow-xl hover:shadow-brand-900/20 hover:-translate-y-0.5"
          >
            View Projects
            <ArrowDown size={14} className="group-hover:translate-y-0.5 transition-transform" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-stone-700 text-sm font-medium px-7 py-3.5 rounded-full border border-stone-200 hover:border-stone-400 hover:bg-white transition-all duration-300 hover:-translate-y-0.5"
          >
            Get in touch
          </a>
        </motion.div>

        {/* stats */}
        <motion.div
          variants={fadeUp}
          className="flex flex-wrap gap-10 md:gap-14 pt-8 border-t border-stone-200/80"
        >
          {stats.map((s, i) => (
            <div key={s.label} className="group">
              <div className="font-serif text-3xl md:text-4xl text-brand-800 group-hover:text-brand-600 transition-colors">
                {s.num}
              </div>
              <div className="text-[0.65rem] font-semibold uppercase tracking-[0.15em] text-stone-400 mt-1">
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
