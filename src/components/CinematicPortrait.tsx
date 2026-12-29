import { useState } from "react";
import { useTheme } from "./ThemeProvider";

interface CinematicPortraitProps {
  /** Path under public/, defaults to the generated cinematic portrait */
  primarySrc?: string;
  /** Real reference photo fallback */
  fallbackSrc?: string;
}

export function CinematicPortrait({
  primarySrc = "images/shreyaas-cinematic.jpg",
  fallbackSrc = "images/developer.jpeg",
}: CinematicPortraitProps) {
  const [useFallback, setUseFallback] = useState(false);
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const resolvedSrc = `${import.meta.env.BASE_URL}${useFallback ? fallbackSrc : primarySrc}`;

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden pointer-events-none select-none"
    >
      {/* Base obsidian canvas */}
      <div className="portrait-base absolute inset-0" />

      {/* Warm amber/orange + deep blue cinematic key atmosphere behind right side */}
      <div
        className="absolute inset-0"
        style={{
          background:
            isDark
              ? "radial-gradient(ellipse 52% 65% at 76% 38%, rgba(255, 120, 73, 0.24) 0%, rgba(160, 48, 22, 0.10) 40%, transparent 72%), radial-gradient(ellipse 55% 60% at 32% 60%, rgba(18, 45, 86, 0.42) 0%, transparent 70%)"
              : "radial-gradient(ellipse 48% 62% at 78% 38%, rgba(8, 127, 140, 0.12) 0%, rgba(8, 127, 140, 0.04) 38%, transparent 72%), radial-gradient(ellipse 62% 58% at 24% 58%, rgba(23, 32, 51, 0.07) 0%, transparent 72%)",
        }}
      />

      {/* Keep the portrait on the right, clear of the text column. */}
      <div
        className="absolute inset-x-0 top-14 h-[55svh] md:inset-0 md:h-full flex items-center justify-end"
      >
        <img
          src={resolvedSrc}
          alt=""
          onError={() => {
            if (!useFallback) setUseFallback(true);
          }}
          loading="eager"
          decoding="async"
          className={
            useFallback
              ? "w-full h-full md:w-[70%] lg:w-[72%] object-cover object-[62%_12%] md:object-[68%_16%] brightness-[0.96] contrast-[1.04]"
              : "w-full h-full md:w-[70%] lg:w-[72%] object-cover object-[62%_12%] md:object-[62%_20%] lg:object-[60%_20%]"
          }
        />
      </div>

      {/* Restrict the readability fade to the text column so it does not veil the face. */}
      <div
        className="absolute inset-0 hidden md:block"
        style={{
          background:
            isDark
              ? "linear-gradient(90deg, #080B12 0%, rgba(8,11,18,0.96) 24%, rgba(8,11,18,0.78) 40%, rgba(8,11,18,0.24) 54%, transparent 64%)"
              : "linear-gradient(90deg, #F7F8FA 0%, rgba(247,248,250,0.96) 24%, rgba(247,248,250,0.78) 40%, rgba(247,248,250,0.18) 54%, transparent 64%)",
        }}
      />

      {/* Stronger bottom/overall scrim on mobile so text stays effortlessly readable */}
      <div
        className="absolute inset-0 md:hidden"
        style={{
          background:
            isDark
              ? "linear-gradient(180deg, rgba(8,11,18,0.05) 0%, rgba(8,11,18,0.08) 26%, rgba(8,11,18,0.88) 36%, #080B12 48%)"
              : "linear-gradient(180deg, rgba(247,248,250,0.04) 0%, rgba(247,248,250,0.08) 26%, rgba(247,248,250,0.9) 36%, #F7F8FA 48%)",
        }}
      />

      {/* Subtle top & bottom editorial vignette */}
      <div
        className="absolute inset-0"
        aria-hidden="true"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
            isDark
              ? "linear-gradient(180deg, rgba(8,11,18,0.48) 0%, transparent 16%, transparent 78%, #080B12 100%)"
              : "linear-gradient(180deg, rgba(247,248,250,0.28) 0%, transparent 16%, transparent 78%, #F7F8FA 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
            isDark
              ? "radial-gradient(ellipse 88% 90% at 70% 44%, transparent 56%, rgba(8,11,18,0.25) 100%)"
              : "radial-gradient(ellipse 88% 90% at 70% 44%, transparent 60%, rgba(23,32,51,0.10) 100%)",
          }}
        />
      </div>

      {/* Subtle cyan/orange photographic edge accents */}
      <div
        className="absolute inset-x-0 bottom-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent 5%, rgba(54,213,232,0.22) 35%, rgba(255,120,73,0.25) 70%, transparent 95%)",
        }}
      />
    </div>
  );
}
