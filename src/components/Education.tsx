import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { GraduationCap, Calendar, MapPin, Award } from "lucide-react";
import { revealVariants } from "@/lib/motion";
import { TiltCard } from "./TiltCard";

export function Education() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 45%"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="education" className="py-20 md:py-24 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Education"
          subtitle="Academic background in computer science and data science."
        />

        <div ref={timelineRef} className="relative pl-6 sm:pl-8">
          <div aria-hidden="true" className="absolute left-2 sm:left-3 top-2 bottom-2 w-px bg-border" />
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScale, transformOrigin: "top" }}
            className="absolute left-2 sm:left-3 top-2 bottom-2 w-px bg-gradient-to-b from-primary to-primary/20 origin-top"
          />
          <TiltCard>
          <motion.article
            initial="hidden"
            whileInView="visible"
            variants={revealVariants}
            viewport={{ once: true, margin: "-60px" }}
            className="surface-card surface-card-interactive rounded-2xl p-6 sm:p-8 md:p-10"
          >
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-0.5">
                <GraduationCap className="w-6 h-6" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-display font-bold text-foreground leading-snug">
                  Kalasalingam Academy of Research and Education (KARE)
                </h3>
                <p className="text-base sm:text-lg font-medium text-foreground/90 mt-1">
                  Bachelor of Technology (B.Tech) – Computer Science Engineering
                  (Data Science)
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-primary" aria-hidden="true" />
                    2022–2026 (Graduated May 2026)
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-primary" aria-hidden="true" />
                    India
                  </span>
                </div>
              </div>
            </div>

            <div className="self-start md:self-center inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-muted border border-border shrink-0">
              <Award className="w-4 h-4 text-primary" aria-hidden="true" />
              <div>
                <p className="text-[11px] uppercase tracking-wider text-muted-foreground font-medium">
                  CGPA
                </p>
                <p className="text-lg font-display font-bold text-foreground leading-none mt-0.5">
                  7.8 / 10
                </p>
              </div>
            </div>
          </div>
          </motion.article>
          </TiltCard>
        </div>
      </div>
    </section>
  );
}
