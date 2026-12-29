import { useEffect, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import { useTheme } from "./ThemeProvider";

interface ParticleBackgroundProps {
  id?: string;
}

export function ParticleBackground({ id = "tsparticles" }: ParticleBackgroundProps) {
  const [init, setInit] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const { theme } = useTheme();

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(motionQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    motionQuery.addEventListener("change", handleChange);
    return () => motionQuery.removeEventListener("change", handleChange);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    let active = true;
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => {
      if (active) {
        setInit(true);
      }
    });
    return () => {
      active = false;
    };
  }, [reducedMotion]);

  if (!init || reducedMotion) {
    return null;
  }

  const isDark = theme === "dark";

  return (
    <Particles
      id={id}
      className="absolute inset-0 pointer-events-none"
      style={{ zIndex: 0 }}
      options={{
        background: {
          color: { value: "transparent" },
        },
        fpsLimit: 30,
        interactivity: {
          events: {
            onHover: { enable: false },
          },
        },
        particles: {
          color: {
            value: isDark ? ["#22d3ee", "#818cf8", "#94a3b8"] : ["#0f6d7f", "#475569", "#94a3b8"],
          },
          links: {
            color: isDark ? "#94a3b8" : "#64748b",
            distance: 140,
            enable: true,
            opacity: isDark ? 0.06 : 0.055,
            width: 1,
          },
          move: {
            direction: "none",
            enable: true,
            outModes: { default: "out" },
            random: true,
            speed: 0.25,
            straight: false,
          },
          number: {
            density: { enable: true, width: 1100 },
            value: 26,
          },
          opacity: { value: isDark ? 0.16 : 0.09 },
          shape: { type: "circle" },
          size: { value: { min: 1, max: 2 } },
        },
        detectRetina: true,
      }}
    />
  );
}
