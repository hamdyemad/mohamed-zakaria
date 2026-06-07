import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Mail, Phone, ArrowUpRight } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

const iconMap = {
  Email: Mail,
  Phone: Phone,
};

const LinkedinIcon = ({ size = 15, ...props }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width={size} height={size} {...props}><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
);

const GithubIcon = ({ size = 15, ...props }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width={size} height={size} {...props}><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
);

export default function Contact({ personal, available }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { email, phone, linkedin, github } = personal;

  const links = [
    { label: "Email", href: `mailto:${email}` },
    { label: "LinkedIn", href: linkedin },
    { label: "GitHub", href: github },
    { label: "Phone", href: `tel:${phone.replace(/\s+/g, "")}` },
  ];

  return (
    <section id="contact" className="relative py-28 px-6 bg-stone-900 text-white overflow-hidden">
      {/* decorative gradient */}
      <div
        aria-hidden
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] pointer-events-none opacity-30"
        style={{
          background:
            "radial-gradient(ellipse, rgba(16,185,129,0.15) 0%, transparent 70%)",
        }}
      />

      <motion.div
        ref={ref}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.08 } },
        }}
        className="relative max-w-5xl mx-auto text-center"
      >
        <motion.p variants={fadeUp} className="section-label !text-white/40">
          Let's connect
        </motion.p>
        <motion.h2
          variants={fadeUp}
          className="font-serif text-4xl md:text-5xl text-white leading-[1.1] mb-5"
        >
          Ready to build
          <br />
          <span className="text-brand-400">quality together?</span>
        </motion.h2>
        <motion.p
          variants={fadeUp}
          className="text-sm text-white/50 max-w-lg mx-auto leading-relaxed mb-10 text-balance"
        >
          I'm open to full-time roles, contract work, and consulting in QA
          engineering — especially in banking, fintech, and mobile domains.
        </motion.p>

        {/* availability chips */}
        <motion.div
          variants={fadeUp}
          className="flex flex-wrap justify-center gap-2 mb-10"
        >
          {available.map((chip) => (
            <span
              key={chip}
              className="bg-brand-900/30 border border-brand-700/30 text-white/70 rounded-full px-4 py-1.5 text-xs font-medium"
            >
              {chip}
            </span>
          ))}
        </motion.div>

        {/* contact links */}
        <motion.div
          variants={fadeUp}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {links.map((l) => {
            const Icon = l.label === "LinkedIn" ? LinkedinIcon : l.label === "GitHub" ? GithubIcon : iconMap[l.label] || Mail;
            return (
              <a
                key={l.label}
                href={l.href}
                target={l.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="group inline-flex items-center gap-2.5 bg-white/[0.06] border border-white/[0.08] rounded-full px-6 py-3 text-sm font-medium hover:bg-brand-700 hover:border-brand-700 transition-all duration-300 hover:shadow-lg hover:shadow-brand-700/20"
              >
                <Icon size={15} className="opacity-60 group-hover:opacity-100 transition-opacity" />
                {l.label}
                <ArrowUpRight
                  size={12}
                  className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all"
                />
              </a>
            );
          })}
        </motion.div>

        <motion.hr
          variants={fadeUp}
          className="border-white/[0.06] max-w-xs mx-auto mb-6"
        />
        <motion.p variants={fadeUp} className="text-xs text-white/20">
          Mohamed Zakaria · Maadi, Egypt · Software Quality Engineer
        </motion.p>
      </motion.div>
    </section>
  );
}
