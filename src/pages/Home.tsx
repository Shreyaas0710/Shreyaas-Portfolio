import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { Research } from "@/components/Research";
import { Education } from "@/components/Education";
import { Certifications } from "@/components/Certifications";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { ParticleBackground } from "@/components/ParticleBackground";
import { ScrollyCanvas } from "@/components/ScrollyCanvas";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground relative" style={{ isolation: "isolate" }}>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-primary focus:text-primary-foreground focus:font-semibold"
      >
        Skip to main content
      </a>

      {/* Subtle background particles (disabled automatically for prefers-reduced-motion) */}
      <div className="fixed inset-0 pointer-events-none" style={{ zIndex: 0 }} aria-hidden="true">
        <ParticleBackground id="tsparticles-global" />
        <div
          className="absolute top-[-15%] left-[-10%] w-[520px] h-[520px] rounded-full blur-[120px] opacity-[0.03] dark:opacity-[0.09]"
          style={{ background: "radial-gradient(circle, var(--color-primary) 0%, transparent 70%)" }}
        />
        <div
          className="absolute bottom-[5%] right-[-10%] w-[460px] h-[460px] rounded-full blur-[120px] opacity-[0.025] dark:opacity-[0.07]"
          style={{ background: "radial-gradient(circle, var(--color-secondary) 0%, transparent 70%)" }}
        />
      </div>

      <div className="relative" style={{ zIndex: 1 }}>
        <Navbar />
        <main id="main-content">
          <Hero />
          <ScrollyCanvas />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Research />
          <Education />
          <Certifications />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}
