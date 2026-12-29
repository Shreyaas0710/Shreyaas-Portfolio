import { motion } from "framer-motion";
import { ArrowRight, BookOpen, Download, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { track } from "@vercel/analytics/react";

const TECH_KEYWORDS = [
  "Python",
  "Machine Learning",
  "Software Development",
  "Data Analytics",
  "Django",
  "SQL",
];

const CV_URL =
  "https://drive.google.com/file/d/1FjjRVnQoxmDHnzCGPMyaUT1wh8CYPWV1/view?usp=drivesdk";

export function Hero() {
  return (
    <section
      id="home"
      className="relative w-full min-h-[calc(100svh-1rem)] flex items-center pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24"
    >
      {/* Subtle architectural warm-teal backdrop depth for light mode only */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none dark:hidden"
        style={{
          background:
            "radial-gradient(ellipse 60% 55% at 78% 42%, rgba(16, 102, 121, 0.06), transparent 70%), radial-gradient(ellipse 50% 45% at 15% 20%, rgba(46, 59, 110, 0.035), transparent 65%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Primary Identity & Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 xl:col-span-8 order-2 lg:order-1 text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-border bg-card shadow-[0_1px_2px_rgba(20,26,36,0.05)] dark:shadow-none text-xs sm:text-sm font-medium text-foreground/80 dark:text-muted-foreground mb-5">
              <span className="w-2 h-2 rounded-full bg-primary shrink-0" aria-hidden="true" />
              <span>B.Tech CSE (Data Science) Graduate • India</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold tracking-[-0.03em] text-foreground leading-[1.08]">
              Shreyaas S
            </h1>

            <p className="mt-3 text-xl sm:text-2xl lg:text-3xl font-display font-semibold text-gradient tracking-tight">
              AI, Data &amp; Software Engineering
            </p>

            <p className="mt-6 text-base sm:text-lg text-foreground/75 dark:text-muted-foreground leading-relaxed max-w-2xl mx-auto lg:mx-0">
              I am a Computer Science Engineering graduate interested in building
              practical software applications, AI-powered solutions and
              data-driven systems. I work across Python development, machine
              learning, backend applications and data analytics, combining
              engineering fundamentals with an interest in emerging technologies.
            </p>

            {/* Technology Keywords */}
            <ul
              aria-label="Core technology focus areas"
              className="mt-6 flex flex-wrap justify-center lg:justify-start gap-2"
            >
              {TECH_KEYWORDS.map((keyword) => (
                <li
                  key={keyword}
                  className="px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium bg-card dark:bg-muted text-foreground/90 border border-border shadow-[0_1px_2px_rgba(20,26,36,0.04)] dark:shadow-none"
                >
                  {keyword}
                </li>
              ))}
            </ul>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-wrap justify-center lg:justify-start gap-3">
              <a
                href={CV_URL}
                target="_blank"
                rel="noopener noreferrer"
                title="Shreyaas_Resume_AI & DATA.pdf"
                onClick={() => track("resume_download", { persona: "combined_ai_data" })}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm sm:text-base font-semibold bg-primary text-primary-foreground hover:opacity-92 transition-all shadow-[0_1px_2px_rgba(20,26,36,0.12),0_4px_12px_rgba(16,102,121,0.18)] dark:shadow-sm"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Download CV</span>
              </a>

              <a
                href="#projects"
                className="btn-secondary-surface inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm sm:text-base font-semibold transition-colors"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="btn-secondary-surface inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm sm:text-base font-semibold transition-colors"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>Contact Me</span>
              </a>
            </div>

            {/* Secondary Profile & Publication Links */}
            <div className="mt-7 pt-6 border-t border-border flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-3 text-sm font-medium">
              <a
                href="https://github.com/Shreyaas0710"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track("github_click", { location: "hero" })}
                className="inline-flex items-center gap-2 text-foreground/75 dark:text-muted-foreground hover:text-primary transition-colors"
              >
                <FaGithub className="w-4 h-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href="https://www.linkedin.com/in/shreyaas0710/"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track("linkedin_click", { location: "hero" })}
                className="inline-flex items-center gap-2 text-foreground/75 dark:text-muted-foreground hover:text-primary transition-colors"
              >
                <FaLinkedin className="w-4 h-4" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <a
                href="#research"
                className="inline-flex items-center gap-2 text-foreground/75 dark:text-muted-foreground hover:text-primary transition-colors"
              >
                <BookOpen className="w-4 h-4" aria-hidden="true" />
                <span>Research Publications</span>
              </a>
            </div>
          </motion.div>

          {/* Clean Portrait Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-5 xl:col-span-4 order-1 lg:order-2 flex justify-center lg:justify-end"
          >
            <div className="relative w-56 sm:w-64 md:w-72 lg:w-full max-w-[340px]">
              <div className="p-2 dark:p-0 rounded-2xl bg-card dark:bg-transparent border border-border dark:border-0 shadow-[0_8px_28px_rgba(20,26,36,0.08)] dark:shadow-none">
                <div className="aspect-[4/5] rounded-xl dark:rounded-2xl overflow-hidden border border-border/60 dark:border-border bg-muted shadow-none dark:shadow-md">
                  <img
                    src={`${import.meta.env.BASE_URL}images/developer.jpeg`}
                    alt="Portrait of Shreyaas S"
                    className="w-full h-full object-cover object-top"
                    loading="eager"
                  />
                </div>
              </div>
              <div className="mt-3 px-4 py-2.5 rounded-xl surface-card flex items-center justify-between text-xs sm:text-sm">
                <span className="text-muted-foreground">Current Role</span>
                <span className="font-semibold text-foreground">Technical Intern — NeGD</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
