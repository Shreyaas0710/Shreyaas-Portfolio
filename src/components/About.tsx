import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { GraduationCap, Compass, BookOpen, MapPin } from "lucide-react";

const INFO_CARDS = [
  {
    title: "Education",
    value: "B.Tech in Computer Science Engineering (Data Science)",
    detail: "Kalasalingam Academy of Research and Education • 2022–2026",
    icon: GraduationCap,
  },
  {
    title: "Professional Focus",
    value: "AI/ML, Software Engineering, Data Science and Analytics",
    detail: "Python applications, backend systems, and data workflows",
    icon: Compass,
  },
  {
    title: "Research Interests",
    value: "Applied AI & Data-Driven Systems",
    detail: "Machine learning, AI application development, and emerging technologies",
    icon: BookOpen,
  },
  {
    title: "Location",
    value: "India",
    detail: "Open to engineering, analytics, and research opportunities",
    icon: MapPin,
  },
];

export function About() {
  return (
    <section id="about" className="py-20 md:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="About"
          subtitle="Background, engineering focus, and current technical work."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 surface-card rounded-2xl p-6 sm:p-8 md:p-10 space-y-5 text-base sm:text-lg text-muted-foreground leading-relaxed"
          >
            <p className="text-foreground">
              I am a Computer Science Engineering (Data Science) graduate interested
              in building practical solutions across artificial intelligence, machine
              learning, software engineering and data analytics.
            </p>
            <p>
              My experience includes developing Python-based applications,
              integrating AI APIs, building data-driven systems and working with
              backend technologies. Through academic projects, internships and
              research, I have explored applications ranging from machine learning
              and geospatial analytics to blockchain-based financial systems.
            </p>
            <p>
              I currently work as a Technical Intern – AI/Data at NeGD, MeitY,
              contributing to data ingestion, processing, analysis and statistical
              visualisation for e-governance applications.
            </p>
          </motion.div>

          {/* Compact Information Cards */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {INFO_CARDS.map((card, idx) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="surface-card surface-card-interactive rounded-xl p-5 flex items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      {card.title}
                    </h3>
                    <p className="text-sm sm:text-base font-semibold text-foreground mt-1 leading-snug">
                      {card.value}
                    </p>
                    <p className="text-xs sm:text-sm text-muted-foreground mt-1 leading-snug">
                      {card.detail}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
