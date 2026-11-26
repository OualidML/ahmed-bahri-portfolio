"use client";

import React from "react";
import { motion } from "framer-motion";
import { TIER1_PROJECTS, TIER2_PROJECTS, Tier1Project } from "@/lib/data";
import {
  ExternalLink,
  Github,
  Maximize2,
  Cpu,
  FolderGit2,
  ArrowRight,
} from "lucide-react";

interface ProjectGridProps {
  onSelectProject: (project: Tier1Project) => void;
}

export default function ProjectGrid({ onSelectProject }: ProjectGridProps) {
  const tier2GridCols =
    TIER2_PROJECTS.length === 1
      ? "grid-cols-1 max-w-md"
      : TIER2_PROJECTS.length === 2
      ? "grid-cols-1 sm:grid-cols-2 max-w-4xl"
      : TIER2_PROJECTS.length === 3
      ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
      : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4";

  return (
    <section id="projects" className="scroll-mt-24 py-20 lg:py-28 border-t border-slate-800/80 relative">
      <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12">
        {/* Section Header */}
        <div className="mb-14 space-y-2 max-w-[65ch]">
          <div className="flex items-center gap-2 font-mono text-xs text-sky-400">
            <span className="text-slate-600">//</span>
            <span>ENGINEERING_PORTFOLIO</span>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl font-sans">
            Featured Systems &amp; Case Studies
          </h2>
          <p className="text-sm leading-relaxed text-slate-400">
            Production case studies detailing clinical AI calibration, multimodal neural architectures, and zero-downtime offline software.
          </p>
        </div>

        {/* ============================================================== */}
        {/* TIER 1: FLAGSHIP CASE STUDIES (MODAL ENABLED)                  */}
        {/* ============================================================== */}
        <div className="mb-20 space-y-6">
          <div className="flex items-center gap-3 font-mono text-xs text-slate-300">
            <span className="rounded-md bg-sky-950/60 px-2.5 py-1 text-sky-300 border border-sky-500/30 font-bold">
              TIER 1
            </span>
            <span className="font-semibold text-slate-200 uppercase tracking-wider text-xs">
              Flagship Case Studies (Interactive Inspector Enabled)
            </span>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {TIER1_PROJECTS.map((project) => (
              <motion.div
                key={project.id}
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 350, damping: 25 }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-800/80 bg-[#0D1321]/90 transition-colors hover:border-slate-700/80 shadow-subtle-card"
              >
                {/* 16:10 Primary Image Container */}
                <div
                  onClick={() => onSelectProject(project)}
                  className="relative aspect-[16/10] w-full overflow-hidden rounded-t-2xl border-b border-slate-800 bg-[#070B14] cursor-pointer"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={project.images[0]}
                    alt={project.title}
                    className="relative z-10 w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    onError={(e) => {
                      (e.target as HTMLElement).style.display = "none";
                    }}
                  />

                  {/* Fallback Placeholder */}
                  <div className="absolute inset-0 z-0 flex flex-col items-center justify-center bg-[#070B14] font-mono text-xs text-slate-400 p-4 text-center">
                    <Cpu className="h-6 w-6 text-sky-400 mb-2" />
                    <span className="font-bold text-slate-200">{project.category}</span>
                    <span className="text-[10px] text-slate-400 mt-1">{project.images[0]}</span>
                  </div>

                  {/* Category Badge */}
                  <div className="absolute top-3 left-3 z-20">
                    <span className="rounded-md border border-slate-800 bg-[#070B14]/90 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-sky-300 backdrop-blur-sm">
                      {project.category}
                    </span>
                  </div>

                  {/* Quick Expand Icon */}
                  <div className="absolute top-3 right-3 z-20 rounded-md bg-[#070B14]/80 p-1.5 text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="h-3.5 w-3.5 text-sky-400" />
                  </div>
                </div>

                {/* Content Body */}
                <div className="flex flex-1 flex-col justify-between p-6 space-y-5">
                  <div className="space-y-3">
                    <h3
                      onClick={() => onSelectProject(project)}
                      className="text-lg font-bold text-white transition-colors cursor-pointer group-hover:text-sky-300 font-sans"
                    >
                      {project.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-slate-300 line-clamp-2">
                      {project.tagline}
                    </p>

                    {/* Highlights Grid */}
                    <div className="grid grid-cols-2 gap-2 rounded-xl border border-slate-800/80 bg-[#070B14]/60 p-2.5 font-mono text-[11px] tabular-nums">
                      {project.highlights.slice(0, 2).map((hl, i) => (
                        <div key={i} className="space-y-0.5">
                          <div className="text-[10px] text-slate-400 uppercase">{hl.label}</div>
                          <div className="font-bold text-sky-400">{hl.value}</div>
                        </div>
                      ))}
                    </div>

                    {/* Tech Tags */}
                    <div className="flex flex-wrap gap-1.5 font-mono text-[10px]">
                      {project.tags.slice(0, 4).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-slate-800 bg-[#070B14] px-2 py-0.5 text-slate-400"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions Bar */}
                  <div className="flex items-center justify-between border-t border-slate-800/80 pt-4">
                    <button
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-sky-400 transition-colors hover:text-sky-300"
                    >
                      <Maximize2 className="h-3.5 w-3.5" />
                      <span>Inspect Case Study</span>
                    </button>

                    <div className="flex items-center gap-2">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Live demo for ${project.title}`}
                          className="rounded-lg border border-slate-800 bg-[#070B14] p-1.5 text-slate-400 hover:border-slate-700 hover:text-white transition-colors"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Source repository for ${project.title}`}
                          className="rounded-lg border border-slate-800 bg-[#070B14] p-1.5 text-slate-400 hover:border-slate-700 hover:text-white transition-colors"
                        >
                          <Github className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ============================================================== */}
        {/* TIER 2: OPEN SOURCE & BENCHMARKS                               */}
        {/* ============================================================== */}
        <div className="space-y-6">
          <div className="flex items-center gap-3 font-mono text-xs text-slate-300">
            <span className="rounded-md bg-slate-900 px-2.5 py-1 text-slate-400 border border-slate-800 font-semibold">
              TIER 2
            </span>
            <span className="font-semibold text-slate-200 uppercase tracking-wider text-xs">
              Repositories &amp; Predictive Machine Learning Models
            </span>
          </div>

          <div className={`grid gap-5 ${tier2GridCols}`}>
            {TIER2_PROJECTS.map((proj) => (
              <motion.div
                key={proj.id}
                whileHover={{ y: -3 }}
                transition={{ type: "spring", stiffness: 350, damping: 25 }}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-800/80 bg-[#0D1321]/80 transition-colors hover:border-slate-700/80 shadow-subtle-card"
              >
                {/* 16:10 Top Banner */}
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-t-2xl border-b border-slate-800 bg-[#070B14]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={proj.image}
                    alt={proj.title}
                    className="relative z-10 w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    onError={(e) => {
                      (e.target as HTMLElement).style.display = "none";
                    }}
                  />
                  {/* Fallback */}
                  <div className="absolute inset-0 z-0 flex flex-col items-center justify-center p-2 text-center font-mono text-[10px] text-slate-400 bg-[#070B14]">
                    <FolderGit2 className="h-5 w-5 text-sky-400 mb-1" />
                    <span>{proj.image}</span>
                  </div>
                </div>

                {/* Content Body */}
                <div className="flex flex-1 flex-col justify-between p-5 space-y-3">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] uppercase font-bold text-sky-400">
                        {proj.category}
                      </span>
                      <div className="flex items-center gap-1.5">
                        {proj.liveUrl && (
                          <a
                            href={proj.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Live site for ${proj.title}`}
                            className="text-slate-400 hover:text-white transition-colors"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        )}
                        <a
                          href={proj.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`GitHub repo for ${proj.title}`}
                          className="text-slate-400 hover:text-white transition-colors"
                        >
                          <Github className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>

                    <h4 className="text-base font-bold text-white group-hover:text-sky-300 transition-colors font-sans">
                      {proj.title}
                    </h4>
                    <p className="text-xs text-slate-300 leading-relaxed line-clamp-2">
                      {proj.description}
                    </p>

                    {proj.stats && (
                      <div className="rounded-md border border-slate-800 bg-[#070B14] px-2 py-0.5 font-mono text-[10px] text-sky-300 tabular-nums">
                        {proj.stats}
                      </div>
                    )}
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1 font-mono text-[9px] pt-3 border-t border-slate-800/60">
                    {proj.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded bg-slate-900 px-1.5 py-0.5 text-slate-400 border border-slate-800/80"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
