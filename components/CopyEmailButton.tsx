"use client";

import React, { useState } from "react";
import { Check, Copy } from "lucide-react";
import { PROFILE_DATA } from "@/lib/data";

interface CopyEmailButtonProps {
  className?: string;
  email?: string;
  label?: string;
}

export default function CopyEmailButton({
  className = "inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-[#0D1321] px-2.5 py-1 text-xs font-mono text-slate-300 hover:text-white hover:border-slate-700 transition-colors",
  email = PROFILE_DATA.contacts.email,
  label = "Copy",
}: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={className}
      aria-label="Copy Email Address to clipboard"
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
          <span className="text-emerald-400 font-semibold">Copied</span>
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5 text-slate-400 shrink-0" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}
