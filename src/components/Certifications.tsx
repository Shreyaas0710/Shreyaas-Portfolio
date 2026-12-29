import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import {
  ShieldCheck,
  Award,
  ExternalLink,
  BookOpen,
  FileText,
} from "lucide-react";
import { staggerItemVariants, staggerVariants } from "@/lib/motion";
import { TiltCard } from "./TiltCard";

interface CertificationItem {
  title: string;
  issuer: string;
  note?: string;
}

interface AchievementItem {
  title: string;
  detail: string;
  url?: string;
  linkLabel?: string;
  kind: "publication" | "patent";
}

const CERTIFICATIONS: CertificationItem[] = [
  {
    title: "Oracle Cloud Infrastructure 2023 AI Foundations Associate",
    issuer: "Oracle",
    note: "Earned credential (2023)",
  },
  {
    title: "Introduction to Data Science",
    issuer: "Infosys",
  },
  {
    title: "Data Science",
    issuer: "Great Learning",
  },
  {
    title: "Database Management Systems using SQL",
    issuer: "CodeChef",
  },
  {
    title: "Design and Analysis of Algorithms",
    issuer: "CodeChef",
  },
];

const ACHIEVEMENTS: AchievementItem[] = [
  {
    title: "IEEE Research Publication",
    detail:
      "Geo-Potential based Smart Land Analyzer — ICICNIS, IEEE Xplore (December 2025)",
    url: "https://ieeexplore.ieee.org/document/11315533",
    linkLabel: "View on IEEE Xplore",
    kind: "publication",
  },
  {
    title: "Springer Research Publication",
    detail:
      "Architectural Design and Implementation of INGRION — SmartCom 2026, Springer proceedings (pp. 160–169)",
    url: "https://link.springer.com/chapter/10.1007/978-3-032-28293-4_16",
    linkLabel: "View on Springer",
    kind: "publication",
  },
  {
    title: "Published Indian Patent Application — 202641003058",
    detail:
      "Published Indian patent application related to the INGRION blockchain-based financial transaction system (not yet granted).",
    kind: "patent",
  },
];

export function Certifications() {
  return (
    <section
      id="certifications"
      className="py-20 md:py-24 relative section-alt"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Certifications & Achievements"
          subtitle="Completed courses, certifications, published research, and patent application."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Achievements */}
          <div className="lg:col-span-6">
            <h3 className="text-lg font-display font-semibold text-foreground mb-5 flex items-center gap-2.5">
              <Award className="w-5 h-5 text-primary" aria-hidden="true" />
              <span>Achievements</span>
            </h3>

            <motion.div
              initial="hidden"
              whileInView="visible"
              variants={staggerVariants}
              viewport={{ once: true, margin: "-60px" }}
              className="space-y-4"
            >
              {ACHIEVEMENTS.map((item) => (
                <TiltCard key={item.title}>
                <motion.div
                  variants={staggerItemVariants}
                  className="surface-card surface-card-interactive rounded-xl p-5 flex items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-0.5">
                    {item.kind === "publication" ? (
                      <BookOpen className="w-5 h-5" aria-hidden="true" />
                    ) : (
                      <FileText className="w-5 h-5" aria-hidden="true" />
                    )}
                  </div>
                  <div className="min-w-0 flex-grow">
                    <h4 className="text-sm sm:text-base font-semibold text-foreground">
                      {item.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-muted-foreground mt-1 leading-relaxed">
                      {item.detail}
                    </p>
                    {item.url && (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2.5 inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-primary hover:underline"
                      >
                        <span>{item.linkLabel ?? "View Record"}</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </motion.div>
                </TiltCard>
              ))}
            </motion.div>
          </div>

          {/* Certifications */}
          <div className="lg:col-span-6">
            <h3 className="text-lg font-display font-semibold text-foreground mb-5 flex items-center gap-2.5">
              <ShieldCheck className="w-5 h-5 text-primary" aria-hidden="true" />
              <span>Certifications</span>
            </h3>

            <motion.div
              initial="hidden"
              whileInView="visible"
              variants={staggerVariants}
              viewport={{ once: true, margin: "-60px" }}
              className="space-y-3"
            >
              {CERTIFICATIONS.map((cert) => (
                <TiltCard key={cert.title}>
                <motion.div
                  variants={staggerItemVariants}
                  className="surface-card surface-card-interactive rounded-xl p-4 sm:p-5 flex items-start gap-3.5"
                >
                  <ShieldCheck
                    className="w-5 h-5 text-primary shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h4 className="text-sm sm:text-base font-semibold text-foreground leading-snug">
                      {cert.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
                      {cert.issuer}
                      {cert.note ? ` • ${cert.note}` : ""}
                    </p>
                  </div>
                </motion.div>
                </TiltCard>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
