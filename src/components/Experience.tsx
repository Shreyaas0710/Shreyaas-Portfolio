import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { Briefcase, Calendar } from "lucide-react";

interface ExperienceItem {
  role: string;
  organization: string;
  department?: string;
  period: string;
  type: string;
  isCurrent?: boolean;
  highlights: string[];
}

const EXPERIENCES: ExperienceItem[] = [
  {
    role: "Technical Intern – AI/Data",
    organization: "National e-Governance Division (NeGD)",
    department: "Ministry of Electronics and Information Technology (MeitY), Government of India",
    period: "July 2026 – Present",
    type: "Internship",
    isCurrent: true,
    highlights: [
      "Contributing to data ingestion and data processing workflows for e-governance applications.",
      "Performing data analysis and statistical visualisation of ingested datasets.",
      "Supporting work involving AI-related data and e-governance application requirements.",
    ],
  },
  {
    role: "In-Plant Trainee – Web Development",
    organization: "Indira Gandhi Centre for Atomic Research (IGCAR)",
    period: "May 2025",
    type: "In-Plant Training",
    highlights: [
      "Developed a Library Usage Access Analytics System using Python, Django, and MySQL.",
      "Implemented application functionality for auditorium and eBook usage analytics.",
      "Built analytical dashboards with dynamic filtering capabilities for library administrators.",
    ],
  },
  {
    role: "Data Science & Machine Learning Intern",
    organization: "YBI Foundation",
    period: "May 2024",
    type: "Internship",
    highlights: [
      "Completed Python-based data science and machine learning tasks using Pandas and Scikit-learn.",
      "Worked on data preprocessing, model training, and evaluation workflows.",
    ],
  },
];

export function Experience() {
  return (
    <section id="experience" className="py-20 md:py-24 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Experience"
          subtitle="Internships and technical training across government, research, and data science environments."
        />

        <div className="relative">
          {/* Vertical Timeline Rail */}
          <div
            aria-hidden="true"
            className="absolute left-3.5 md:left-4 top-2 bottom-2 w-px bg-border"
          />

          <div className="space-y-8">
            {EXPERIENCES.map((exp, idx) => (
              <motion.article
                key={exp.role}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="relative pl-11 md:pl-14"
              >
                {/* Timeline Marker */}
                <span
                  aria-hidden="true"
                  className={`absolute left-1.5 md:left-2 top-6 w-4 h-4 rounded-full border-2 border-background ${
                    exp.isCurrent ? "bg-primary ring-4 ring-primary/15" : "bg-muted-foreground/60"
                  }`}
                />

                <div className="surface-card surface-card-interactive rounded-2xl p-6 sm:p-7">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 text-primary mb-1.5">
                        <Briefcase className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span className="text-xs font-semibold uppercase tracking-wider">
                          {exp.type}
                        </span>
                        {exp.isCurrent && (
                          <span className="ml-1 inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-primary/10 text-primary border border-primary/25">
                            <span className="w-1.5 h-1.5 rounded-full bg-primary" aria-hidden="true" />
                            Current
                          </span>
                        )}
                      </div>
                      <h3 className="text-xl font-display font-bold text-foreground">
                        {exp.role}
                      </h3>
                      <p className="text-sm sm:text-base font-medium text-foreground/90 mt-1">
                        {exp.organization}
                      </p>
                      {exp.department && (
                        <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
                          {exp.department}
                        </p>
                      )}
                    </div>

                    <div className="skill-chip inline-flex items-center gap-2 self-start px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium text-muted-foreground whitespace-nowrap">
                      <Calendar className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{exp.period}</span>
                    </div>
                  </div>

                  <ul className="mt-5 space-y-2 text-sm sm:text-base text-muted-foreground leading-relaxed list-disc pl-5 marker:text-primary/70">
                    {exp.highlights.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
