import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { BookOpen, ExternalLink, Info } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { track } from "@vercel/analytics/react";

interface ProjectItem {
  title: string;
  category: string;
  badge?: string;
  description: string;
  problem: string;
  contribution: string;
  features: string[];
  technologies: string[];
  codeUrl: string;
  codeLabel?: string;
  repoNote?: string;
  publicationUrl?: string;
  publicationLabel?: string;
}

const PROJECTS: ProjectItem[] = [
  {
    title: "Auto-Pilot Data Visualisation Engine",
    category: "AI-Assisted Data Application",
    description:
      "An AI-assisted data visualisation application that accepts CSV datasets and uses the Gemini API to generate interactive Streamlit dashboard code.",
    problem:
      "Turning unfamiliar CSV datasets into exploratory dashboards normally requires repetitive manual cleaning, plotting, and debugging code.",
    contribution:
      "Built the end-to-end Streamlit application integrating CSV ingestion, dataset processing, Gemini API code generation, and runtime error recovery.",
    features: [
      "CSV dataset upload and basic processing",
      "AI-assisted dashboard code generation via Gemini API",
      "Runtime error detection with code regeneration to fix detected errors",
    ],
    technologies: ["Python", "Streamlit", "Gemini API", "Pandas", "NumPy"],
    codeUrl:
      "https://github.com/Shreyaas0710/Auto-pilot-data-visualization-engine-powered-by-Gemini",
  },
  {
    title: "Geo-Potential Smart Land Analyzer",
    category: "Geospatial Analytics & Web Platform",
    badge: "IEEE Publication (Dec 2025)",
    description:
      "A geospatial land analysis application combining environmental, climate, and soil information to support crop recommendations and renewable energy insights.",
    problem:
      "Evaluating land suitability for agriculture or renewable energy often requires checking fragmented weather, soil, and mapping sources separately.",
    contribution:
      "Co-authored the research paper and contributed to integrating external geospatial APIs, interactive dashboards, and automated reporting workflows.",
    features: [
      "Geospatial climate and soil data integration",
      "Crop recommendations and renewable energy insights",
      "Interactive maps, dashboards, and automated PDF reporting",
    ],
    technologies: [
      "Python",
      "Django",
      "JavaScript",
      "Open-Meteo API",
      "SoilGrids API",
      "Mapbox",
      "Plotly",
    ],
    codeUrl: "https://github.com/Shreyaas0710/GeoPotent-Smart-Land-Analysis-",
    publicationUrl: "https://ieeexplore.ieee.org/document/11315533",
    publicationLabel: "Read Publication (IEEE)",
  },
  {
    title: "INGRION – Blockchain-Based Financial Transaction System",
    category: "Blockchain & Distributed Systems",
    badge: "Springer (2026) • Published Indian Patent Application",
    description:
      "A blockchain-based financial transaction ecosystem exploring decentralised financial services, smart-contract workflows, and hybrid consensus architecture.",
    problem:
      "Traditional financial settlement workflows involve multiple intermediaries, limited transparency, and complex compliance verification.",
    contribution:
      "Co-authored the Springer proceedings chapter and contributed to the system design, backend integration, and project implementation (project benchmark: ~9,000 TPS, not verified production throughput).",
    features: [
      "Financial transaction workflows and smart contracts",
      "KYC integration and decentralised finance functionality",
      "Hybrid consensus architecture with IPFS storage",
      "Published Indian Patent Application (No. 202641003058 — not granted)",
    ],
    technologies: ["Go", "Blockchain", "Smart Contracts", "IPFS", "Django", "React"],
    codeUrl: "https://github.com/Shreyaas0710/Ingrion-Defi-System",
    publicationUrl: "https://link.springer.com/chapter/10.1007/978-3-032-28293-4_16",
    publicationLabel: "Read Publication (Springer)",
  },
  {
    title: "Library Usage Access Analytics System",
    category: "Web Analytics Application (IGCAR)",
    description:
      "A web-based analytics application developed during in-plant training at the Indira Gandhi Centre for Atomic Research (IGCAR) to support auditorium and eBook usage tracking.",
    problem:
      "Library administrators needed a centralized way to inspect auditorium and eBook usage records instead of working across disconnected raw logs.",
    contribution:
      "Built the Django web application, MySQL database integration, interactive analytics dashboards, and dynamic filtering features during May 2025 training.",
    features: [
      "Auditorium and eBook usage analytics",
      "Interactive dashboards with dynamic filtering",
      "MySQL database integration and reporting functionality",
    ],
    technologies: ["Python", "Django", "MySQL"],
    codeUrl:
      "https://github.com/Shreyaas0710/Library-Usage-Access-Analytics-System-",
  },
  {
    title: "Menu Optimisation System",
    category: "Data Analytics & Business Intelligence",
    description:
      "A data-driven project using seasonal and regional food insights to support menu analysis and decision-making.",
    problem:
      "Planning menu offerings across seasons and regions benefits from structured comparison of historical food patterns and regional preferences.",
    contribution:
      "Structured the data preparation, SQL-based analysis, and visual reporting approach for exploring seasonal and regional food insights.",
    features: [
      "Data preparation and SQL-based analysis",
      "Business intelligence dashboards and data visualisation",
      "Decision-support insights on seasonal and regional patterns",
    ],
    technologies: ["Python", "SQL", "Power BI", "Excel"],
    codeUrl: "https://github.com/Shreyaas0710/menu-optimization-powerbi",
    codeLabel: "View Repository",
    repoNote:
      "Note: The public GitHub repository currently contains an overview README file; project source files and workbook are pending upload.",
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-20 md:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Featured Projects"
          subtitle="Selected software, AI-assisted, geospatial, blockchain, and data analytics projects with repository and publication links."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {PROJECTS.map((project, idx) => {
            const isLastOdd = PROJECTS.length % 2 === 1 && idx === PROJECTS.length - 1;
            return (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: (idx % 2) * 0.06 }}
                className={`surface-card surface-card-interactive rounded-2xl p-6 sm:p-8 flex flex-col h-full ${
                  isLastOdd ? "lg:col-span-2" : ""
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                    {project.category}
                  </span>
                  {project.badge && (
                    <span className="skill-chip inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold">
                      {project.badge}
                    </span>
                  )}
                </div>

                <h3 className="text-xl sm:text-2xl font-display font-bold text-foreground leading-snug">
                  {project.title}
                </h3>

                <p className="mt-3 text-sm sm:text-base text-muted-foreground leading-relaxed">
                  {project.description}
                </p>

                <div
                  className={`mt-5 grid gap-4 text-sm ${
                    isLastOdd ? "md:grid-cols-3" : "grid-cols-1"
                  }`}
                >
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-foreground mb-1">
                      Problem
                    </h4>
                    <p className="text-muted-foreground leading-relaxed">
                      {project.problem}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-foreground mb-1">
                      My Contribution
                    </h4>
                    <p className="text-muted-foreground leading-relaxed">
                      {project.contribution}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-foreground mb-1.5">
                      Key Features
                    </h4>
                    <ul className="space-y-1 text-muted-foreground list-disc pl-4 marker:text-primary/70">
                      {project.features.map((feat) => (
                        <li key={feat} className="leading-relaxed">
                          {feat}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {project.repoNote && (
                  <div className="mt-4 flex items-start gap-2 rounded-lg bg-muted/70 border border-border px-3.5 py-2.5 text-xs text-muted-foreground leading-relaxed">
                    <Info className="w-4 h-4 shrink-0 mt-0.5 text-primary" aria-hidden="true" />
                    <span>{project.repoNote}</span>
                  </div>
                )}

                <div className="mt-6 mb-6 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="skill-chip px-2.5 py-1 rounded-md text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="pt-5 border-t border-border flex flex-wrap items-center gap-3 mt-auto">
                  <a
                    href={project.codeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => track("project_click", { project: project.title })}
                    className="btn-secondary-surface inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold hover:text-primary transition-colors"
                  >
                    <FaGithub className="w-4 h-4" aria-hidden="true" />
                    <span>{project.codeLabel ?? "View Code"}</span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
                  </a>

                  {project.publicationUrl && (
                    <a
                      href={project.publicationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        track("publication_click", { project: project.title })
                      }
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
                    >
                      <BookOpen className="w-4 h-4" aria-hidden="true" />
                      <span>{project.publicationLabel ?? "Read Publication"}</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
