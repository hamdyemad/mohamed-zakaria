import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Mail } from "lucide-react";

const links = ["About", "Skills", "Projects", "Experience", "Contact"];

export default function Navbar({ email }) {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = links.map((l) => document.getElementById(l.toLowerCase()));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((s) => s && observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const handleClick = (e, id) => {
    e.preventDefault();
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-stone-50/80 backdrop-blur-xl shadow-[0_1px_3px_rgba(0,0,0,0.04)] border-b border-stone-200/50"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <a
            href="#hero"
            onClick={(e) => handleClick(e, "hero")}
            className="font-serif text-xl text-brand-800 tracking-tight hover:text-brand-600 transition-colors"
          >
            MZ<span className="text-brand-400">.</span>
          </a>

          <ul className="hidden md:flex items-center gap-1">
            {links.map((l) => {
              const id = l.toLowerCase();
              const isActive = active === id;
              return (
                <li key={l}>
                  <a
                    href={`#${id}`}
                    onClick={(e) => handleClick(e, id)}
                    className={`relative px-3 py-2 text-[0.8rem] font-medium tracking-wide transition-colors rounded-lg ${
                      isActive
                        ? "text-brand-700"
                        : "text-stone-500 hover:text-stone-900"
                    }`}
                  >
                    {l}
                    {isActive && (
                      <motion.span
                        layoutId="activeNav"
                        className="absolute inset-0 bg-brand-50 rounded-lg -z-10"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-3">
            <a
              href={`mailto:${email}`}
              className="hidden md:inline-flex items-center gap-2 bg-stone-900 text-white text-sm font-medium px-5 py-2 rounded-full hover:bg-brand-800 transition-all duration-300 hover:shadow-lg hover:shadow-brand-900/20"
            >
              <Mail size={14} />
              Hire me
            </a>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 text-stone-600 hover:text-stone-900 transition-colors"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-16 z-40 bg-stone-50/95 backdrop-blur-xl border-b border-stone-200/50 shadow-lg md:hidden"
          >
            <div className="max-w-5xl mx-auto px-6 py-4 flex flex-col gap-1">
              {links.map((l) => {
                const id = l.toLowerCase();
                return (
                  <a
                    key={l}
                    href={`#${id}`}
                    onClick={(e) => handleClick(e, id)}
                    className={`px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                      active === id
                        ? "bg-brand-50 text-brand-700"
                        : "text-stone-600 hover:bg-stone-100"
                    }`}
                  >
                    {l}
                  </a>
                );
              })}
              <a
                href={`mailto:${email}`}
                className="mt-2 flex items-center justify-center gap-2 bg-stone-900 text-white text-sm font-medium px-5 py-3 rounded-xl"
              >
                <Mail size={14} />
                Hire me
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
