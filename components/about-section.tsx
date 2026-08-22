import React from "react";

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="relative bg-paper py-28 md:py-36 border-t border-grid-line scroll-mt-12 md:scroll-mt-20 overflow-hidden"
      aria-labelledby="about-heading"
    >
      <div className="absolute inset-0 pointer-events-none opacity-40" aria-hidden="true">
        <div className="hidden lg:grid h-full grid-cols-12 max-w-7xl mx-auto px-6">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={`about-grid-${i}`} className="border-r border-grid-line h-full" />
          ))}
        </div>
      </div>

      <div className="relative max-w-5xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="mb-14 md:mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-paper-muted border border-ink/10 text-ink text-[11px] font-mono tracking-widest uppercase mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan" />
            ABOUT
          </div>
          <h2
            id="about-heading"
            className="font-sans text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-ink tracking-tight leading-[1.08] max-w-3xl"
          >
            Turning ideas into meaningful solutions.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
          <div className="md:col-span-4 border-l-2 border-accent-cyan/60 pl-4 py-1">
            <p className="font-mono text-xs text-ink-tertiary uppercase tracking-wider leading-relaxed">
              Perspective &amp; Direction
            </p>
            <p className="font-sans text-sm text-ink-secondary mt-2 leading-relaxed">
              Artificial Intelligence &amp; Machine Learning student driven by practical innovation and real-world impact.
            </p>
          </div>

          <div className="md:col-span-8 space-y-6 sm:space-y-8 font-sans text-base sm:text-lg text-ink-secondary leading-relaxed font-light">
            <p className="text-ink text-lg sm:text-xl font-normal leading-relaxed">
              I’m Mohammed Kashimji, an Artificial Intelligence &amp; Machine Learning student passionate about exploring how technology can turn ideas into meaningful solutions.
            </p>

            <p>
              My interests lie in Artificial Intelligence, Generative AI, innovation, and technology-driven problem solving. Alongside my technical foundation in Python, Java, and C, I’m also interested in the broader side of technology—including project management, business, teamwork, and turning concepts into practical outcomes.
            </p>

            <p>
              I enjoy learning new technologies, experimenting with ideas, and continuously expanding my perspective beyond the classroom. I’m currently focused on building projects, developing my skills, and discovering opportunities where AI, innovation, and real-world impact come together.
            </p>

            <div className="pt-4 border-t border-ink/10">
              <blockquote className="italic font-serif text-ink text-lg sm:text-xl">
                “I believe the best technology isn’t just intelligent—it solves problems that matter.”
              </blockquote>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};