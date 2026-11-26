"use client";

import React from "react";
import { PROFILE_DATA } from "@/lib/data";
import CopyEmailButton from "@/components/CopyEmailButton";
import { Terminal, Github, Linkedin, ArrowUp, FileText } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="contact" className="scroll-mt-24 border-t border-slate-800/80 bg-[#070B14] py-14">
      <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 pb-12 border-b border-slate-800/80">
          {/* Identity & Availability */}
          <div className="space-y-4 md:col-span-7">
            <div className="flex items-center gap-2.5 font-mono text-sm font-bold text-white">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-800 bg-[#0D1321] text-sky-400">
                <Terminal className="h-4 w-4" />
              </div>
              <span>{PROFILE_DATA.name.toUpperCase()}</span>
              <span className="text-slate-400 font-mono text-xs">// DOSSIER</span>
            </div>
            <p className="max-w-[65ch] text-xs text-slate-300 leading-[1.65] font-sans">
              Engineering student at the National Polytechnic School of Constantine (ENPC), Machine Learning Engineer, and Python Coach at Cirtec Engineering Club. Specialized in calibrated neural architectures and resilient offline software.
            </p>
            <div className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-[#0D1321] px-3 py-1 font-mono text-[11px] text-slate-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400"></span>
              <span>{PROFILE_DATA.availability}</span>
            </div>
          </div>

          {/* Direct Comms */}
          <div className="space-y-3 md:col-span-5 md:text-right">
            <div className="font-mono text-xs uppercase tracking-wider text-sky-400 font-semibold">
              // DIRECT_COMMUNICATIONS
            </div>
            <div className="flex flex-col gap-2.5 md:items-end">
              <div className="inline-flex items-center gap-2">
                <a
                  href={`mailto:${PROFILE_DATA.contacts.email}`}
                  className="font-mono text-sm text-slate-200 hover:text-sky-300 transition-colors"
                >
                  {PROFILE_DATA.contacts.email}
                </a>
                <CopyEmailButton />
              </div>

              <div className="flex items-center gap-3 pt-1 md:justify-end">
                <a
                  href={PROFILE_DATA.contacts.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-slate-800 bg-[#0D1321] p-2 text-slate-400 hover:border-slate-700 hover:text-white transition-colors"
                  aria-label="GitHub Profile"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE_DATA.contacts.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-slate-800 bg-[#0D1321] p-2 text-slate-400 hover:border-slate-700 hover:text-white transition-colors"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE_DATA.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 rounded-lg border border-sky-500/30 bg-sky-950/30 px-3 py-1.5 font-mono text-xs text-sky-300 hover:bg-sky-500/20 hover:border-sky-400 transition-colors"
                >
                  <FileText className="h-3.5 w-3.5" />
                  <span>Resume.pdf</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col items-center justify-between gap-4 pt-8 text-center sm:flex-row sm:text-left">
          <p className="font-mono text-[11px] text-slate-400">
            &copy; {new Date().getFullYear()} {PROFILE_DATA.name} &bull; Next.js App Router, Tailwind CSS &amp; Framer Motion.
          </p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 font-mono text-xs text-slate-400 hover:text-sky-300 transition-colors"
          >
            <span>RETURN_TO_TOP</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
