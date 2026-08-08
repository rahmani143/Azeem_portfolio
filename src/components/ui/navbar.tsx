"use client";

import React, { useState, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/ui/theme-toggle";

const navItems = [
  { href: "#about", label: "About" },
  { href: "#work", label: "Work" },
  { href: "#achievements", label: "Achievements" },
  { href: "#career", label: "Career" },
  { href: "#contact", label: "Contact", hasNotification: true },
];

const NavLink = ({ href, children, hasNotification = false }: { href: string; children: React.ReactNode; hasNotification?: boolean }) => (
  <a
    href={href}
    className="pointer-events-auto h-10 xl:h-12 bg-white/70 dark:bg-black/40 backdrop-blur-md border border-gray-200/50 dark:border-white/10 rounded-full px-3 xl:px-5 flex items-center justify-center shadow-lg hover:shadow-xl hover:border-[#0080ff]/30 dark:hover:border-[#00f0ff]/30 transition-all duration-300 group transform hover:-translate-y-1"
  >
    <span className="relative text-[10px] xl:text-xs font-semibold text-gray-600 dark:text-gray-300 group-hover:text-[#0080ff] dark:group-hover:text-[#00f0ff] transition-all duration-300 group-hover:scale-110 tracking-wider uppercase inline-block whitespace-nowrap">
      {children}
      {hasNotification && (
        <span className="absolute -top-1 -right-2 w-2 h-2 bg-[#0080ff] dark:bg-[#00f0ff] rounded-full shadow-[0_0_8px_rgba(0,128,255,0.8)] dark:shadow-[0_0_8px_rgba(0,240,255,0.8)] animate-pulse"></span>
      )}
    </span>
  </a>
);

const SocialLinks = () => (
  <div className="flex items-center justify-center gap-3 pt-3">
    <a
      href="https://github.com/rahmani143"
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white dark:bg-[#111] text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-white/10 shadow-sm transition hover:bg-[#0080ff] dark:hover:bg-[#00f0ff] hover:text-white"
      aria-label="GitHub"
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A4.8 4.8 0 0 0 8 18v4"></path>
        <path d="M12 18h.01"></path>
      </svg>
    </a>
    <a
      href="https://www.linkedin.com/in/ibrahim-azeem/"
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white dark:bg-[#111] text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-white/10 shadow-sm transition hover:bg-[#0080ff] dark:hover:bg-[#00f0ff] hover:text-white"
      aria-label="LinkedIn"
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
        <rect x="2" y="9" width="4" height="12"></rect>
        <circle cx="4" cy="4" r="2"></circle>
      </svg>
    </a>
    <a
      href="mailto:bss10i19ibrahimazeem@gmail.com"
      className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white dark:bg-[#111] text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-white/10 shadow-sm transition hover:bg-[#0080ff] dark:hover:bg-[#00f0ff] hover:text-white"
      aria-label="Email"
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
        <polyline points="22,6 12,13 2,6"></polyline>
      </svg>
    </a>
  </div>
);

const MobileDrawer = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => (
  <>
    <div
      className={cn(
        "fixed inset-0 z-[105] bg-black/40 backdrop-blur-sm transition-opacity duration-300 lg:hidden",
        isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      )}
      onClick={onClose}
    />

    <aside
      className={cn(
        "fixed inset-y-0 left-0 z-[110] w-[85vw] max-w-[320px] bg-white dark:bg-[#050505] shadow-2xl border-r border-gray-200/80 dark:border-white/10 transition-transform duration-300 flex flex-col justify-between",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}
    >
      <div className="p-5 pt-6 space-y-6">
        <div className="flex items-center justify-between gap-3">
          <a href="#hero" onClick={onClose} className="inline-flex items-center justify-center h-12 w-12 rounded-2xl bg-[#0080ff] dark:bg-[#00f0ff] text-white shadow-lg">
            <span className="sr-only">Home</span>
            <svg width="24" height="24" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="6" strokeLinejoin="round" strokeLinecap="round">
              <polygon points="50,5 89,27.5 89,72.5 50,95 11,72.5 11,27.5" />
            </svg>
          </a>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-gray-200/80 dark:border-white/10 bg-white dark:bg-black/20 text-black dark:text-white transition hover:bg-gray-100 dark:hover:bg-white/10"
            aria-label="Close menu"
          >
            ✕
          </button>
        </div>

        <div className="space-y-4">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={onClose}
              className="block rounded-2xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/5 px-4 py-4 text-base font-semibold text-black dark:text-white transition hover:border-[#0080ff]/40 dark:hover:border-[#00f0ff]/40 hover:bg-[#0080ff]/10 dark:hover:bg-[#00f0ff]/10"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="space-y-3 pt-3 border-t border-gray-200 dark:border-white/10">
          <div className="space-y-2">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-gray-500 dark:text-gray-400">
              Theme Mode
            </h3>
            <div className="pointer-events-auto">
              <ThemeToggle />
            </div>
          </div>
          <div>
            <SocialLinks />
          </div>
        </div>
      </div>
      
    </aside>
  </>
);

export const Navbar = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > 50 && currentScrollY > lastScrollY.current) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 inset-x-0 z-50 w-full bg-white/90 dark:bg-black/90 backdrop-blur-xl shadow-sm transition-all duration-500 ease-in-out",
          isVisible ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"
        )}
      >
        <div className="w-full max-w-7xl mx-auto px-4 py-4 flex items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="pointer-events-auto inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white/90 dark:bg-black/70 text-black dark:text-white border border-gray-200/80 dark:border-white/10 shadow-lg lg:hidden"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open menu"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M4 7h16" />
                <path d="M4 12h16" />
                <path d="M4 17h16" />
              </svg>
            </button>
            <a href="#hero" className="pointer-events-auto h-12 w-12 rounded-xl bg-[#0080ff] dark:bg-[#00f0ff] flex items-center justify-center shadow-lg shadow-[#0080ff]/20 dark:shadow-[#00f0ff]/20 group hover:scale-105 transition-transform duration-300">
              <svg
                width="28"
                height="28"
                viewBox="0 0 100 100"
                fill="none"
                stroke="#fff"
                className="dark:stroke-black transition-transform duration-700 ease-in-out group-hover:rotate-180"
                strokeWidth="6"
                strokeLinejoin="round"
                strokeLinecap="round"
              >
                <polygon points="50,5 89,27.5 89,72.5 50,95 11,72.5 11,27.5" />
                <polygon points="50,28 72,40.5 72,59.5 50,72 28,59.5 28,40.5" />
                <line x1="50" y1="5" x2="50" y2="28" />
                <line x1="89" y1="27.5" x2="72" y2="40.5" />
                <line x1="89" y1="72.5" x2="72" y2="59.5" />
                <line x1="50" y1="95" x2="50" y2="72" />
                <line x1="11" y1="72.5" x2="28" y2="59.5" />
                <line x1="11" y1="27.5" x2="28" y2="40.5" />
              </svg>
            </a>
          </div>

          <div className="hidden lg:flex items-center gap-1.5 xl:gap-3 flex-shrink">
            <NavLink href="#about">About</NavLink>
            <NavLink href="#work">Work</NavLink>
            <NavLink href="#achievements">Achievements</NavLink>
            <NavLink href="#career">Career</NavLink>
            <NavLink href="#contact" hasNotification={true}>Contact</NavLink>
          </div>

          <div className="flex items-center gap-3 lg:gap-4 flex-shrink-0">
            <div className="hidden lg:block pointer-events-auto shadow-lg rounded-full">
              <ThemeToggle />
            </div>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="pointer-events-auto relative cursor-pointer z-[100] items-center justify-center gap-2 overflow-hidden rounded-full border border-gray-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-6 py-3 font-bold text-black dark:text-zinc-200 transition-all duration-500 hover:scale-105 hover:text-white dark:hover:text-black active:scale-95 uppercase tracking-wider text-xs shadow-lg group flex"
            >
              <div className="absolute inset-0 -z-10 translate-x-[150%] translate-y-[150%] scale-[2.5] rounded-[100%] bg-[#0080ff] dark:bg-[#00f0ff] transition-transform duration-1000 group-hover:translate-x-[0%] group-hover:translate-y-[0%]"></div>
              <span>Resume</span>
            </a>
          </div>
        </div>
      </header>

      <MobileDrawer isOpen={drawerOpen} onClose={() => setDrawerOpen(false)} />

      {/* Removed redundant mobile bottom social bar to keep the drawer clean and avoid duplicate social controls */}
    </>
  );
};
