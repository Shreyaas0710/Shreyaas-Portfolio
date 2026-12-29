import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { Briefcase, Calendar } from "lucide-react";
import { slideInVariants, staggerVariants } from "@/lib/motion";
import { TiltCard } from "./TiltCard";

interface ExperienceItem {
  role: string;
  organization: string;
  department?: string;
  period: string;
  badge: string;
  isCurrent?: boolean;
  highlights: string[];
}

const EXPERIENCES: ExperienceItem[] = [
  {
    role: "Technical Intern — AI/Data",
    organization: "National e-Governance Division (NeGD)",
    department:
      "Ministry of Electronics and Information Technology (MeitY), Government of India",
    period: "July 2026 – Present",
    badge: "Current Internship",
    isCurrent: true,
    highlights: [
      "Supporting data ingestion, processing, analysis, and statistical visualisation for e-governance datasets.",
      "Contributing to government portal workflows, technical and application-level testing, and data/application validation.",
      "Identifying and documenting issues while assisting with AI/Data-related internship activities.",
    ],
  },
  {
    role: "In-Plant Trainee — Web Development",
    organization: "Indira Gandhi Centre for Atomic Research (IGCAR)",
    period: "May 2025",
    badge: "In-Plant Training",
    highlights: [
      "Developed the Library Usage Access Analytics System using Python, Django, and MySQL.",
      "Built web application functionality for auditorium and eBook usage analytics.",
      "Created analytics-oriented dashboards with dynamic filtering for library administrators.",
    ],
  },
  {
    role: "Data Science & Machine Learning Intern",
    organization: "YBI Foundation",
    period: "May 2024",
    badge: "Internship",
    highlights: [
      "Completed Python-based data science and machine learning tasks using Pandas and Scikit-learn.",
      "Practiced data preprocessing, model training, and evaluation workflows.",
    ],
  },
];

export function Experience() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start center", "end center"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="experience" className="py-24 md:py-32 relative section-band">
      <div className="max-w-5xl mx-auto px-6 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="Experience"
          title="Where I've contributed."
          subtitle="Hands-on internships and technical training across government, research, and applied data environments."
        />

        <div ref={timelineRef} className="relative">
          {/* Vertical timeline rail */}
          <div
            aria-hidden="true"
            className="absolute left-3.5 md:left-4 top-3 bottom-3 w-px bg-gradient-to-b from-primary/60 via-secondary/40 to-transparent"
          />
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScale, transformOrigin: "top" }}
            className="absolute left-3.5 md:left-4 top-3 bottom-3 w-px bg-gradient-to-b from-primary via-primary/70 to-primary/10"
          />

          <motion.div
            initial="hidden"
            whileInView="visible"
            variants={staggerVariants}
            viewport={{ once: true, margin: "-80px" }}
            className="space-y-8"
          >
            {EXPERIENCES.map((exp, idx) => (
              <TiltCard key={exp.role} className="relative">
              <motion.article
                variants={slideInVariants(idx % 2 === 0 ? -1 : 1)}
                className="relative pl-12 md:pl-14"
              >
                <span
                  aria-hidden="true"
                  className={`absolute left-1.5 md:left-2 top-7 w-4 h-4 rounded-full border-2 border-background-secondary ${
                    exp.isCurrent
                      ? "bg-primary shadow-[0_0_0_5px_rgba(54,213,232,0.16)]"
                      : "bg-secondary/80"
                  }`}
                />

                <div className="cinema-surface cinema-surface-interactive rounded-2xl p-6 sm:p-8">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">
                          <Briefcase className="w-3.5 h-3.5" aria-hidden="true" />
                          {exp.badge}
                        </span>
                      </div>
                      <h3 className="text-xl sm:text-2xl font-display font-bold text-foreground">
                        {exp.role}
                      </h3>
                      <p className="text-sm sm:text-base font-medium text-foreground/90 mt-1">
                        {exp.organization}
                      </p>
                      {exp.department && (
                        <p className="text-xs sm:text-sm text-subtle mt-0.5 leading-snug">
                          {exp.department}
                        </p>
                      )}
                    </div>

                    <span className="tech-pill self-start inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap">
                      <Calendar className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                      {exp.period}
                    </span>
                  </div>

                  <ul className="mt-5 space-y-2.5 text-sm sm:text-base text-muted-foreground leading-relaxed list-disc pl-5 marker:text-secondary/80">
                    {exp.highlights.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </motion.article>
              </TiltCard>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
