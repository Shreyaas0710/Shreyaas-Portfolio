import { motion } from "framer-motion";
import { revealVariants } from "@/lib/motion";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
}: SectionHeadingProps) {
  const alignClass =
    align === "center" ? "text-center mx-auto items-center" : "text-center md:text-left";

  return (
    <div className={`mb-12 md:mb-16 max-w-3xl ${alignClass}`}>
      <motion.div
        initial="hidden"
        whileInView="visible"
        variants={revealVariants}
        viewport={{ once: true, margin: "-80px" }}
      >
        {eyebrow && (
          <p className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.24em] text-primary mb-3">
            <span className="w-5 h-px bg-secondary" aria-hidden="true" />
            <span>{eyebrow}</span>
          </p>
        )}
        <h2
          aria-label={title}
          className="text-3xl sm:text-4xl lg:text-[2.75rem] font-display font-bold text-foreground tracking-[-0.025em] leading-[1.12]"
        >
          {title.split(/\s+/).map((word, index) => (
            <motion.span
              key={`${word}-${index}`}
              aria-hidden="true"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                duration: 0.42,
                delay: index * 0.028,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="inline-block mr-[0.25em]"
            >
              {word}
            </motion.span>
          ))}
        </h2>
        {subtitle && (
          <p className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl">
            {subtitle}
          </p>
        )}
      </motion.div>
    </div>
  );
}
