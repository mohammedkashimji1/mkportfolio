"use client";

import React, { useState, useEffect, useRef } from "react";
import { ArrowUpRight, Mail, Linkedin } from "lucide-react";

export const ContactMenu: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
        buttonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent | TouchEvent) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(e.target as Node) &&
        buttonRef.current &&
        !buttonRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleOutsideClick);
      document.addEventListener("touchstart", handleOutsideClick);
    }
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("touchstart", handleOutsideClick);
    };
  }, [isOpen]);

  return (
    <div className="relative inline-block text-left">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-label="Let's talk — contact Mohammed Kashimji"
        className="group inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-full bg-white/90 hover:bg-white text-ink text-xs font-mono tracking-wider uppercase border border-ink/10 hover:border-ink/25 shadow-xs backdrop-blur-md transition-all duration-300 ease-editorial active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2"
      >
        <span className="relative flex h-2 w-2 mr-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-cyan"></span>
        </span>
        <span className="font-medium">Let&apos;s talk</span>
      </button>

      {isOpen && (
        <div
          ref={menuRef}
          role="dialog"
          aria-label="Contact options"
          className="absolute right-0 mt-2.5 w-64 origin-top-right rounded-2xl bg-white/95 backdrop-blur-xl p-2 border border-ink/10 shadow-xl shadow-ink/10 focus:outline-none z-50 animate-in fade-in zoom-in-95 duration-200"
        >
          <div className="px-3 py-2 border-b border-ink/5 mb-1">
            <p className="font-mono text-[10px] uppercase tracking-widest text-ink-tertiary">
              Direct Contact
            </p>
            <p className="font-sans text-xs font-medium text-ink truncate mt-0.5">
              Mohammed Kashimji
            </p>
          </div>

          <div className="space-y-1">
            <a
              href="https://www.linkedin.com/in/mohammed-kashimji-b95ba92ba?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app"
              target="_blank"
              rel="noreferrer"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-between min-h-[44px] w-full px-3 py-2 rounded-xl text-xs font-sans text-ink hover:bg-paper-muted transition-colors duration-150 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
            >
              <span className="flex items-center gap-2.5">
                <span className="p-1.5 rounded-lg bg-paper-surface border border-ink/5 text-ink-secondary group-hover:text-ink">
                  <Linkedin className="w-3.5 h-3.5" />
                </span>
                <span className="font-medium">LinkedIn</span>
              </span>
              <ArrowUpRight className="w-3.5 h-3.5 text-ink-tertiary group-hover:text-ink group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>

            <a
              href="mailto:mohammedkashimji22@gmail.com"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-between min-h-[44px] w-full px-3 py-2 rounded-xl text-xs font-sans text-ink hover:bg-paper-muted transition-colors duration-150 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
            >
              <span className="flex items-center gap-2.5 truncate">
                <span className="p-1.5 rounded-lg bg-paper-surface border border-ink/5 text-ink-secondary group-hover:text-ink">
                  <Mail className="w-3.5 h-3.5" />
                </span>
                <span className="font-medium truncate">Email</span>
              </span>
              <span className="font-mono text-[10px] text-ink-tertiary group-hover:text-ink ml-2 truncate">
                mohammedkashimji22@gmail.com
              </span>
            </a>
          </div>
        </div>
      )}
    </div>
  );
};