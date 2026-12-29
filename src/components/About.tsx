import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { GraduationCap, Briefcase, Cpu, BookOpen } from "lucide-react";
import { staggerItemVariants, staggerVariants } from "@/lib/motion";

const PROFILE_HIGHLIGHTS = [
  {
    label: "Education",
    title: "B.Tech in Computer Science & Engineering (Data Science)",
    detail: "Kalasalingam Academy of Research and Education • May 2026 • CGPA 7.8/10",
    icon: GraduationCap,
  },
  {
    label: "Current Experience",
    title: "Technical Intern — AI/Data, NeGD (MeitY)",
    detail: "Government of India • July 2026 – Present",
    icon: Briefcase,
  },
  {
    label: "Technical Interests",
    title: "AI, ML, Data Analytics & Backend Engineering",
    detail: "Python applications, Generative AI, and intelligent automation",
    icon: Cpu,
  },
  {
    label: "Research Interests",
    title: "Applied AI & Data-Driven Systems",
    detail: "Geospatial analytics, decentralized financial systems, and applied ML",
    icon: BookOpen,
  },
];

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const backgroundY = useTransform(scrollYProgress, [0, 1], [-32, 32]);

  return (
    <section ref={sectionRef} id="about" className="py-24 md:py-32 relative bg-background overflow-hidden">
      <motion.div
        aria-hidden="true"
        style={{ y: backgroundY }}
        className="absolute -right-28 top-16 w-80 h-80 rounded-full border border-primary/10 pointer-events-none"
      />
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="About Me"
          title="More than code. A mindset for solving problems."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Editorial Bio + Subtle Portrait Accent */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            variants={staggerVariants}
            viewport={{ once: true, margin: "-80px" }}
            className="lg:col-span-7 space-y-6"
          >
            <motion.p variants={staggerItemVariants} className="text-lg sm:text-xl text-foreground leading-relaxed font-medium">
              I&apos;m a Computer Science Engineering graduate specializing in
              Data Science, with a strong interest in building intelligent
              applications and solving practical problems through technology.
            </motion.p>
            <motion.p variants={staggerItemVariants} className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              My interests span machine learning, backend development, data
              analytics and emerging AI technologies. I enjoy exploring ideas,
              developing working prototypes and understanding how technology can
              create meaningful impact.
            </motion.p>
            <motion.p variants={staggerItemVariants} className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              I&apos;m continuously strengthening my engineering skills through
              practical projects, research and professional experience.
            </motion.p>

            {/* Compact Portrait & Snapshot Card */}
            <motion.div variants={staggerItemVariants} className="pt-4 flex flex-col sm:flex-row items-start sm:items-center gap-5 cinema-surface rounded-2xl p-5">
              <motion.div
                initial={{ opacity: 0, rotateY: -14, scale: 0.94 }}
                whileInView={{ opacity: 1, rotateY: 0, scale: 1 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformPerspective: 800 }}
                className="w-20 h-20 rounded-xl overflow-hidden border border-border shrink-0 bg-elevated"
              >
                <img
                  src={`${import.meta.env.BASE_URL}images/developer.jpeg`}
                  alt="Shreyaas S"
                  loading="lazy"
                  className="w-full h-full object-cover object-top"
                />
              </motion.div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                  Snapshot
                </p>
                <p className="text-base font-display font-semibold text-foreground mt-1">
                  Shreyaas S • Early-Career Engineer based in India
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  Combining software engineering fundamentals, data science, and
                  applied AI across real-world projects and peer-reviewed research.
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Structured Highlights */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            variants={staggerVariants}
            viewport={{ once: true, margin: "-60px" }}
            className="lg:col-span-5 space-y-4"
          >
            {PROFILE_HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.label}
                  variants={staggerItemVariants}
                  className="cinema-surface cinema-surface-interactive rounded-2xl p-5 flex items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-subtle">
                      {item.label}
                    </p>
                    <h3 className="text-sm sm:text-base font-display font-semibold text-foreground mt-1 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-muted-foreground mt-1 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
