import { useEffect, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

interface ParticleBackgroundProps {
  id?: string;
}

export function ParticleBackground({ id = "tsparticles" }: ParticleBackgroundProps) {
  const [init, setInit] = useState(false);

  useEffect(() => {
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
  }, []);

  if (!init) {
    return null;
  }

  return (
    <Particles
      id={id}
      className="absolute inset-0 pointer-events-none"
      style={{ zIndex: 0 }}
      options={{
        background: {
          color: {
            value: "transparent",
          },
        },
        fpsLimit: 60,
        interactivity: {
          events: {
            onHover: {
              enable: true,
              mode: "slow",
            },
          },
          modes: {
            slow: {
              factor: 3,
              radius: 200,
            },
          },
        },
        particles: {
          color: {
            value: ["#00ffff", "#8a2be2", "#ffffff"],
          },
          links: {
            color: "#ffffff",
            distance: 150,
            enable: true,
            opacity: 0.08,
            width: 1,
          },
          move: {
            direction: "none",
            enable: true,
            outModes: {
              default: "bounce",
            },
            random: true,
            speed: 0.4,
            straight: false,
          },
          number: {
            density: {
              enable: true,
              width: 800,
            },
            value: 50,
          },
          opacity: {
            value: 0.25,
          },
          shape: {
            type: "circle",
          },
          size: {
            value: { min: 1, max: 3 },
          },
        },
        detectRetina: true,
      }}
    />
  );
}
