"use client";

import React from "react";
import { motion } from "framer-motion";
import { EDUCATION_CERTIFICATIONS } from "@/lib/data";
import { Award, GraduationCap, Languages, CheckCircle, FileCheck } from "lucide-react";

export default function Certifications() {
  const getIcon = (category: string) => {
    switch (category) {
      case "Education":
        return <GraduationCap className="h-4 w-4 text-sky-400" />;
      case "Certification":
        return <Award className="h-4 w-4 text-sky-400" />;
      case "Language":
        return <Languages className="h-4 w-4 text-sky-400" />;
      default:
        return <CheckCircle className="h-4 w-4 text-sky-400" />;
    }
  };

  return (
    <section id="credentials" className="scroll-mt-24 py-20 lg:py-28 border-t border-slate-800/80 relative">
      <div id="certifications" className="scroll-mt-24" />
      <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12">
        {/* Section Header */}
        <div className="mb-14 space-y-2 max-w-[65ch]">
          <div className="flex items-center gap-2 font-mono text-xs text-sky-400">
            <span className="text-slate-600">//</span>
            <span>VERIFIED_CREDENTIALS</span>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl font-sans">
            Certifications &amp; Accreditations
          </h2>
          <p className="text-sm leading-relaxed text-slate-400">
            Accredited machine learning credentials, verified technical coaching roles, and language proficiencies.
          </p>
        </div>

        {/* Credentials Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {EDUCATION_CERTIFICATIONS.map((cert) => (
            <motion.div
              key={cert.id}
              whileHover={{ y: -3 }}
              transition={{ type: "spring", stiffness: 350, damping: 25 }}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-800/80 bg-[#0D1321]/80 backdrop-blur transition-colors hover:border-slate-700/80 shadow-subtle-card"
            >
              {/* Top Banner Slot (16:10 aspect ratio) */}
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-t-2xl border-b border-slate-800 bg-[#070B14]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="relative z-10 w-full h-full object-contain bg-[#070B14] p-2 transition-transform duration-500 group-hover:scale-105"
                  onError={(e) => {
                    (e.target as HTMLElement).style.display = "none";
                  }}
                />
                {/* Fallback Slot */}
                <div className="absolute inset-0 z-0 flex flex-col items-center justify-center p-4 text-center font-mono text-xs text-slate-400 bg-[#070B14]">
                  <Award className="h-6 w-6 text-sky-400 mb-2" />
                  <span className="font-semibold text-slate-300 text-xs">{cert.title}</span>
                  <span className="text-[10px] text-slate-400 mt-1">{cert.image}</span>
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-6 space-y-4">
                <div className="space-y-3">
                  {/* Organization & Badge */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <div className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-800 bg-[#070B14] text-sky-400">
                        {getIcon(cert.category)}
                      </div>
                      <span className="font-mono text-xs text-sky-400 font-medium">
                        {cert.institution}
                      </span>
                    </div>
                    {cert.badge && (
                      <span className="rounded-md border border-sky-500/30 bg-sky-950/40 px-2.5 py-0.5 font-mono text-[10px] text-sky-300 font-semibold shrink-0">
                        {cert.badge}
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  <h3 className="text-base font-bold text-white group-hover:text-sky-300 transition-colors font-sans">
                    {cert.title}
                  </h3>

                  {/* Impact Description */}
                  <p className="text-xs sm:text-sm leading-[1.65] text-slate-300 font-sans">
                    {cert.description}
                  </p>
                </div>

                {/* Status and Period Tag */}
                <div className="flex items-center justify-between border-t border-slate-800/80 pt-4 font-mono text-xs text-slate-400">
                  <span className="text-[10px] uppercase text-slate-400">STATUS</span>
                  <span className="text-slate-200 font-semibold">{cert.period}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
