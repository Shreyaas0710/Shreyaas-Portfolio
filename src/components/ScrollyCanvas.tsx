import { useEffect, useRef, useState } from "react";
import { useScroll, useMotionValueEvent } from "framer-motion";
import { StoryOverlay } from "./StoryOverlay";

const FRAME_COUNT = 89;
const FRAME_BASE_PATH = `${import.meta.env.BASE_URL}sequence/frame_`;
const FRAME_SUFFIX = "_delay-0.067s.webp";

function frameUrl(index: number) {
  return `${FRAME_BASE_PATH}${String(index).padStart(2, "0")}${FRAME_SUFFIX}`;
}

/** Scroll-reactive procedural visual used when no frame sequence is available. */
function drawFallbackScene(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  progress: number
) {
  ctx.fillStyle = "#080B12";
  ctx.fillRect(0, 0, width, height);

  const centerX = width * (0.5 + Math.sin(progress * Math.PI * 1.4) * 0.08);
  const centerY = height * (0.5 - Math.sin(progress * Math.PI) * 0.06);
  const radius = Math.min(width, height) * (0.22 + progress * 0.035);
  const glow = Math.max(width, height) * 0.62;

  const cyanBloom = ctx.createRadialGradient(
    centerX - radius * 0.72,
    centerY - radius * 0.28,
    0,
    centerX - radius * 0.72,
    centerY - radius * 0.28,
    glow
  );
  cyanBloom.addColorStop(0, "rgba(54, 213, 232, 0.30)");
  cyanBloom.addColorStop(0.28, "rgba(24, 91, 126, 0.19)");
  cyanBloom.addColorStop(1, "rgba(8, 11, 18, 0)");
  ctx.fillStyle = cyanBloom;
  ctx.fillRect(0, 0, width, height);

  const warmBloom = ctx.createRadialGradient(
    centerX + radius * 0.72,
    centerY + radius * 0.22,
    0,
    centerX + radius * 0.72,
    centerY + radius * 0.22,
    glow * 0.82
  );
  warmBloom.addColorStop(0, "rgba(255, 120, 73, 0.30)");
  warmBloom.addColorStop(0.34, "rgba(128, 48, 34, 0.17)");
  warmBloom.addColorStop(1, "rgba(8, 11, 18, 0)");
  ctx.fillStyle = warmBloom;
  ctx.fillRect(0, 0, width, height);

  // A luminous, rotating data-lens gives the fallback a visible focal point.
  ctx.save();
  ctx.translate(centerX, centerY);
  const rotation = progress * Math.PI * 0.72;
  const ringCount = 7;
  for (let i = 0; i < ringCount; i++) {
    const t = i / (ringCount - 1);
    const ringRadius = radius * (0.72 + t * 0.82);
    ctx.save();
    ctx.rotate(rotation + (i % 2 === 0 ? 0.12 : -0.16));
    ctx.scale(1, 0.42 + t * 0.12);
    ctx.beginPath();
    ctx.arc(0, 0, ringRadius, 0, Math.PI * 2);
    ctx.strokeStyle = i === 3
      ? "rgba(255, 155, 112, 0.78)"
      : `rgba(81, 218, 234, ${0.22 + (1 - t) * 0.17})`;
    ctx.lineWidth = i === 3 ? 2 : 1.25;
    ctx.stroke();
    ctx.restore();
  }

  for (let i = 1; i <= 5; i++) {
    const phase = rotation + i * Math.PI / 6;
    ctx.save();
    ctx.rotate(phase);
    ctx.beginPath();
    ctx.ellipse(0, 0, radius * (0.24 + i * 0.055), radius * 0.8, 0, 0, Math.PI * 2);
    ctx.strokeStyle = i % 2 === 0
      ? "rgba(255, 145, 105, 0.33)"
      : "rgba(90, 218, 235, 0.30)";
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.restore();
  }

  const lens = ctx.createRadialGradient(
    -radius * 0.18,
    -radius * 0.2,
    radius * 0.03,
    0,
    0,
    radius * 0.56
  );
  lens.addColorStop(0, "rgba(183, 245, 250, 0.75)");
  lens.addColorStop(0.18, "rgba(54, 213, 232, 0.38)");
  lens.addColorStop(0.58, "rgba(32, 85, 123, 0.12)");
  lens.addColorStop(1, "rgba(8, 11, 18, 0)");
  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.56, 0, Math.PI * 2);
  ctx.fillStyle = lens;
  ctx.fill();

  for (let i = 0; i < 8; i++) {
    const angle = rotation * 1.8 + (i / 8) * Math.PI * 2;
    const nodeRadius = radius * (0.92 + (i % 3) * 0.12);
    const x = Math.cos(angle) * nodeRadius;
    const y = Math.sin(angle) * nodeRadius * 0.58;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(x, y);
    ctx.strokeStyle = i % 2 === 0
      ? "rgba(54, 213, 232, 0.34)"
      : "rgba(255, 120, 73, 0.32)";
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x, y, i % 2 === 0 ? 3.2 : 2.6, 0, Math.PI * 2);
    ctx.fillStyle = i % 2 === 0 ? "#65E4F0" : "#FF9A72";
    ctx.fill();
  }

  ctx.restore();

  // Perspective grid grounds the lens and shows motion between chapters.
  const horizon = height * (0.68 + Math.sin(progress * Math.PI) * 0.025);
  const gridHeight = height * 0.32;
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, horizon, width, gridHeight);
  ctx.clip();
  for (let i = 0; i <= 9; i++) {
    const y = horizon + Math.pow(i / 9, 1.65) * gridHeight;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.strokeStyle = `rgba(92, 178, 205, ${0.10 + (i / 9) * 0.12})`;
    ctx.lineWidth = 1;
    ctx.stroke();
  }
  for (let i = -8; i <= 8; i++) {
    ctx.beginPath();
    ctx.moveTo(centerX + i * width * 0.025, horizon);
    ctx.lineTo(centerX + i * width * 0.18, height);
    ctx.strokeStyle = "rgba(92, 178, 205, 0.13)";
    ctx.lineWidth = 1;
    ctx.stroke();
  }
  ctx.restore();

  const topFade = ctx.createLinearGradient(0, 0, 0, height * 0.12);
  topFade.addColorStop(0, "#080B12");
  topFade.addColorStop(1, "rgba(8,11,18,0)");
  ctx.fillStyle = topFade;
  ctx.fillRect(0, 0, width, height * 0.12);

  const botFade = ctx.createLinearGradient(0, height * 0.90, 0, height);
  botFade.addColorStop(0, "rgba(8,11,18,0)");
  botFade.addColorStop(1, "#080B12");
  ctx.fillStyle = botFade;
  ctx.fillRect(0, height * 0.90, width, height * 0.10);
}

