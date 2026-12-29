import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { BookOpen, ExternalLink, FileText } from "lucide-react";
import { track } from "@vercel/analytics/react";
import { revealVariants, staggerItemVariants, staggerVariants } from "@/lib/motion";
import { TiltCard } from "./TiltCard";

interface Publication {
  title: string;
  authors: string;
  venue: string;
  publisher: string;
  year: string;
  pages?: string;
  doi: string;
  url: string;
  description: string;
}

const PUBLICATIONS: Publication[] = [
  {
    title: "Geo-Potential based Smart Land Analyzer",
    authors:
      "V. Ragavarthini, S. S. Kirthick Balaji, S. Shreyaas, K. Kiransuryakumar, G. Tirumala Naidu",
    venue:
      "6th International Conference on IoT Based Control Networks and Intelligent Systems (ICICNIS)",
    publisher: "IEEE Xplore",
    year: "December 2025",
    doi: "10.1109/icicnis66685.2025.11315533",
    url: "https://ieeexplore.ieee.org/document/11315533",
    description:
      "Presents a geospatial land analysis framework combining environmental, climate, and soil data to support crop recommendations and renewable energy potential assessment for sustainable land-use decisions.",
  },
  {
    title:
      "Architectural Design and Implementation of INGRION: Innovating Financial Transactions through Blockchain Technology",
    authors:
      "P. Chinnasamy, K. Kiransuryakumar, S. Shreyaas, S. S. Kirthick Balaji, G. Tirumala Naidu",
    venue:
      "Smart Trends in Computing and Communications (Proceedings of SmartCom 2026)",
    publisher: "Springer Nature Switzerland",
    year: "2026",
    pages: "pp. 160–169",
    doi: "10.1007/978-3-032-28293-4_16",
    url: "https://link.springer.com/chapter/10.1007/978-3-032-28293-4_16",
    description:
      "Details the architectural design and implementation of a blockchain-based financial framework integrating smart contracts, tokenized shares, decentralised finance (DeFi) lending, automated IPO/FPO workflows, and KYC compliance mechanisms.",
  },
];

export function Research() {
  return (
    <section id="research" className="py-20 md:py-24 relative section-alt">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Research & Publications"
          subtitle="Peer-reviewed conference publications and published patent application."
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={staggerVariants}
          viewport={{ once: true, margin: "-80px" }}
          className="relative grid grid-cols-1 lg:grid-cols-2 gap-6"
        >
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: "left" }}
            className="hidden lg:block absolute top-8 left-1/4 right-1/4 h-px bg-gradient-to-r from-primary/0 via-primary/30 to-primary/0"
          />
          {PUBLICATIONS.map((pub) => (
            <TiltCard key={pub.doi} className="h-full">
            <motion.article
              variants={staggerItemVariants}
              className="surface-card surface-card-interactive rounded-2xl p-6 sm:p-8 flex flex-col h-full"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/25">
                  <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                  {pub.publisher}
                </span>
                <span className="text-xs sm:text-sm font-medium text-muted-foreground">
                  {pub.year}
                  {pub.pages ? ` • ${pub.pages}` : ""}
                </span>
              </div>

              <h3 className="text-lg sm:text-xl font-display font-bold text-foreground leading-snug">
                {pub.title}
              </h3>

              <p className="mt-3 text-xs sm:text-sm text-foreground/85 leading-relaxed">
                <span className="font-semibold text-foreground">Authors:</span>{" "}
                {pub.authors}
              </p>

              <p className="mt-2 text-xs sm:text-sm text-muted-foreground italic leading-relaxed">
                {pub.venue}
              </p>

              <p className="mt-4 text-sm sm:text-base text-muted-foreground leading-relaxed flex-grow">
                {pub.description}
              </p>

              <div className="mt-6 pt-5 border-t border-border flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-mono text-muted-foreground break-all">
                  DOI: {pub.doi}
                </span>
                <a
                  href={pub.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    track("publication_click", { publisher: pub.publisher })
                  }
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold bg-primary text-primary-foreground hover:opacity-90 transition-opacity shrink-0"
                >
                  <span>Read Publication</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </motion.article>
            </TiltCard>
          ))}
        </motion.div>

        {/* Patent Application Callout (Explicitly marked Published Application, NOT granted) */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={revealVariants}
          viewport={{ once: true, margin: "-60px" }}
          className="mt-6 surface-card rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center gap-4 border-l-4 border-l-primary"
        >
          <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
            <FileText className="w-5 h-5" aria-hidden="true" />
          </div>
          <div className="flex-grow">
            <h3 className="text-base sm:text-lg font-display font-semibold text-foreground">
              Published Indian Patent Application — Application No. 202641003058
            </h3>
            <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
              Associated with the INGRION blockchain-based financial transaction
              system. Status: Published Indian Patent Application (pending
              examination/grant).
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
