import { motion } from "framer-motion";
import { revealVariants } from "@/lib/motion";

export function Footer() {
  return (
    <motion.footer
      initial="hidden"
      whileInView="visible"
      variants={revealVariants}
      viewport={{ once: true, margin: "-40px" }}
      className="py-10 border-t border-border bg-card dark:bg-card/50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        <div>
          <p className="text-sm font-medium text-foreground">
            Shreyaas S <span className="text-muted-foreground font-normal">• AI, Data &amp; Software Engineering</span>
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            © {new Date().getFullYear()} Shreyaas S. All rights reserved.
          </p>
        </div>
        <div className="flex items-center gap-5 text-xs text-muted-foreground">
          <a href="#home" className="hover:text-primary transition-colors">
            Home
          </a>
          <a href="#projects" className="hover:text-primary transition-colors">
            Projects
          </a>
          <a href="#research" className="hover:text-primary transition-colors">
            Research
          </a>
          <a href="#contact" className="hover:text-primary transition-colors">
            Contact
          </a>
        </div>
      </div>
    </motion.footer>
  );
}