function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  width: number,
  height: number
) {
  const imgRatio = img.naturalWidth / img.naturalHeight;
  const canvasRatio = width / height;
  let drawWidth = width;
  let drawHeight = height;
  let offsetX = 0;
  let offsetY = 0;

  if (canvasRatio > imgRatio) {
    drawWidth = width;
    drawHeight = width / imgRatio;
    offsetY = (height - drawHeight) / 2;
  } else {
    drawHeight = height;
    drawWidth = height * imgRatio;
    offsetX = (width - drawWidth) / 2;
  }

  ctx.fillStyle = "#080B12";
  ctx.fillRect(0, 0, width, height);
  ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
}

export function ScrollyCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>([]);
  const rafRef = useRef<number | null>(null);
  const progressRef = useRef(0);
  const sequenceAvailableRef = useRef<boolean | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const renderFrame = (progress: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = canvas.width / dpr;
    const height = canvas.height / dpr;
    canvas.dataset.progress = progress.toFixed(3);

    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (sequenceAvailableRef.current) {
      const targetIndex = Math.min(
        FRAME_COUNT - 1,
        Math.max(0, Math.round(progress * (FRAME_COUNT - 1)))
      );
      let img = imagesRef.current[targetIndex];

      // Find nearest loaded frame to eliminate white flash / flicker
      if (!img || !img.complete || img.naturalWidth === 0) {
        for (let offset = 1; offset < FRAME_COUNT; offset++) {
          const prev = imagesRef.current[targetIndex - offset];
          if (prev && prev.complete && prev.naturalWidth > 0) {
            img = prev;
            break;
          }
          const next = imagesRef.current[targetIndex + offset];
          if (next && next.complete && next.naturalWidth > 0) {
            img = next;
            break;
          }
        }
      }

      if (img && img.complete && img.naturalWidth > 0) {
        canvas.dataset.renderMode = "sequence";
        canvas.dataset.frame = String(imagesRef.current.indexOf(img));
        drawCoverImage(ctx, img, width, height);
        ctx.restore();
        return;
      }
    }

    canvas.dataset.renderMode = "procedural-fallback";
    canvas.dataset.frame = "";
    drawFallbackScene(ctx, width, height, progress);
    ctx.restore();
  };

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Size canvas & attach resize listener
  useEffect(() => {
    const resize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = window.innerWidth;
      const height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      renderFrame(progressRef.current);
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });
    return () => window.removeEventListener("resize", resize);
  }, []);

  // Probe frame 0 first; only progressively preload full sequence if frames exist
  useEffect(() => {
    let cancelled = false;
    imagesRef.current = new Array(FRAME_COUNT).fill(null);

    const isLowMemory =
      typeof navigator !== "undefined" &&
      "deviceMemory" in navigator &&
      Number((navigator as Navigator & { deviceMemory?: number }).deviceMemory) <= 4;

    const first = new Image();
    first.decoding = "async";
    first.onload = () => {
      if (cancelled) return;
      sequenceAvailableRef.current = true;
      imagesRef.current[0] = first;
      renderFrame(progressRef.current);

      // Progressive batch preloading (stride on low-memory devices)
      const stride = isLowMemory ? 2 : 1;
      for (let i = stride; i < FRAME_COUNT; i += stride) {
        const idx = i;
        const img = new Image();
        img.decoding = "async";
        img.src = frameUrl(idx);
        img.onload = () => {
          if (cancelled) return;
          imagesRef.current[idx] = img;
          if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
          rafRef.current = requestAnimationFrame(() => renderFrame(progressRef.current));
        };
      }
    };
    first.onerror = () => {
      if (cancelled) return;
      sequenceAvailableRef.current = false;
      renderFrame(progressRef.current);
    };
    first.src = frameUrl(0);

    return () => {
      cancelled = true;
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    progressRef.current = latest;
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => renderFrame(latest));
  });

  // Reduced-motion static editorial narrative
  if (reducedMotion) {
    return (
      <section
        id="story"
        aria-label="Engineering story"
        className="py-24 cinematic-story-static border-y border-border"
      >
        <div className="max-w-5xl mx-auto px-6 sm:px-8 space-y-12 text-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#36D5E8] mb-2">
              01 / Curiosity
            </p>
            <h2 className="story-title text-3xl sm:text-4xl font-display font-bold">
              Curiosity drives innovation.
            </h2>
            <p className="story-subtitle mt-2">
              Exploring the intersection of data, intelligence and technology.
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#36D5E8] mb-2">
              02 / Craft
            </p>
            <h2 className="story-title text-3xl sm:text-4xl font-display font-bold">
              I build intelligent experiences.
            </h2>
            <p className="story-subtitle mt-2">
              Turning ideas into practical software and AI-powered applications.
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#36D5E8] mb-2">
              03 / Direction
            </p>
            <h2 className="story-title text-3xl sm:text-4xl font-display font-bold">
              Engineering the future with data.
            </h2>
            <p className="story-subtitle mt-2">
              Bridging software engineering, machine learning and analytical thinking.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="story"
      ref={containerRef}
      aria-label="Scroll storytelling"
      className="cinematic-story relative h-[400vh]"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="absolute inset-0 w-full h-full block"
        />
        <StoryOverlay scrollYProgress={scrollYProgress} />
      </div>
    </section>
  );
}
