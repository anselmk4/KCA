"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { Snowflake } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useHolidaySeason } from "./useHolidaySeason";

interface SnowflakeParticle {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  speedX: number;
  opacity: number;
  swayPhase: number;
  swaySpeed: number;
  swayAmplitude: number;
  tint: "white" | "ice";
}

function createFlake(width: number, height: number, randomY: boolean): SnowflakeParticle {
  const depth = Math.random(); // 0 = far/small, 1 = close/larger
  return {
    x: Math.random() * width,
    y: randomY ? Math.random() * height : -10 - Math.random() * 40,
    radius: 1.2 + depth * 2.4,
    speedY: 0.35 + depth * 0.85,
    speedX: (Math.random() - 0.5) * 0.25,
    opacity: 0.28 + depth * 0.45,
    swayPhase: Math.random() * Math.PI * 2,
    swaySpeed: 0.008 + Math.random() * 0.015,
    swayAmplitude: 0.25 + depth * 0.55,
    tint: Math.random() > 0.3 ? "white" : "ice",
  };
}

function subscribeReducedMotion(callback: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getReducedMotionSnapshot(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Effet de neige légère et non-intrusive sur la page d'accueil.
 * - `pointer-events: none` pour ne jamais bloquer les clics ou la navigation.
 * - Respecte `prefers-reduced-motion` et se met en pause si l'onglet est caché.
 * - Actif automatiquement jusqu'au 15 janvier 2027 inclus.
 */
export function HolidaySnowfall() {
  const { isActive, snowEnabled, toggleSnow } = useHolidaySeason();
  const { language } = useLanguage();
  const isEn = language === "en";

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false
  );

  useEffect(() => {
    if (!isActive || !snowEnabled || prefersReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let flakes: SnowflakeParticle[] = [];

    const setupCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Densité adaptative : assez visible pour l'ambiance, jamais envahissante
      const targetCount = Math.min(68, Math.max(26, Math.floor(width / 24)));
      if (flakes.length === 0) {
        flakes = Array.from({ length: targetCount }, () => createFlake(width, height, true));
      } else if (flakes.length < targetCount) {
        while (flakes.length < targetCount) {
          flakes.push(createFlake(width, height, true));
        }
      } else if (flakes.length > targetCount) {
        flakes = flakes.slice(0, targetCount);
      }
    };

    setupCanvas();

    const renderFrame = () => {
      if (document.hidden) {
        animationFrameId = window.requestAnimationFrame(renderFrame);
        return;
      }

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.swayPhase += f.swaySpeed;
        f.y += f.speedY;
        f.x += f.speedX + Math.sin(f.swayPhase) * f.swayAmplitude;

        if (f.y > height + 12) {
          flakes[i] = createFlake(width, height, false);
          continue;
        }
        if (f.x > width + 12) f.x = -10;
        if (f.x < -12) f.x = width + 10;

        ctx.save();
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);

        // Légère lueur glacée pour rester lisible sur fond clair comme sombre
        ctx.shadowColor = "rgba(125, 211, 252, 0.45)";
        ctx.shadowBlur = f.radius * 2.2;
        ctx.fillStyle =
          f.tint === "white"
            ? `rgba(255, 255, 255, ${f.opacity})`
            : `rgba(224, 242, 254, ${f.opacity})`;
        ctx.fill();
        ctx.restore();
      }

      animationFrameId = window.requestAnimationFrame(renderFrame);
    };

    animationFrameId = window.requestAnimationFrame(renderFrame);

    window.addEventListener("resize", setupCanvas, { passive: true });
    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", setupCanvas);
    };
  }, [isActive, snowEnabled, prefersReducedMotion]);

  if (!isActive) return null;

  return (
    <>
      {snowEnabled && !prefersReducedMotion && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="fixed inset-0 z-40 pointer-events-none select-none transition-opacity duration-700"
        />
      )}

      {!prefersReducedMotion && (
        <button
          type="button"
          onClick={toggleSnow}
          aria-pressed={snowEnabled}
          aria-label={
            snowEnabled
              ? isEn
                ? "Pause snowfall effect"
                : "Désactiver l'effet de neige"
              : isEn
                ? "Enable snowfall effect"
                : "Activer l'effet de neige"
          }
          title={
            snowEnabled
              ? isEn
                ? "Pause snow"
                : "Mettre la neige en pause"
              : isEn
                ? "Let it snow"
                : "Activer la neige"
          }
          className="fixed bottom-5 left-5 z-40 inline-flex items-center gap-1.5 rounded-full border border-sky-200/80 dark:border-sky-500/30 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md px-3 py-1.5 text-xs font-medium text-sky-700 dark:text-sky-300 shadow-sm hover:bg-white dark:hover:bg-zinc-900 transition-all cursor-pointer"
        >
          <Snowflake
            className={`w-3.5 h-3.5 ${snowEnabled ? "animate-spin" : "opacity-50"}`}
            style={snowEnabled ? { animationDuration: "8s" } : undefined}
          />
          <span className="hidden sm:inline">
            {snowEnabled
              ? isEn
                ? "Snow"
                : "Neige"
              : isEn
                ? "Snow off"
                : "Neige off"}
          </span>
        </button>
      )}
    </>
  );
}
