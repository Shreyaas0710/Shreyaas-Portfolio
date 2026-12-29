import {
  motion,
  useMotionValueEvent,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useState } from "react";

interface StoryScene {
  label: string;
  title: string;
  subtitle: string;
  align: "left" | "center" | "right";
}

const SCENES: StoryScene[] = [
  {
    label: "01 / CURIOSITY",
    title: "Curiosity drives innovation.",
    subtitle: "Exploring the intersection of data, intelligence and technology.",
    align: "left",
  },
  {
    label: "02 / CRAFT",
    title: "I build intelligent experiences.",
    subtitle: "Turning ideas into practical software and AI-powered applications.",
    align: "left",
  },
  {
    label: "03 / DIRECTION",
    title: "Engineering the future with data.",
    subtitle: "Bridging software engineering, machine learning and analytical thinking.",
    align: "left",
  },
];

function SceneItem({
  scene,
}: {
  scene: StoryScene;
}) {
  const alignClasses =
    scene.align === "left"
      ? "items-start text-left"
      : scene.align === "right"
      ? "items-end text-right ml-auto"
      : "items-center text-center mx-auto";

  return (
    <motion.div
      initial={{ opacity: 0, y: 14, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -10, scale: 1.01 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      className={`absolute inset-x-0 top-[22%] md:top-1/2 md:-translate-y-1/2 px-6 sm:px-10 lg:px-16 max-w-7xl mx-auto pointer-events-none`}
    >
      <div className={`flex flex-col max-w-lg ${alignClasses}`}>
        <span className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-semibold tracking-[0.26em] uppercase text-[#36D5E8] mb-4">
          <span className="w-6 h-px bg-[#FF7849]" aria-hidden="true" />
          {scene.label}
        </span>
        <h2 className="story-title text-3xl sm:text-5xl lg:text-[3.5rem] font-display font-bold tracking-[-0.03em] leading-[1.06]">
          {scene.title}
        </h2>
        <p className="story-subtitle mt-4 sm:mt-5 text-base sm:text-xl leading-relaxed max-w-xl">
          {scene.subtitle}
        </p>
      </div>
    </motion.div>
  );
}

interface StoryOverlayProps {
  scrollYProgress: MotionValue<number>;
}

export function StoryOverlay({ scrollYProgress }: StoryOverlayProps) {
  const barScaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const [activeScene, setActiveScene] = useState(() => {
    const progress = scrollYProgress.get();
    return progress >= 0.59 ? 2 : progress >= 0.29 ? 1 : 0;
  });

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    const nextScene = progress >= 0.59 ? 2 : progress >= 0.29 ? 1 : 0;
    setActiveScene((current) => current === nextScene ? current : nextScene);
  });

  return (
    <div className="story-overlay absolute inset-0 z-10 pointer-events-none">
      {/* Readability scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 78% 72% at 50% 50%, rgba(8,11,18,0.08) 0%, rgba(8,11,18,0.20) 100%)",
        }}
      />

      <SceneItem key={SCENES[activeScene].label} scene={SCENES[activeScene]} />

      {/* Subtle scroll chapter progress rail */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-48 sm:w-64 flex flex-col items-center gap-2.5">
        <div className="w-full h-[2px] bg-white/15 rounded-full overflow-hidden">
          <motion.div
            style={{ scaleX: barScaleX, transformOrigin: "0% 50%" }}
            className="h-full bg-gradient-to-r from-[#36D5E8] to-[#FF7849]"
          />
        </div>
        <span className="story-progress text-[10px] font-medium uppercase tracking-[0.26em]">
          Scroll to continue
        </span>
      </div>
    </div>
  );
}
