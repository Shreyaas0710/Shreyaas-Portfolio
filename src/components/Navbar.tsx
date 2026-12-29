import { useState, useEffect } from "react";
import { AnimatePresence, motion, useScroll } from "framer-motion";
import { Menu, X, Sun, Moon, Download } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTheme } from "./ThemeProvider";

const CV_URL =
  "https://drive.google.com/file/d/1FjjRVnQoxmDHnzCGPMyaUT1wh8CYPWV1/view?usp=drivesdk";

const NAV_LINKS = [
  { name: "Home", href: "#home", id: "home" },
  { name: "About", href: "#about", id: "about" },
  { name: "Experience", href: "#experience", id: "experience" },
  { name: "Projects", href: "#projects", id: "projects" },
  { name: "Research", href: "#research", id: "research" },
  { name: "Skills", href: "#skills", id: "skills" },
  { name: "Education", href: "#education", id: "education" },
  { name: "Contact", href: "#contact", id: "contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState("home");
  const { theme, setTheme } = useTheme();
  const { scrollYProgress } = useScroll();
  const isDarkTheme = theme === "dark";
  const hasLightSurface = scrolled || !isDarkTheme;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 36);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sectionElements = NAV_LINKS.map((link) =>
      document.getElementById(link.id)
    ).filter((el): el is HTMLElement => el !== null);

    if (sectionElements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: [0.1, 0.25, 0.5] }
    );

    sectionElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const toggleTheme = () => setTheme(theme === "dark" ? "light" : "dark");

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
      <motion.div
        aria-hidden="true"
        style={{ scaleX: scrollYProgress, transformOrigin: "left" }}
        className="fixed top-0 left-0 right-0 h-0.5 bg-primary z-[60]"
      />
      <div
        className={cn(
          "max-w-7xl mx-auto px-4 sm:px-5 h-14 rounded-2xl flex items-center justify-between gap-4 pointer-events-auto transition-all duration-300",
          hasLightSurface
            ? "cinema-nav"
            : "bg-[#080B12]/45 backdrop-blur-md border border-white/[0.08]"
        )}
      >
        <a
          href="#home"
          className={cn(
            "text-lg font-display font-bold tracking-tight shrink-0 transition-colors",
            hasLightSurface
              ? "text-foreground"
              : "text-[#F5F7FA]"
          )}
          aria-label="Shreyaas S — Back to top"
        >
          Shreyaas S
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-0.5">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "px-3 py-1.5 rounded-lg text-[13px] font-medium transition-colors whitespace-nowrap",
                  isActive
                    ? hasLightSurface
                      ? "text-primary bg-primary/10"
                      : "text-[#36D5E8] bg-white/[0.08]"
                    : hasLightSurface
                    ? "text-muted-foreground hover:text-foreground hover:bg-elevated"
                    : "text-[#A5B0C0] hover:text-[#F5F7FA] hover:bg-white/[0.06]"
                )}
              >
                {link.name}
              </a>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            className={cn(
              "p-2 rounded-lg transition-colors",
              hasLightSurface
                ? "text-muted-foreground hover:text-foreground hover:bg-elevated"
                : "text-[#A5B0C0] hover:text-[#F5F7FA] hover:bg-white/[0.08]"
            )}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <a
            href={CV_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-[13px] font-semibold transition-all",
              hasLightSurface
                ? "bg-primary text-primary-foreground hover:opacity-90"
                : "bg-[#F5F7FA] text-[#080B12] hover:bg-[#36D5E8]"
            )}
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Resume</span>
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="lg:hidden flex items-center gap-1.5">
          <button
            type="button"
            onClick={toggleTheme}
            className={cn(
              "p-2 rounded-lg transition-colors",
              hasLightSurface
                ? "text-foreground hover:bg-elevated"
                : "text-[#F5F7FA] hover:bg-white/10"
            )}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            className={cn(
              "p-2 rounded-lg transition-colors",
              hasLightSurface
                ? "text-foreground hover:bg-elevated"
                : "text-[#F5F7FA] hover:bg-white/10"
            )}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-nav-menu"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="mt-2 max-w-7xl mx-auto p-3 rounded-2xl cinema-nav pointer-events-auto lg:hidden flex flex-col gap-1"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "px-4 py-2.5 rounded-xl text-sm font-medium transition-colors",
                    isActive
                      ? "text-primary bg-primary/10 font-semibold"
                      : "text-muted-foreground hover:text-foreground hover:bg-elevated"
                  )}
                >
                  {link.name}
                </a>
              );
            })}
            <div className="pt-2 mt-1 border-t border-border">
              <a
                href={CV_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-primary text-primary-foreground"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
