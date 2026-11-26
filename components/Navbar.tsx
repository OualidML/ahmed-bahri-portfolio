"use client";

import React, { useState } from "react";
import Link from "next/link";
import { PROFILE_DATA, NAV_ITEMS } from "@/lib/data";
import { Terminal, Github, Linkedin, Download, Menu, X, ArrowUpRight } from "lucide-react";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-800/80 bg-[#070B14]/85 backdrop-blur-md transition-colors">
      <div className="mx-auto flex max-w-[1360px] items-center justify-between px-6 sm:px-10 lg:px-12 py-3.5">
        {/* Identity & Status */}
        <Link
          href="#hero"
          className="group flex items-center gap-3 font-mono text-sm tracking-wide text-slate-200 transition-colors hover:text-white"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-800 bg-[#0D1321] text-sky-400 group-hover:border-sky-500/40 transition-colors">
            <Terminal className="h-4 w-4" />
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-slate-100 text-xs tracking-wider">
              {PROFILE_DATA.name.toUpperCase()}
            </span>
            <span className="flex items-center gap-1.5 text-[10px] text-slate-400">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
              </span>
              <span>Engineering Dossier</span>
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden items-center gap-7 md:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="font-mono text-xs uppercase tracking-wider text-slate-400 transition-colors hover:text-sky-300"
            >
              <span className="text-slate-600 mr-1.5">#</span>
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Action Shortcuts */}
        <div className="hidden items-center gap-3 md:flex">
          <a
            href={PROFILE_DATA.contacts.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="flex items-center justify-center h-8 w-8 rounded-lg border border-slate-800 bg-[#0D1321] text-slate-400 transition-colors hover:border-slate-700 hover:text-white"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={PROFILE_DATA.contacts.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            className="flex items-center justify-center h-8 w-8 rounded-lg border border-slate-800 bg-[#0D1321] text-slate-400 transition-colors hover:border-slate-700 hover:text-white"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={PROFILE_DATA.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 rounded-lg border border-sky-500/30 bg-sky-950/30 px-3 py-1.5 font-mono text-xs font-semibold text-sky-300 transition-colors hover:bg-sky-500/20 hover:border-sky-400"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Resume.pdf</span>
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="rounded-lg border border-slate-800 p-2 text-slate-400 hover:text-white md:hidden"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile dropdown */}
      {mobileMenuOpen && (
        <div className="border-b border-slate-800 bg-[#070B14]/98 px-6 py-5 md:hidden">
          <nav className="flex flex-col gap-3.5">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="font-mono text-sm text-slate-300 hover:text-sky-400 transition-colors"
              >
                <span className="text-slate-600 mr-2">#</span>
                {item.label}
              </Link>
            ))}
            <div className="mt-2 flex items-center justify-between pt-4 border-t border-slate-800">
              <div className="flex items-center gap-3">
                <a
                  href={PROFILE_DATA.contacts.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-white"
                  aria-label="GitHub"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE_DATA.contacts.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-white"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              </div>
              <a
                href={PROFILE_DATA.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 rounded-lg border border-sky-500/30 bg-sky-950/40 px-3 py-1 font-mono text-xs font-semibold text-sky-300"
              >
                <Download className="h-3 w-3" />
                <span>Download CV</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
