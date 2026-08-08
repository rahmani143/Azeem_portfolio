import React from "react";
import { ThemeToggle } from "@/components/ui/theme-toggle";

export const SocialSidebar = () => {
  return (
    <div className="fixed left-3 top-24 z-[120] flex flex-col items-center space-y-3 sm:left-4 sm:top-28 max-h-[60vh] overflow-y-auto p-1">
      <div className="pointer-events-auto mb-2 flex items-center justify-center">
        <a href="#hero" className="inline-flex items-center justify-center h-10 w-10 rounded-lg bg-[#0080ff] dark:bg-[#00f0ff] text-white shadow-md">
          <span className="sr-only">Home</span>
          <svg className="w-6 h-6 opacity-90" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M47.5 4.44337C49.047 3.55021 50.953 3.55021 52.5 4.44338L87.3372 24.5566C88.8842 25.4498 89.8372 27.1004 89.8372 28.8868V69.1132C89.8372 70.8996 88.8842 72.5502 87.3372 73.4434L52.5 93.5566C50.953 94.4498 49.047 94.4498 47.5 93.5566L12.6628 73.4434C11.1158 72.5502 10.1628 70.8996 10.1628 69.1132V28.8867C10.1628 27.1004 11.1158 25.4498 12.6628 24.5566L47.5 4.44337Z" fill="currentColor" className="text-white dark:text-black"/>
            <path d="M50.2 13L81.4 31V67L50.2 85L19 67V31L50.2 13Z" stroke="white" className="dark:stroke-black" strokeWidth="4.8" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M50.2 31.4L67.8 41.4V56.6L50.2 66.6L32.6 56.6V41.4L50.2 31.4Z" stroke="white" className="dark:stroke-black" strokeWidth="4.8" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M50.2 13V31.4" stroke="white" className="dark:stroke-black" strokeWidth="4.8" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M81.4 31L67.8 41.4" stroke="white" className="dark:stroke-black" strokeWidth="4.8" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M81.4 67L67.8 56.6" stroke="white" className="dark:stroke-black" strokeWidth="4.8" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M50.2 85V66.6" stroke="white" className="dark:stroke-black" strokeWidth="4.8" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M19 67L32.6 56.6" stroke="white" className="dark:stroke-black" strokeWidth="4.8" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M19 31L32.6 41.4" stroke="white" className="dark:stroke-black" strokeWidth="4.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </a>
      </div>
      <div className="pointer-events-auto mb-2">
        <ThemeToggle />
      </div>
      <div className="flex items-center space-x-2 bg-transparent">
        <a
          href="https://github.com/rahmani143"
          target="_blank"
          rel="noopener noreferrer"
          className="w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center rounded-full bg-white dark:bg-[#0b0b0b] text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-white/10 shadow-sm hover:scale-105 transition-transform duration-150"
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
          className="w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center rounded-full bg-white dark:bg-[#0b0b0b] text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-white/10 shadow-sm hover:scale-105 transition-transform duration-150"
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
          className="w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center rounded-full bg-white dark:bg-[#0b0b0b] text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-white/10 shadow-sm hover:scale-105 transition-transform duration-150"
          aria-label="Email"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
            <polyline points="22,6 12,13 2,6"></polyline>
          </svg>
        </a>
      </div>
      <div className="w-px h-10 bg-gradient-to-b from-gray-300 dark:from-gray-500 to-transparent mt-3"></div>
    </div>
  );
};
