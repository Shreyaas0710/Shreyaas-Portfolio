import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Download, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { track } from "@vercel/analytics/react";
import { CinematicPortrait } from "./CinematicPortrait";

const CV_URL =
  "https://drive.google.com/file/d/1FjjRVnQoxmDHnzCGPMyaUT1wh8CYPWV1/view?usp=drivesdk";

const DISCIPLINES = [
  "AI & Machine Learning",
  "Data Science",
  "Software Engineering",
];

export function Hero() {
  return (
    <section
      id="home"
      className="hero-section relative w-full min-h-[100svh] flex flex-col justify-end md:justify-center overflow-hidden"
    >
      <CinematicPortrait />

      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 sm:px-8 lg:px-10 pt-[44svh] pb-16 md:pt-32 md:pb-24">
        <div className="max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="hero-kicker inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.26em] uppercase mb-5"
          >
            <span className="w-7 h-px bg-[#FF7849]" aria-hidden="true" />
            <span>Hello, I&apos;m Shreyaas.</span>
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="hero-title text-4xl sm:text-6xl lg:text-[4.25rem] font-display font-extrabold tracking-[-0.035em] leading-[1.03]"
          >
            Building Intelligence.
            <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#36D5E8] via-[#8FE4F0] to-[#FF7849]">
              Engineering Possibilities.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="hero-description mt-6 text-base sm:text-lg leading-relaxed max-w-xl"
          >
            I&apos;m a Computer Science graduate working at the intersection of
            Artificial Intelligence, Data Science and Software Engineering. I
            build practical applications, intelligent systems and data-driven
            solutions.
          </motion.p>

          {/* Professional tags */}
          <motion.ul
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24 }}
            aria-label="Core disciplines"
            className="mt-7 flex flex-wrap gap-2"
          >
            {DISCIPLINES.map((tag) => (
              <li
                key={tag}
                className="hero-tag px-3.5 py-1.5 rounded-full text-xs font-medium tracking-wide"
              >
                {tag}
              </li>
            ))}
          </motion.ul>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.32 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <a
              href="#projects"
              className="hero-primary inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold transition-all"
            >
              <span>Explore My Work</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href={CV_URL}
              target="_blank"
              rel="noopener noreferrer"
              title="Shreyaas_Resume_AI & DATA.pdf"
              onClick={() => track("resume_download", { persona: "combined_ai_data" })}
              className="hero-secondary inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold transition-all"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Download Resume</span>
            </a>

            <a
              href="#contact"
              className="hero-link inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-semibold transition-colors"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>Let&apos;s Connect</span>
            </a>
          </motion.div>

          {/* Subtle Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.42 }}
            className="hero-social mt-7 flex items-center gap-5 text-xs font-medium tracking-wider uppercase"
          >
            <a
              href="https://github.com/Shreyaas0710/"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("github_click", { location: "hero" })}
              className="inline-flex items-center gap-2 hover:text-[#F5F7FA] transition-colors"
            >
              <FaGithub className="w-4 h-4" aria-hidden="true" />
              <span>GitHub</span>
            </a>
            <span className="w-1 h-1 rounded-full bg-white/20" aria-hidden="true" />
            <a
              href="https://www.linkedin.com/in/shreyaas0710/"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("linkedin_click", { location: "hero" })}
              className="inline-flex items-center gap-2 hover:text-[#F5F7FA] transition-colors"
            >
              <FaLinkedin className="w-4 h-4" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
          </motion.div>
        </div>
      </div>

      {/* Subtle scroll indicator */}
      <motion.a
        href="#story"
        aria-label="Scroll to storytelling section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        className="hero-scroll hidden sm:flex absolute bottom-7 left-1/2 -translate-x-1/2 z-10 flex-col items-center gap-2 text-[10px] font-medium uppercase tracking-[0.26em] transition-colors"
      >
        <span>Scroll</span>
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
        </motion.span>
      </motion.a>
    </section>
  );
}
