import React from "react";
import { Sparkles, CheckCircle2, Compass } from "lucide-react";

export const WorkSection: React.FC = () => {
  return (
    <section
      id="work"
      className="relative bg-paper py-28 md:py-36 border-t border-grid-line scroll-mt-12 md:scroll-mt-20 overflow-hidden"
      aria-labelledby="work-heading"
    >
      <div className="absolute inset-0 pointer-events-none opacity-40" aria-hidden="true">
        <div className="hidden lg:grid h-full grid-cols-12 max-w-7xl mx-auto px-6">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={`work-grid-${i}`} className="border-r border-grid-line h-full" />
          ))}
        </div>
      </div>

      <div className="relative max-w-5xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="mb-16 md:mb-24">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-paper-muted border border-ink/10 text-ink text-[11px] font-mono tracking-widest uppercase mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan" />
            WORK
          </div>
          <h2
            id="work-heading"
            className="font-sans text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-ink tracking-tight leading-[1.08]"
          >
            Selected Work
          </h2>
        </div>

        {/* ========================================================
            GROUP 1: COMPLETED PROJECTS
            ======================================================== */}
        <div className="mb-20">
          <div className="flex items-center gap-3 mb-8 pb-3 border-b border-ink/10">
            <CheckCircle2 className="w-4 h-4 text-ink-tertiary" />
            <h3 className="font-mono text-xs sm:text-sm uppercase tracking-widest text-ink font-semibold">
              COMPLETED PROJECTS
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Project 01 */}
            <article className="group relative p-7 sm:p-8 rounded-3xl bg-white/80 border border-ink/10 hover:border-ink/25 shadow-xs hover:shadow-md transition-all duration-300 ease-editorial hover:-translate-y-1">
              <div className="flex items-center justify-between gap-4 mb-6">
                <span className="font-mono text-xs font-semibold tracking-wider text-ink-tertiary">
                  01
                </span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-200">
                  COMPLETED
                </span>
              </div>

              <h4 className="font-sans text-xl sm:text-2xl font-medium text-ink mb-4 leading-snug">
                Dynamic Traffic Light Control Using AI &amp; Computer Vision
              </h4>

              <p className="font-sans text-sm sm:text-base text-ink-secondary font-light leading-relaxed mb-8">
                Developed collaboratively with friends, this project explores the use of Artificial Intelligence and Computer Vision for dynamic traffic-light control, with the goal of creating a smarter and more adaptive traffic-management system.
              </p>

              <div className="pt-6 border-t border-ink/5">
                <p className="font-mono text-[10px] uppercase tracking-widest text-ink-tertiary mb-3">
                  Technologies / Concepts
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 rounded-lg bg-paper-surface border border-ink/10 text-ink text-xs font-sans">
                    Artificial Intelligence
                  </span>
                  <span className="px-3 py-1 rounded-lg bg-paper-surface border border-ink/10 text-ink text-xs font-sans">
                    Computer Vision
                  </span>
                  <span className="px-3 py-1 rounded-lg bg-paper-surface border border-ink/10 text-ink text-xs font-sans">
                    Smart Traffic Management
                  </span>
                </div>
              </div>
            </article>

            {/* Project 02 */}
            <article className="group relative p-7 sm:p-8 rounded-3xl bg-white/80 border border-ink/10 hover:border-ink/25 shadow-xs hover:shadow-md transition-all duration-300 ease-editorial hover:-translate-y-1">
              <div className="flex items-center justify-between gap-4 mb-6">
                <span className="font-mono text-xs font-semibold tracking-wider text-ink-tertiary">
                  02
                </span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-200">
                  COMPLETED
                </span>
              </div>

              <h4 className="font-sans text-xl sm:text-2xl font-medium text-ink mb-4 leading-snug">
                Recipe Database Management System
              </h4>

              <p className="font-sans text-sm sm:text-base text-ink-secondary font-light leading-relaxed mb-8">
                A DBMS project developed to manage and organize recipe-related information efficiently. Mohammed has foundational knowledge of DBMS.
              </p>

              <div className="pt-6 border-t border-ink/5">
                <p className="font-mono text-[10px] uppercase tracking-widest text-ink-tertiary mb-3">
                  Technologies / Concepts
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 rounded-lg bg-paper-surface border border-ink/10 text-ink text-xs font-sans">
                    Database Management
                  </span>
                  <span className="px-3 py-1 rounded-lg bg-paper-surface border border-ink/10 text-ink text-xs font-sans">
                    DBMS
                  </span>
                  <span className="px-3 py-1 rounded-lg bg-paper-surface border border-ink/10 text-ink text-xs font-sans">
                    Data Organization
                  </span>
                </div>
              </div>
            </article>
          </div>
        </div>

        {/* ========================================================
            GROUP 2: CURRENTLY WORKING ON
            ======================================================== */}
        <div>
          <div className="flex items-center gap-3 mb-8 pb-3 border-b border-ink/10">
            <Sparkles className="w-4 h-4 text-cyan-600" />
            <h3 className="font-mono text-xs sm:text-sm uppercase tracking-widest text-ink font-semibold">
              CURRENTLY WORKING ON
            </h3>
          </div>

          <div className="space-y-8">
            {/* Project 03 - Featured Exploration */}
            <article className="group relative p-8 sm:p-10 lg:p-12 rounded-3xl bg-gradient-to-br from-white via-white/95 to-paper-muted/60 border border-cyan-500/30 hover:border-cyan-500/60 shadow-lg shadow-cyan-500/5 transition-all duration-300 ease-editorial hover:-translate-y-1">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <span className="font-mono text-xs font-semibold tracking-wider text-cyan-700 bg-cyan-50 px-2.5 py-1 rounded-md border border-cyan-200">
                  03 — CURRENT EXPLORATION
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider bg-cyan-500/10 text-cyan-800 border border-cyan-500/25">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-cyan"></span>
                  </span>
                  CURRENTLY WORKING ON
                </span>
              </div>

              <h4 className="font-sans text-2xl sm:text-3xl lg:text-4xl font-normal text-ink mb-6 leading-tight tracking-tight max-w-4xl">
                Autonomous Cognitive Load Intervention Using Facial Micro-Expression Tracking and Generative AI in Adaptive E-Learning Environments
              </h4>

              <p className="font-sans text-base sm:text-lg text-ink-secondary font-light leading-relaxed mb-10 max-w-3xl">
                An advanced AI project exploring the combination of facial micro-expression tracking, computer vision, Generative AI, cognitive-load analysis, adaptive e-learning, and personalized educational intervention.
              </p>

              <div className="pt-8 border-t border-ink/10">
                <p className="font-mono text-xs uppercase tracking-widest text-ink-tertiary mb-4">
                  Core Exploration &amp; AI Focus Areas
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {[
                    "Facial Micro-Expression Tracking",
                    "Computer Vision",
                    "Generative AI",
                    "Cognitive-Load Analysis",
                    "Adaptive E-Learning",
                    "Personalized Educational Intervention",
                  ].map((concept) => (
                    <span
                      key={concept}
                      className="px-3.5 py-1.5 rounded-xl bg-white border border-cyan-600/20 text-ink text-xs sm:text-sm font-sans font-medium shadow-2xs hover:border-cyan-600/40 transition-colors"
                    >
                      {concept}
                    </span>
                  ))}
                </div>
              </div>
            </article>

            {/* Project 04 - Salah Application */}
            <article className="group relative p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-white via-white/95 to-paper-muted/50 border border-ink/15 hover:border-cyan-500/50 shadow-md shadow-ink/5 transition-all duration-300 ease-editorial hover:-translate-y-1">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-semibold tracking-wider text-ink-tertiary bg-paper-surface px-2.5 py-1 rounded-md border border-ink/10">
                    04
                  </span>
                  <span className="font-mono text-xs text-ink-secondary">
                    PRAYER TIME SYSTEM
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider bg-cyan-500/10 text-cyan-800 border border-cyan-500/25">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-cyan"></span>
                  </span>
                  CURRENTLY WORKING ON
                </span>
              </div>

              <h4 className="font-sans text-2xl sm:text-3xl font-medium text-ink mb-4 leading-snug">
                Salah (Prayer Time) Application
              </h4>

              <p className="font-sans text-base sm:text-lg text-ink-secondary font-light leading-relaxed mb-8 max-w-3xl">
                Building a location-based application that calculates and displays precise daily prayer schedules based on the user’s location.
              </p>

              <div className="pt-6 border-t border-ink/10">
                <p className="font-mono text-xs uppercase tracking-widest text-ink-tertiary mb-3">
                  Technologies / Concepts
                </p>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Location-Based Services",
                    "Prayer Time Calculation",
                    "Algorithm Development",
                    "Responsive UI",
                    "Mobile-Friendly Design",
                  ].map((tech) => (
                    <span
                      key={tech}
                      className="px-3.5 py-1.5 rounded-xl bg-paper-surface border border-ink/10 text-ink text-xs sm:text-sm font-sans font-medium hover:border-ink/25 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
};