"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  PROFILE_DATA,
  EXPERIENCES_DATA,
  SKILLS_DATA,
  EDUCATION_DATA,
  BENTO_CARDS_DATA,
} from "@/lib/data";
import {
  Brain,
  Database,
  Users,
  Code2,
  CheckCircle2,
} from "lucide-react";

export default function BentoAbout() {
  const cardHoverMotion = {
    whileHover: { y: -3 },
    transition: { type: "spring", stiffness: 350, damping: 25 },
  };

  const { header, card1, card2, card3, card4 } = BENTO_CARDS_DATA;

  return (
    <section id="about" className="scroll-mt-24 py-20 lg:py-28 border-t border-slate-800/80 relative">
      <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12">
        {/* Section Header */}
        <div className="mb-14 space-y-2 max-w-[65ch]">
          <div className="flex items-center gap-2 font-mono text-xs text-sky-400">
            <span className="text-slate-600">//</span>
            <span>{header.tag}</span>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl font-sans">
            {header.title}
          </h2>
          <p className="text-sm leading-relaxed text-slate-400">
            {header.subtitle}
          </p>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
          {/* CARD 1: Applied AI & Calibration (Spans 7 cols on lg) */}
          <motion.div
            {...cardHoverMotion}
            className="group relative flex flex-col justify-between rounded-2xl border border-slate-800/80 bg-[#0D1321]/80 p-7 lg:p-8 backdrop-blur transition-colors hover:border-slate-700/80 lg:col-span-7"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sky-400">
                  <Brain className="h-5 w-5" />
                  <span className="font-mono text-xs uppercase tracking-wider font-bold">
                    {card1.category}
                  </span>
                </div>
                <span className="rounded-md border border-slate-800 bg-[#070B14] px-2.5 py-0.5 font-mono text-[11px] text-sky-300">
                  {card1.badge}
                </span>
              </div>

              <h3 className="text-xl font-bold text-white sm:text-2xl font-sans">
                {card1.title}
              </h3>

              <p className="text-sm leading-[1.65] text-slate-300 max-w-[65ch]">
                {card1.description}
              </p>

              {/* Scannable Metric Bullets */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 font-mono text-xs tabular-nums">
                {card1.metrics.map((m, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-slate-800 bg-[#070B14]/80 p-3.5 space-y-1"
                  >
                    <div className="text-[10px] uppercase text-slate-400">{m.label}</div>
                    <div className="text-lg font-bold text-sky-400">{m.value}</div>
                    <div className="text-[11px] text-slate-400">{m.subtext}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2 pt-4 border-t border-slate-800/80 font-mono text-[11px] text-slate-400">
              {card1.tags.map((tag) => (
                <span key={tag} className="text-sky-400">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* CARD 2: Offline-First & Resilient Systems (Spans 5 cols on lg) */}
          <motion.div
            {...cardHoverMotion}
            className="group relative flex flex-col justify-between rounded-2xl border border-slate-800/80 bg-[#0D1321]/80 p-7 lg:p-8 backdrop-blur transition-colors hover:border-slate-700/80 lg:col-span-5"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sky-400">
                  <Database className="h-5 w-5" />
                  <span className="font-mono text-xs uppercase tracking-wider font-bold">
                    {card2.category}
                  </span>
                </div>
                <span className="rounded-md border border-slate-800 bg-[#070B14] px-2.5 py-0.5 font-mono text-[11px] text-slate-400">
                  {card2.badge}
                </span>
              </div>

              <h3 className="text-xl font-bold text-white font-sans">
                {card2.title}
              </h3>

              <p className="text-sm leading-[1.65] text-slate-300">
                {card2.description}
              </p>

              <div className="grid grid-cols-2 gap-3 pt-2 font-mono text-xs tabular-nums">
                {card2.metrics.map((m, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-slate-800 bg-[#070B14]/80 p-3 space-y-1"
                  >
                    <div className="text-[10px] text-slate-400">{m.label}</div>
                    <div className="text-base font-bold text-white">{m.value}</div>
                    <div className="text-[10px] text-emerald-400 font-semibold">{m.subtext}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-800/80 font-mono text-[11px] text-slate-400">
              ⚡ {card2.footerText}
            </div>
          </motion.div>

          {/* CARD 3: Experience & Technical Mentorship (Spans 6 cols on lg) */}
          <motion.div
            id="experience"
            {...cardHoverMotion}
            className="scroll-mt-24 group relative flex flex-col justify-between rounded-2xl border border-slate-800/80 bg-[#0D1321]/80 p-7 lg:p-8 backdrop-blur transition-colors hover:border-slate-700/80 lg:col-span-6"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sky-400">
                  <Users className="h-5 w-5" />
                  <span className="font-mono text-xs uppercase tracking-wider font-bold">
                    {card3.category}
                  </span>
                </div>
                <span className="rounded-md border border-slate-800 bg-[#070B14] px-2.5 py-0.5 font-mono text-[11px] text-emerald-400 font-semibold">
                  {card3.badge}
                </span>
              </div>

              <div>
                <h3 className="text-xl font-bold text-white font-sans">
                  {card3.title}
                </h3>
                <div className="font-mono text-xs text-sky-400 mt-1">
                  {card3.organization} &bull; {card3.institution}
                </div>
              </div>

              <p className="text-sm leading-[1.65] text-slate-300">
                {card3.description}
              </p>

              <div className="space-y-2 pt-1 text-xs text-slate-300 font-sans">
                {card3.highlights.map((hl, idx) => (
                  <div key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{hl}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between pt-4 border-t border-slate-800/80 font-mono text-[11px] text-slate-400">
              <span>{card3.subfooter}</span>
              <span className="text-slate-300 font-semibold">{card3.period}</span>
            </div>
          </motion.div>

          {/* CARD 4: Categorized Technical Skills (Spans 6 cols on lg) */}
          <motion.div
            {...cardHoverMotion}
            className="group relative flex flex-col justify-between rounded-2xl border border-slate-800/80 bg-[#0D1321]/80 p-7 lg:p-8 backdrop-blur transition-colors hover:border-slate-700/80 lg:col-span-6"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sky-400">
                  <Code2 className="h-5 w-5" />
                  <span className="font-mono text-xs uppercase tracking-wider font-bold">
                    {card4.category}
                  </span>
                </div>
                <span className="rounded-md border border-slate-800 bg-[#070B14] px-2.5 py-0.5 font-mono text-[11px] text-slate-400">
                  {card4.badge}
                </span>
              </div>

              <h3 className="text-xl font-bold text-white font-sans">
                {card4.title}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {SKILLS_DATA.map((cat) => (
                  <div
                    key={cat.name}
                    className="rounded-xl border border-slate-800 bg-[#070B14]/70 p-3 space-y-1.5"
                  >
                    <div className="text-xs font-bold text-slate-200">{cat.name}</div>
                    <div className="flex flex-wrap gap-1 font-mono text-[10px]">
                      {cat.skills.slice(0, 4).map((s) => (
                        <span
                          key={s}
                          className="rounded bg-slate-900 px-1.5 py-0.5 text-slate-300 border border-slate-800/80"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between pt-4 border-t border-slate-800/80 font-mono text-[11px] text-slate-400">
              <span>{card4.subfooterLabel}</span>
              <span className="text-sky-400">{card4.subfooterStatus}</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

