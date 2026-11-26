"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  PROFILE_DATA,
  QUICK_TERMINAL_COMMANDS,
  TERMINAL_BOOT_LOGS,
} from "@/lib/data";
import {
  executeTerminalCommand,
  VALID_COMMANDS,
  TerminalOutputItem,
} from "@/lib/terminal-engine";
import CopyEmailButton from "@/components/CopyEmailButton";
import {
  Terminal as TerminalIcon,
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  Check,
  CornerDownLeft,
  Search,
} from "lucide-react";

export default function HeroTerminal() {
  const [inputVal, setInputVal] = useState("");
  const [history, setHistory] = useState<TerminalOutputItem[]>([
    {
      id: "init-dossier",
      output: (
        <div className="space-y-1.5 font-mono text-xs text-slate-300">
          <div className="flex items-center gap-2 text-sky-400 font-bold">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>RECRUITER TERMINAL &mdash; AHMED OUALID BAHRI</span>
          </div>
          <p className="text-slate-400 font-sans text-xs">
            Type <span className="font-mono text-sky-300 font-bold">&quot;whoami&quot;</span>,{" "}
            <span className="font-mono text-sky-300 font-bold">&quot;projects&quot;</span>, or{" "}
            <span className="font-mono text-emerald-400 font-bold">&quot;cv&quot;</span>. Click quick chips below or type any keyword to search.
          </p>
        </div>
      ),
    },
  ]);

  // Command history for ArrowUp / ArrowDown
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);

  // Email copy state
  const [copiedEmail, setCopiedEmail] = useState(false);

  const terminalScrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll to bottom of terminal content on update
  useEffect(() => {
    if (terminalScrollRef.current) {
      terminalScrollRef.current.scrollTop = terminalScrollRef.current.scrollHeight;
    }
  }, [history]);

  const handleTerminalContainerClick = (e: React.MouseEvent<HTMLDivElement>) => {
    // If the user has highlighted text to copy, don't interrupt selection
    if (window.getSelection()?.toString()) return;
    // If clicking an interactive element (button, link, input, textarea), don't steal focus
    if ((e.target as HTMLElement).closest("a, button, input, textarea")) return;
    inputRef.current?.focus();
  };

  const executeCommand = (cmdText: string) => {
    const trimmed = cmdText.trim();
    if (!trimmed) return;

    if (trimmed.toLowerCase() === "clear" || trimmed.toLowerCase() === "cls") {
      setHistory([]);
      setInputVal("");
      setHistoryIndex(-1);
      return;
    }

    // Save to command history
    setCommandHistory((prev) => [...prev, trimmed]);
    setHistoryIndex(-1);

    // Resolve output dynamically from terminal engine
    const outputContent = executeTerminalCommand(trimmed);

    setHistory((prev) => [
      ...prev,
      {
        id: `cmd-${Date.now()}-${Math.random()}`,
        command: trimmed,
        output: outputContent,
      },
    ]);

    setInputVal("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    executeCommand(inputVal);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    // ArrowUp: previous command
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (commandHistory.length === 0) return;
      const nextIdx = historyIndex === -1 ? commandHistory.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(nextIdx);
      setInputVal(commandHistory[nextIdx]);
    }
    // ArrowDown: next command
    else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex === -1) return;
      if (historyIndex < commandHistory.length - 1) {
        const nextIdx = historyIndex + 1;
        setHistoryIndex(nextIdx);
        setInputVal(commandHistory[nextIdx]);
      } else {
        setHistoryIndex(-1);
        setInputVal("");
      }
    }
    // Tab: Autocomplete
    else if (e.key === "Tab") {
      e.preventDefault();
      const current = inputVal.trim().toLowerCase();
      if (!current) return;
      const match = VALID_COMMANDS.find((cmd) => cmd.startsWith(current));
      if (match) {
        setInputVal(match);
      }
    }
  };

  return (
    <section id="hero" className="relative py-16 lg:py-24 overflow-hidden">
      {/* Subtle ambient light - restrained, non-distracting */}
      <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[480px] w-full -translate-x-1/2 max-w-[1200px] rounded-full bg-sky-500/[0.04] blur-[120px]" />

      <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Column: Recruiter-Focused Narrative & Verified Metrics */}
          <div className="space-y-6 lg:col-span-6">
            {/* Status indicator */}
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-800 bg-[#0D1321] px-3.5 py-1 text-xs font-mono text-slate-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
              </span>
              <span>{PROFILE_DATA.availability}</span>
            </div>

            {/* Headline and Identity */}
            <div className="space-y-2">
              <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl font-sans">
                {PROFILE_DATA.name}
              </h1>
              <div className="font-mono text-base font-semibold text-sky-400 sm:text-lg">
                {PROFILE_DATA.headline}
              </div>
            </div>

            {/* Plain-English Engineering Narrative */}
            <p className="max-w-[65ch] text-base leading-[1.65] text-slate-300">
              {PROFILE_DATA.bio}
            </p>

            {/* Three Verified Engineering Metrics */}
            <div className="grid grid-cols-3 gap-3 border-y border-slate-800/80 py-4 font-mono text-xs tabular-nums">
              <div className="space-y-0.5">
                <div className="text-[10px] uppercase text-slate-400 tracking-wider">Calibration</div>
                <div className="text-sm font-bold text-sky-400">T = 1.5909</div>
                <div className="text-[10px] text-slate-400">HAM10000 Cutoff</div>
              </div>
              <div className="space-y-0.5 border-x border-slate-800/80 px-3">
                <div className="text-[10px] uppercase text-slate-400 tracking-wider">Offline Index</div>
                <div className="text-sm font-bold text-sky-400">&lt; 15ms</div>
                <div className="text-[10px] text-slate-400">16,700+ Medications</div>
              </div>
              <div className="space-y-0.5 pl-1">
                <div className="text-[10px] uppercase text-slate-400 tracking-wider">Leadership</div>
                <div className="text-sm font-bold text-emerald-400">60+ Coached</div>
                <div className="text-[10px] text-slate-400">Cirtec Club (ENPC)</div>
              </div>
            </div>

            {/* Primary & Secondary Action Controls */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Link
                href="#projects"
                className="group flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-slate-950 transition-all hover:bg-sky-400 shadow-sm"
              >
                <span>Inspect Case Studies</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <a
                href={PROFILE_DATA.cvUrl}
                download="Ahmed_Oualid_Bahri_CV.pdf"
                className="flex items-center gap-2 rounded-xl border border-slate-700 bg-[#0D1321] px-5 py-2.5 font-mono text-xs font-medium uppercase tracking-wider text-slate-200 transition-colors hover:border-slate-500 hover:text-white"
              >
                <Download className="h-4 w-4" />
                <span>Download CV</span>
              </a>

              {/* Direct Fast-Action Links */}
              <div className="flex items-center gap-2 pl-1">
                <a
                  href={PROFILE_DATA.contacts.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-slate-800 bg-[#0D1321] p-2.5 text-slate-400 hover:text-white transition-colors"
                  aria-label="GitHub Profile"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE_DATA.contacts.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-slate-800 bg-[#0D1321] p-2.5 text-slate-400 hover:text-white transition-colors"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <CopyEmailButton
                  label="Email"
                  className="flex items-center gap-1.5 rounded-lg border border-slate-800 bg-[#0D1321] px-3 py-2 text-xs font-mono text-slate-300 hover:text-white transition-colors"
                />
              </div>
            </div>
          </div>

          {/* Right Column: 4K-Grade Functional Terminal Window */}
          <div className="lg:col-span-6">
            <div
              onClick={handleTerminalContainerClick}
              className="relative flex h-[460px] flex-col overflow-hidden rounded-2xl border border-slate-800/90 bg-[#090E1A] shadow-2xl transition-colors hover:border-slate-700/80 cursor-text"
            >
              {/* Terminal Window Header Bar */}
              <div className="flex items-center justify-between border-b border-slate-800/80 bg-[#0D1321]/90 px-4 py-2.5 select-none">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-slate-700 inline-block"></span>
                  <span className="h-3 w-3 rounded-full bg-slate-700 inline-block"></span>
                  <span className="h-3 w-3 rounded-full bg-slate-700 inline-block"></span>
                </div>
                <div className="flex items-center gap-2 font-mono text-xs text-slate-300">
                  <TerminalIcon className="h-3.5 w-3.5 text-sky-400" />
                  <span>ahmed@enpc-workstation:~</span>
                </div>
                <div className="font-mono text-[10px] text-slate-400 bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
                  CLI READY
                </div>
              </div>

              {/* Quick-Action Chips for Non-Technical Recruiter Discovery */}
              <div className="flex items-center gap-1.5 border-b border-slate-800/60 bg-[#070B14]/60 px-4 py-2 overflow-x-auto scrollbar-none select-none">
                <span className="font-mono text-[10px] text-slate-400 uppercase tracking-wider shrink-0 mr-1">
                  Quick:
                </span>
                {QUICK_TERMINAL_COMMANDS.map((chip) => (
                  <button
                    key={chip.cmd}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      executeCommand(chip.cmd);
                    }}
                    className="shrink-0 rounded-md border border-slate-800/90 bg-[#0D1321] px-2.5 py-1 font-mono text-[11px] text-slate-300 hover:border-sky-500/50 hover:text-sky-300 transition-colors"
                  >
                    {chip.label}
                  </button>
                ))}
              </div>

              {/* Terminal Console Content (Scrollable Container) */}
              <div
                ref={terminalScrollRef}
                className="flex-1 overflow-y-auto p-4 space-y-3 font-mono text-xs leading-relaxed"
              >
                {history.map((entry) => (
                  <div key={entry.id} className="space-y-1.5">
                    {entry.command && (
                      <div className="flex items-center gap-2 text-slate-400">
                        <span className="text-sky-400 font-bold">$</span>
                        <span className="text-white font-medium">{entry.command}</span>
                      </div>
                    )}
                    <div>{entry.output}</div>
                  </div>
                ))}
              </div>

              {/* Active Command Input Line */}
              <form
                onSubmit={handleSubmit}
                className="flex items-center gap-2 border-t border-slate-800/80 bg-[#0D1321]/90 px-4 py-2.5 font-mono text-xs"
              >
                <span className="text-sky-400 font-bold">$</span>
                <input
                  ref={inputRef}
                  type="text"
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Type a command (whoami, projects, cv, skills, help)..."
                  className="flex-1 bg-transparent text-slate-100 placeholder-slate-500 focus:outline-none"
                  autoComplete="off"
                  spellCheck="false"
                />
                <button
                  type="submit"
                  disabled={!inputVal.trim()}
                  aria-label="Send command"
                  className="text-slate-400 hover:text-sky-400 disabled:opacity-30 transition-colors"
                >
                  <CornerDownLeft className="h-4 w-4" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
