"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Tier1Project } from "@/lib/data";
import {
  X,
  ExternalLink,
  Github,
  CheckCircle2,
  Cpu,
  Layers,
  AlertTriangle,
  Camera,
  TrendingUp,
  ShieldAlert,
} from "lucide-react";

interface ProjectModalProps {
  project: Tier1Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    if (project) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 overflow-hidden"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#070B14]/85 backdrop-blur-md"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ type: "spring", stiffness: 350, damping: 28 }}
            className="relative z-10 flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-800 bg-[#0A0F1D] shadow-2xl"
          >
            {/* Header Bar */}
            <div className="flex items-center justify-between border-b border-slate-800/90 bg-[#0D1321] px-6 py-3.5 select-none">
              <div className="flex items-center gap-2 font-mono text-xs text-slate-300">
                <span className="text-sky-400 font-bold uppercase tracking-wider">
                  [CASE_STUDY_INSPECTOR]
                </span>
                <span className="text-slate-600">/</span>
                <span className="text-slate-400">{project.id}</span>
              </div>

              <button
                onClick={onClose}
                aria-label="Close modal"
                className="rounded-lg border border-slate-800 bg-[#070B14] p-1.5 text-slate-400 transition-colors hover:border-slate-700 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Content */}
            <div className="overflow-y-auto p-6 sm:p-8 space-y-7">
              {/* Top Title & Links */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <span className="rounded-md border border-sky-500/30 bg-sky-950/40 px-3 py-0.5 font-mono text-xs text-sky-300 font-semibold">
                    {project.category}
                  </span>

                  <div className="flex items-center gap-2.5">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 rounded-xl bg-sky-500 px-3.5 py-1.5 font-mono text-xs font-bold text-slate-950 hover:bg-sky-400 transition-colors shadow-sm"
                      >
                        <span>Launch System</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 rounded-xl border border-slate-700 bg-[#0D1321] px-3.5 py-1.5 font-mono text-xs text-slate-200 hover:border-slate-500 hover:text-white transition-colors"
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>Source Code</span>
                      </a>
                    )}
                  </div>
                </div>

                <h3 id="modal-title" className="text-2xl font-black text-white sm:text-3xl font-sans tracking-tight">
                  {project.title}
                </h3>
                <p className="text-sm text-slate-300 leading-[1.65] font-sans">
                  {project.tagline}
                </p>
              </div>

              {/* Highlights Pill Grid */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 font-mono text-xs tabular-nums">
                {project.highlights.map((hl, i) => (
                  <div
                    key={i}
                    className="rounded-xl border border-slate-800 bg-[#070B14]/80 p-3 space-y-0.5"
                  >
                    <div className="text-[10px] text-slate-400 uppercase tracking-wider">{hl.label}</div>
                    <div className="text-sm font-bold text-sky-400">{hl.value}</div>
                  </div>
                ))}
              </div>

              {/* ========================================================== */}
              {/* 3-PART STRUCTURED NARRATIVE: CHALLENGE -> SOLUTION -> RESULT */}
              {/* ========================================================== */}
              <div className="space-y-4">
                <div className="font-mono text-xs text-slate-400 uppercase tracking-wider flex items-center gap-2">
                  <span className="text-sky-400">//</span>
                  <span>STRUCTURED_ENGINEERING_POSTMORTEM</span>
                </div>

                {/* 1. THE PROBLEM */}
                <div className="rounded-xl border border-slate-800/80 bg-[#0D1321] p-5 space-y-2">
                  <div className="flex items-center gap-2 font-mono text-xs font-bold text-amber-400">
                    <ShieldAlert className="h-4 w-4" />
                    <span>PHASE 1: THE PROBLEM &amp; FAILURE MODES</span>
                  </div>
                  <p className="text-xs leading-[1.65] text-slate-300 font-sans">
                    {project.challenge}
                  </p>
                </div>

                {/* 2. THE ENGINEERING SOLUTION */}
                <div className="rounded-xl border border-slate-800/80 bg-[#0D1321] p-5 space-y-3">
                  <div className="flex items-center gap-2 font-mono text-xs font-bold text-sky-400">
                    <Cpu className="h-4 w-4" />
                    <span>PHASE 2: THE ENGINEERING SOLUTION</span>
                  </div>
                  <p className="text-xs leading-[1.65] text-slate-300 font-sans">
                    {project.solution}
                  </p>

                  {/* Architecture breakdown */}
                  <div className="pt-2 space-y-1.5">
                    <div className="font-mono text-[11px] text-slate-400 uppercase tracking-wider">
                      Architectural Building Blocks:
                    </div>
                    {project.technicalArchitecture.map((arch, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2.5 rounded-lg border border-slate-800/60 bg-[#070B14]/80 p-2.5 text-xs text-slate-300 font-mono"
                      >
                        <span className="font-bold text-sky-400">[{idx + 1}]</span>
                        <span className="leading-snug">{arch}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 3. THE MEASURED OUTCOME */}
                <div className="rounded-xl border border-slate-800/80 bg-[#0D1321] p-5 space-y-2">
                  <div className="flex items-center gap-2 font-mono text-xs font-bold text-emerald-400">
                    <TrendingUp className="h-4 w-4" />
                    <span>PHASE 3: THE MEASURED OUTCOME &amp; IMPACT</span>
                  </div>
                  <p className="text-xs leading-[1.65] text-slate-300 font-sans">
                    {project.result}
                  </p>
                </div>
              </div>

              {/* Screenshots Gallery (16:10 aspect ratio, graceful fallback) */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-slate-400 flex items-center gap-2">
                    <Camera className="h-4 w-4 text-sky-400" />
                    <span>SYSTEM SNAPSHOTS (3-VIEW GALLERY)</span>
                  </h4>
                  <span className="font-mono text-[10px] text-slate-400">
                    public/ asset slots
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {(project.images || project.screenshots || []).map((shot, idx) => (
                    <div
                      key={idx}
                      className="relative aspect-[16/10] overflow-hidden rounded-xl border border-slate-800 bg-[#070B14]"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={shot}
                        alt={`${project.title} screenshot ${idx + 1}`}
                        className="relative z-10 h-full w-full object-cover object-top"
                        onError={(e) => {
                          (e.target as HTMLElement).style.display = "none";
                        }}
                      />
                      <div className="absolute inset-0 z-0 flex flex-col items-center justify-center p-2 text-center font-mono text-[10px] text-slate-400 bg-[#070B14]">
                        <Camera className="h-4 w-4 text-sky-400 mb-1" />
                        <span>{shot}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Footer Bar */}
            <div className="flex items-center justify-between border-t border-slate-800 bg-[#0D1321] px-6 py-3">
              <span className="font-mono text-[11px] text-slate-400">
                Press [ESC] or click backdrop to dismiss
              </span>
              <button
                onClick={onClose}
                className="rounded-lg border border-slate-700 bg-slate-800 px-4 py-1.5 font-mono text-xs text-slate-300 hover:border-slate-500 hover:text-white transition-colors"
              >
                Close Inspector
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
