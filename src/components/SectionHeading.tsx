import { motion } from "framer-motion";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
}

export function SectionHeading({ title, subtitle }: SectionHeadingProps) {
  return (
    <div className="mb-10 md:mb-14 text-center md:text-left">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.45 }}
      >
        <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground tracking-tight relative inline-block">
          {title}
          <span
            aria-hidden="true"
            className="block mt-2.5 h-0.5 w-16 bg-primary rounded-full mx-auto md:mx-0"
          />
        </h2>
        {subtitle && (
          <p className="mt-4 text-muted-foreground text-base md:text-lg max-w-2xl mx-auto md:mx-0 leading-relaxed">
            {subtitle}
          </p>
        )}
      </motion.div>
    </div>
  );
}
