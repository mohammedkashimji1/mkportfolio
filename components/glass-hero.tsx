"use client";

import React, { useEffect, useRef } from "react";
import { ArrowUpRight, FileText } from "lucide-react";
import { Monogram } from "./monogram";
import { ContactMenu } from "./contact-menu";

const DESKTOP_RADIUS = 235;
const MOBILE_RADIUS = 150;

export const GlassHero: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);
  const revealRef = useRef<HTMLDivElement>(null);

  const rawX = useRef<number>(-999);
  const rawY = useRef<number>(-999);
  const smoothX = useRef<number>(-999);
  const smoothY = useRef<number>(-999);
  const currentRadius = useRef<number>(0);
  const targetRadius = useRef<number>(0);
  const isTracking = useRef<boolean>(false);
  const rafId = useRef<number | null>(null);
  const prefersReducedMotion = useRef<boolean>(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    prefersReducedMotion.current = mediaQuery.matches;

    const handleMotionChange = (e: MediaQueryListEvent) => {
      prefersReducedMotion.current = e.matches;
    };
    mediaQuery.addEventListener("change", handleMotionChange);

    const animate = () => {
      if (revealRef.current) {
        const factorPos = prefersReducedMotion.current ? 1 : 0.14;
        const factorRad = prefersReducedMotion.current ? 1 : 0.12;

        smoothX.current += (rawX.current - smoothX.current) * factorPos;
        smoothY.current += (rawY.current - smoothY.current) * factorPos;
        currentRadius.current += (targetRadius.current - currentRadius.current) * factorRad;

        if (targetRadius.current === 0 && currentRadius.current < 0.2) {
          currentRadius.current = 0;
        }

        revealRef.current.style.setProperty("--reveal-x", `${smoothX.current}px`);
        revealRef.current.style.setProperty("--reveal-y", `${smoothY.current}px`);
        revealRef.current.style.setProperty("--reveal-radius", `${currentRadius.current}px`);
      }

      rafId.current = requestAnimationFrame(animate);
    };

    rafId.current = requestAnimationFrame(animate);

    return () => {
      mediaQuery.removeEventListener("change", handleMotionChange);
      if (rafId.current !== null) {
        cancelAnimationFrame(rafId.current);
      }
    };
  }, []);

  const handlePointerEnter = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType === "mouse" && heroRef.current) {
      const rect = heroRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      rawX.current = x;
      rawY.current = y;
      smoothX.current = x;
      smoothY.current = y;
      targetRadius.current = DESKTOP_RADIUS;
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (e.pointerType === "mouse") {
      rawX.current = x;
      rawY.current = y;
      if (targetRadius.current === 0) {
        targetRadius.current = DESKTOP_RADIUS;
      }
    } else if (isTracking.current) {
      rawX.current = x;
      rawY.current = y;
    }
  };

  const handlePointerLeave = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType === "mouse") {
      targetRadius.current = 0;
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse" && heroRef.current) {
      isTracking.current = true;
      try {
        if (e.currentTarget.setPointerCapture) {
          e.currentTarget.setPointerCapture(e.pointerId);
        }
      } catch {
        // Fallback
      }

      const rect = heroRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      rawX.current = x;
      rawY.current = y;
      smoothX.current = x;
      smoothY.current = y;
      targetRadius.current = MOBILE_RADIUS;
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") {
      isTracking.current = false;
      targetRadius.current = 0;
      try {
        if (e.currentTarget.hasPointerCapture && e.currentTarget.hasPointerCapture(e.pointerId)) {
          e.currentTarget.releasePointerCapture(e.pointerId);
        }
      } catch {
        // Fallback
      }
    }
  };

  const handlePointerCancel = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") {
      isTracking.current = false;
      targetRadius.current = 0;
    }
  };

  return (
    <section
      ref={heroRef}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerCancel}
      className="relative isolate min-h-[100dvh] h-[100dvh] min-w-[320px] overflow-hidden select-none touch-none bg-paper"
      aria-label="Hero section for Mohammed Kashimji"
    >
      <div
        className="absolute inset-0 bg-center bg-no-repeat bg-cover hero-portrait-base pointer-events-none animate-hero-fade-scale"
        aria-hidden="true"
      />

      <div
        ref={revealRef}
        className="absolute inset-0 bg-center bg-no-repeat bg-cover hero-portrait-reveal hero-reveal-mask pointer-events-none"
        aria-hidden="true"
      />

      <div
        className="absolute inset-0 pointer-events-none overflow-hidden"
        aria-hidden="true"
      >
        <div className="hidden md:grid absolute inset-0 grid-cols-12 grid-rows-4 border-b border-grid-line">
          {Array.from({ length: 48 }).map((_, i) => (
            <div
              key={`d-cell-${i}`}
              className="border-r border-t border-grid-line"
            />
          ))}
        </div>

        <div className="grid md:hidden absolute inset-0 grid-cols-4 grid-rows-6 border-b border-grid-mobile">
          {Array.from({ length: 24 }).map((_, i) => (
            <div
              key={`m-cell-${i}`}
              className="border-r border-t border-grid-mobile"
            />
          ))}
        </div>

        <div className="hidden md:block absolute w-[min(78vw,72rem)] h-[min(78vw,72rem)] rounded-full border border-grid-line left-[8%] top-[-36%] opacity-60" />

        <div className="block md:hidden absolute w-[150vw] h-[150vw] rounded-full border border-grid-mobile left-[-76%] top-[-8%] opacity-35" />
      </div>

      <header className="absolute inset-x-0 z-30 pointer-events-auto" style={{ top: "max(2.5rem, env(safe-area-inset-top, 0px))" }}>
        <div className="w-full flex items-center justify-between" style={{ paddingLeft: "max(5.6vw, 1.25rem)", paddingRight: "max(5.6vw, 1.25rem)" }}>
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-white/80 border border-ink/10 shadow-xs backdrop-blur-md text-ink">
              <Monogram className="w-5 h-5 text-ink" size={20} />
            </div>
            <span className="font-mono text-xs md:text-sm font-semibold tracking-wider text-ink uppercase">
              MOHAMMED KASHIMJI
            </span>
          </div>

          <nav className="flex items-center gap-6 sm:gap-8" aria-label="Main Navigation">
            <a
              href="#about"
              className="hidden sm:inline-block font-mono text-xs uppercase tracking-widest text-ink-secondary hover:text-ink transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:rounded"
            >
              About
            </a>
            <a
              href="#work"
              className="hidden sm:inline-block font-mono text-xs uppercase tracking-widest text-ink-secondary hover:text-ink transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:rounded"
            >
              Work
            </a>
            <ContactMenu />
          </nav>
        </div>
      </header>

      <div className="absolute inset-0 pointer-events-none flex flex-col justify-between" style={{ paddingLeft: "max(5.6vw, 1.25rem)", paddingRight: "max(5.6vw, 1.25rem)" }}>
        {/* Shortened, refined editorial headline */}
        <div className="relative pt-[20vh] sm:pt-[24vh] md:pt-[30vh] z-20 max-w-2xl">
          <h1 className="font-sans text-[clamp(2.1rem,8.5vw,2.9rem)] sm:text-[clamp(2.6rem,7vw,3.6rem)] md:text-[clamp(3.4rem,4.2vw,4.5rem)] font-light md:font-normal leading-[0.92] md:leading-[0.96] tracking-[-0.06em] text-ink animate-hero-headline select-none">
            <span className="block transform transition-transform duration-700 ease-editorial">
              Building Tomorrow
            </span>
            <span className="block transform transition-transform duration-700 delay-100 ease-editorial">
              with Artificial
            </span>
            <span className="block transform transition-transform duration-700 delay-200 ease-editorial">
              Intelligence
            </span>
          </h1>
        </div>

        <div className="relative z-20 pb-[max(2rem,env(safe-area-inset-bottom,0px))] flex flex-col md:flex-row items-start md:items-end justify-between gap-6">
          <div className="max-w-md pointer-events-auto space-y-4">
            <p className="font-sans text-xs sm:text-sm font-medium text-ink-secondary leading-relaxed backdrop-blur-[2px] rounded-md inline-block">
              Building at the intersection of Artificial Intelligence, Innovation &amp; Business
            </p>

            <div className="flex flex-col gap-2.5 w-full sm:w-auto">
              <a
                href="https://github.com/mohammedkashimji1"
                target="_blank"
                rel="noreferrer"
                aria-label="Explore my work on Mohammed Kashimji's GitHub profile (opens in new tab)"
                className="inline-flex items-center justify-between min-h-[44px] px-6 py-2.5 rounded-full bg-white hover:bg-paper-surface text-ink text-xs font-mono tracking-wider uppercase border border-ink/15 hover:border-ink/35 shadow-xs hover:shadow-md transition-all duration-300 ease-editorial hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink group"
              >
                <span className="font-medium">Explore my work</span>
                <ArrowUpRight className="w-4 h-4 ml-3 text-ink-tertiary group-hover:text-ink group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

              <a
                href="/resume/Mohammed_Kashimji_Resume.pdf"
                target="_blank"
                rel="noreferrer"
                aria-label="Open Mohammed Kashimji's Resume PDF in new tab"
                className="inline-flex items-center justify-between min-h-[44px] px-6 py-2.5 rounded-full bg-white hover:bg-paper-surface text-ink text-xs font-mono tracking-wider uppercase border border-ink/15 hover:border-ink/35 shadow-xs hover:shadow-md transition-all duration-300 ease-editorial hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink group"
              >
                <span className="flex items-center gap-2">
                  <FileText className="w-3.5 h-3.5 text-ink-tertiary group-hover:text-ink" />
                  <span className="font-medium">My Resume</span>
                </span>
                <ArrowUpRight className="w-4 h-4 ml-3 text-ink-tertiary group-hover:text-ink group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>
          </div>

          <div className="text-left md:text-right font-mono text-[11px] sm:text-xs text-ink-tertiary tracking-wide leading-relaxed space-y-0.5 pointer-events-none">
            <div className="text-ink font-medium">AIML Student</div>
            <div>AI &amp; GenAI Enthusiast</div>
            <div>Turning Ideas into Intelligent Solutions</div>
          </div>
        </div>
      </div>
    </section>
  );
};