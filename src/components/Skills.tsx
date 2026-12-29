import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import {
  Code2,
  Brain,
  Globe,
  BarChart3,
  Database,
  Map,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { staggerItemVariants, staggerVariants } from "@/lib/motion";
import { TiltCard } from "./TiltCard";

interface SkillCategory {
  title: string;
  icon: LucideIcon;
  skills: string[];
  spanClass: string;
}

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Programming Languages",
    icon: Code2,
    skills: ["Python", "Java", "C++", "Go", "SQL", "JavaScript"],
    spanClass: "lg:col-span-2",
  },
  {
    title: "Artificial Intelligence & Machine Learning",
    icon: Brain,
    skills: [
      "PyTorch",
      "TensorFlow",
      "Scikit-learn",
      "Machine Learning",
      "Deep Learning fundamentals",
      "Gemini API integration",
    ],
    spanClass: "lg:col-span-2",
  },
  {
    title: "Web & Backend Development",
    icon: Globe,
    skills: ["Django", "Streamlit", "HTML", "CSS", "REST API integration"],
    spanClass: "lg:col-span-2",
  },
  {
    title: "Data Science & Analytics",
    icon: BarChart3,
    skills: [
      "Pandas",
      "NumPy",
      "Power BI",
      "Microsoft Excel",
      "Plotly",
      "Data Processing",
      "Exploratory Data Analysis",
    ],
    spanClass: "lg:col-span-3",
  },
  {
    title: "Database Technologies",
    icon: Database,
    skills: ["MySQL"],
    spanClass: "lg:col-span-3",
  },
  {
    title: "Geospatial Technologies",
    icon: Map,
    skills: ["Mapbox", "Open-Meteo API", "SoilGrids API"],
    spanClass: "lg:col-span-3",
  },
  {
    title: "Developer Tools",
    icon: Wrench,
    skills: ["Git", "GitHub", "Visual Studio Code"],
    spanClass: "md:col-span-2 lg:col-span-3",
  },
];

export function Skills() {
  return (
    <section id="skills" className="py-20 md:py-24 relative section-alt">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Technical Skills"
          subtitle="Core languages, frameworks, data tools, and APIs used across projects, internships, and academic coursework."
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={staggerVariants}
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5"
        >
          {SKILL_CATEGORIES.map((category) => {
            const Icon = category.icon;
            return (
              <TiltCard
                key={category.title}
                className={`h-full ${category.spanClass}`}
              >
                <motion.div
                  variants={staggerItemVariants}
                  className="surface-card surface-card-interactive rounded-2xl p-6 flex flex-col h-full"
                >
                <div className="flex items-center gap-3 mb-4">
                  <motion.div
                    whileHover={{ rotate: -5, y: -2 }}
                    transition={{ duration: 0.22 }}
                    className="w-9 h-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0"
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </motion.div>
                  <h3 className="text-base font-display font-semibold text-foreground leading-snug">
                    {category.title}
                  </h3>
                </div>

                <motion.ul
                  initial="hidden"
                  whileInView="visible"
                  variants={staggerVariants}
                  viewport={{ once: true, margin: "-30px" }}
                  className="flex flex-wrap gap-2"
                >
                  {category.skills.map((skill) => (
                    <motion.li
                      key={skill}
                      variants={staggerItemVariants}
                      className="skill-chip px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium"
                    >
                      {skill}
                    </motion.li>
                  ))}
                </motion.ul>
                </motion.div>
              </TiltCard>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
