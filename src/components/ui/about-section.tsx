"use client";

import React, { useState } from "react";

export const AboutSection = () => {
  const [expanded, setExpanded] = useState(false);

  return (
    <section
      id="about"
      className="relative w-full py-20 sm:py-32 bg-white dark:bg-transparent"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center mb-10 sm:mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-black dark:text-white font-mono">
            <span className="text-[#0080ff] dark:text-[#00f0ff]">01.</span> About Me
          </h2>
          <div className="h-px bg-gray-200 dark:bg-[#222] flex-grow ml-6"></div>
        </div>

        <div className="text-gray-600 dark:text-gray-400 leading-relaxed space-y-6 text-lg">
          <p>
            I am a software engineer and <strong>NIT Warangal</strong> student specializing in backend architectures, computer vision, and agentic AI. I design software systems that process real-time data streams and execute complex AI workflows.
          </p>

          <div className={`${expanded ? "block" : "hidden"} md:block space-y-6`}>
              <p>
                My experience includes building asynchronous Python pipelines at <strong>KFUPM</strong> and deploying deep learning models on hardware-restricted platforms.
              </p>
              <p>
                I prioritize system efficiency and low-latency performance. I am currently developing <strong>Drishti OS</strong>, a multi-task computer vision pipeline for simultaneous facial recognition and anomaly identification. I optimized this system to cut execution time by 50% while keeping peak memory consumption strictly under 2GB. When you review my projects, you will see scalable solutions verified by concrete metrics.
              </p>
              <p>
                I actively build software that interfaces with physical systems and complex data models. If you examine my recent work, you will find a real-time predictive modeling system built with <strong>Rust</strong> that improved forecasting accuracy by 18%. I write clean, optimized code and construct precise software systems designed for speed and reliability.
              </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="md:hidden mt-8 inline-flex items-center gap-2 rounded-full border border-gray-300 dark:border-white/10 bg-white dark:bg-black/20 px-5 py-3 text-sm font-semibold text-black dark:text-white transition-all duration-300 hover:border-[#0080ff] dark:hover:border-[#00f0ff] hover:bg-[#0080ff]/10 dark:hover:bg-[#00f0ff]/10"
        >
          {expanded ? "Read Less ▲" : "Read More ▼"}
        </button>
      </div>
    </section>
  );
};
