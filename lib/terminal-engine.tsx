import React from "react";
import {
  PROFILE_DATA,
  EXPERIENCES_DATA,
  EDUCATION_DATA,
  SKILLS_DATA,
  TIER1_PROJECTS,
  TIER2_PROJECTS,
  EDUCATION_CERTIFICATIONS,
} from "./data";
import CopyEmailButton from "@/components/CopyEmailButton";
import {
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  FileText,
  CheckCircle2,
  Cpu,
  Layers,
  ArrowRight,
  BookOpen,
} from "lucide-react";

export interface TerminalOutputItem {
  id: string;
  command?: string;
  output: React.ReactNode;
}

export const VALID_COMMANDS = [
  "help",
  "whoami",
  "about",
  "cv",
  "resume",
  "github",
  "linkedin",
  "contact",
  "projects",
  "experience",
  "skills",
  "education",
  "certifications",
  "summary",
  "clear",
];

// 1. HELP / COMMANDS
function renderHelp(): React.ReactNode {
  return (
    <div className="space-y-3 font-mono text-xs text-slate-300">
      <div className="text-sky-400 font-semibold uppercase tracking-wider">
        // RECRUITER CLI &mdash; AVAILABLE COMMANDS
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
        <div className="rounded border border-slate-800/80 bg-slate-900/60 p-2">
          <span className="text-sky-400 font-bold">whoami</span> /{" "}
          <span className="text-sky-400 font-bold">about</span>
          <p className="text-[11px] text-slate-400">Candidate background, role, and focus</p>
        </div>
        <div className="rounded border border-slate-800/80 bg-slate-900/60 p-2">
          <span className="text-teal-400 font-bold">cv</span> /{" "}
          <span className="text-teal-400 font-bold">resume</span>
          <p className="text-[11px] text-slate-400">Download verified CV (PDF)</p>
        </div>
        <div className="rounded border border-slate-800/80 bg-slate-900/60 p-2">
          <span className="text-sky-400 font-bold">projects</span> /{" "}
          <span className="text-sky-400 font-bold">project &lt;name&gt;</span>
          <p className="text-[11px] text-slate-400">Browse Tier 1 case studies &amp; repos</p>
        </div>
        <div className="rounded border border-slate-800/80 bg-slate-900/60 p-2">
          <span className="text-sky-400 font-bold">experience</span> /{" "}
          <span className="text-sky-400 font-bold">coach</span>
          <p className="text-[11px] text-slate-400">Leadership at Cirtec &amp; research history</p>
        </div>
        <div className="rounded border border-slate-800/80 bg-slate-900/60 p-2">
          <span className="text-sky-400 font-bold">skills</span> /{" "}
          <span className="text-sky-400 font-bold">stack</span>
          <p className="text-[11px] text-slate-400">AI, Full-Stack, and Offline systems</p>
        </div>
        <div className="rounded border border-slate-800/80 bg-slate-900/60 p-2">
          <span className="text-sky-400 font-bold">contact</span> /{" "}
          <span className="text-sky-400 font-bold">socials</span>
          <p className="text-[11px] text-slate-400">Direct email, GitHub, and LinkedIn</p>
        </div>
        <div className="rounded border border-slate-800/80 bg-slate-900/60 p-2">
          <span className="text-sky-400 font-bold">summary</span> /{" "}
          <span className="text-sky-400 font-bold">all</span>
          <p className="text-[11px] text-slate-400">Executive recruiter brief</p>
        </div>
        <div className="rounded border border-slate-800/80 bg-slate-900/60 p-2">
          <span className="text-sky-400 font-bold">clear</span>
          <p className="text-[11px] text-slate-400">Reset terminal session buffer</p>
        </div>
      </div>
      <div className="text-[11px] text-slate-400 pt-1">
        💡 You can also type natural language queries like <span className="text-sky-300">&quot;show me his github and cv&quot;</span> or search keywords like <span className="text-sky-300">pytorch</span>, <span className="text-sky-300">dexie</span>, <span className="text-sky-300">skin</span>.
      </div>
    </div>
  );
}

// 2. ABOUT / WHOAMI
function renderAbout(): React.ReactNode {
  return (
    <div className="space-y-3 rounded-lg border border-slate-800 bg-slate-900/60 p-4 font-mono text-xs text-slate-200">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-2">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-400"></span>
          <span className="font-bold text-white tracking-wider">{PROFILE_DATA.name.toUpperCase()}</span>
        </div>
        <span className="text-sky-400 text-[11px]">{PROFILE_DATA.headline}</span>
      </div>

      <p className="text-slate-300 leading-relaxed font-sans text-xs">
        {PROFILE_DATA.bio}
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] pt-1">
        <div>
          <span className="text-slate-400">Location:</span>{" "}
          <span className="text-slate-200 font-semibold">{PROFILE_DATA.location}</span>
        </div>
        <div>
          <span className="text-slate-400">Availability:</span>{" "}
          <span className="text-emerald-400 font-semibold">{PROFILE_DATA.availability}</span>
        </div>
        <div>
          <span className="text-slate-400">Institution:</span>{" "}
          <span className="text-slate-200 font-semibold">{EDUCATION_DATA[0]?.institution}</span>
        </div>
        <div>
          <span className="text-slate-400">Leadership:</span>{" "}
          <span className="text-sky-400 font-semibold">{PROFILE_DATA.cirtecRole.title}</span>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-slate-800/80 text-[11px]">
        <a
          href={PROFILE_DATA.cvUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sky-400 hover:underline flex items-center gap-1 font-semibold"
        >
          <span>Open CV</span>
          <ExternalLink className="h-3 w-3" />
        </a>
        <a
          href={PROFILE_DATA.contacts.github}
          target="_blank"
          rel="noopener noreferrer"
          className="text-slate-300 hover:text-white flex items-center gap-1"
        >
          <Github className="h-3 w-3" />
          <span>GitHub</span>
        </a>
        <a
          href={PROFILE_DATA.contacts.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="text-slate-300 hover:text-white flex items-center gap-1"
        >
          <Linkedin className="h-3 w-3" />
          <span>LinkedIn</span>
        </a>
      </div>
    </div>
  );
}

// 3. CV / RESUME
function renderCv(): React.ReactNode {
  return (
    <div className="rounded-lg border border-sky-500/40 bg-sky-950/20 p-4 font-mono text-xs space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-sky-400 font-bold">
          <FileText className="h-4 w-4" />
          <span>VERIFIED RESUME // READY FOR DOWNLOAD</span>
        </div>
        <span className="text-[10px] text-slate-400 uppercase">PDF FORMAT</span>
      </div>
      <p className="text-slate-300 font-sans text-xs leading-relaxed">
        The verified curriculum vitae of {PROFILE_DATA.name} detailing technical competencies, multimodal AI
        research, software engineering track record, and polytechnic education.
      </p>
      <div className="flex flex-wrap items-center gap-3 pt-1">
        <a
          href={PROFILE_DATA.cvUrl}
          download="Ahmed_Oualid_Bahri_CV.pdf"
          className="inline-flex items-center gap-2 rounded bg-sky-500 px-3.5 py-1.5 font-bold text-slate-950 hover:bg-sky-400 transition-colors shadow-sm"
        >
          <Download className="h-3.5 w-3.5" />
          <span>Download Ahmed_Oualid_Bahri_CV.pdf</span>
        </a>
        <a
          href={PROFILE_DATA.cvUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded border border-slate-700 bg-slate-900/80 px-3 py-1.5 text-slate-200 hover:border-slate-500 transition-colors"
        >
          <ExternalLink className="h-3 w-3" />
          <span>Open in New Tab</span>
        </a>
      </div>
    </div>
  );
}

// 4. CONTACT / DIRECT COMMS
function renderContact(): React.ReactNode {
  return (
    <div className="space-y-3 rounded-lg border border-slate-800 bg-slate-900/60 p-4 font-mono text-xs">
      <div className="text-sky-400 font-bold uppercase tracking-wider">
        // DIRECT COMMUNICATION CHANNELS
      </div>
      <div className="space-y-2 text-slate-300">
        <div className="flex items-center justify-between border-b border-slate-800/60 pb-2">
          <span className="text-slate-400">Email:</span>
          <div className="flex items-center gap-2">
            <a
              href={`mailto:${PROFILE_DATA.contacts.email}`}
              className="text-sky-400 hover:underline font-bold"
            >
              {PROFILE_DATA.contacts.email}
            </a>
            <CopyEmailButton />
          </div>
        </div>
        <div className="flex items-center justify-between border-b border-slate-800/60 pb-2">
          <span className="text-slate-400">GitHub:</span>
          <a
            href={PROFILE_DATA.contacts.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sky-400 hover:underline flex items-center gap-1"
          >
            <span>github.com/OualidML</span>
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
        <div className="flex items-center justify-between border-b border-slate-800/60 pb-2">
          <span className="text-slate-400">LinkedIn:</span>
          <a
            href={PROFILE_DATA.contacts.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sky-400 hover:underline flex items-center gap-1"
          >
            <span>linkedin.com/in/ahmed-oualid-bahri-15701a3b7</span>
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-slate-400">Location:</span>
          <span className="text-slate-200 font-semibold">{PROFILE_DATA.location}</span>
        </div>
      </div>
    </div>
  );
}

// 5. GITHUB
function renderGithub(): React.ReactNode {
  return (
    <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-4 font-mono text-xs space-y-2 text-slate-200">
      <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
        <div className="flex items-center gap-2 text-sky-400 font-bold">
          <Github className="h-4 w-4" />
          <span>GITHUB // OPEN-SOURCE REPOSITORIES</span>
        </div>
        <a
          href={PROFILE_DATA.contacts.github}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sky-400 hover:underline flex items-center gap-1 text-[11px]"
        >
          <span>github.com/OualidML</span>
          <ExternalLink className="h-3 w-3" />
        </a>
      </div>
      <p className="text-slate-300 font-sans text-xs">
        Primary code repository hosting machine learning research codebases, offline PWAs, and production tools.
      </p>
      <div className="space-y-1.5 pt-1">
        {TIER1_PROJECTS.concat(TIER2_PROJECTS as any).slice(0, 3).map((p) => (
          <div key={p.id} className="flex items-center justify-between text-[11px] rounded border border-slate-800/60 bg-slate-950/40 p-2">
            <span className="text-white font-medium">{p.title}</span>
            <a
              href={p.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sky-400 hover:underline flex items-center gap-1 text-[10px]"
            >
              <span>Code</span>
              <ExternalLink className="h-2.5 w-2.5" />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

// 6. LINKEDIN
function renderLinkedin(): React.ReactNode {
  return (
    <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-4 font-mono text-xs space-y-2 text-slate-200">
      <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
        <div className="flex items-center gap-2 text-sky-400 font-bold">
          <Linkedin className="h-4 w-4" />
          <span>LINKEDIN // PROFESSIONAL NETWORK</span>
        </div>
        <a
          href={PROFILE_DATA.contacts.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sky-400 hover:underline flex items-center gap-1 text-[11px]"
        >
          <span>Connect</span>
          <ExternalLink className="h-3 w-3" />
        </a>
      </div>
      <p className="text-slate-300 font-sans text-xs">
        Professional profile for Ahmed Oualid Bahri — AI Engineer, Data Scientist, and Python Coach at Cirtec Engineering Club.
      </p>
      <div className="pt-1">
        <a
          href={PROFILE_DATA.contacts.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded bg-sky-500/20 text-sky-300 px-3 py-1 border border-sky-500/40 hover:bg-sky-500/30 transition-colors"
        >
          <span>{PROFILE_DATA.contacts.linkedin}</span>
          <ExternalLink className="h-3 w-3" />
        </a>
      </div>
    </div>
  );
}

// 7. PROJECTS (All or Specific)
function renderProjects(query: string = ""): React.ReactNode {
  const lower = query.toLowerCase();
  const projectArgMatch = lower.match(/^(?:project|inspect|show)\s+(.+)$/);
  const targetProjectQuery = projectArgMatch ? projectArgMatch[1].trim() : lower;

  const specificT1 = TIER1_PROJECTS.find(
    (p) =>
      p.id.toLowerCase().includes(targetProjectQuery) ||
      p.title.toLowerCase().includes(targetProjectQuery) ||
      (targetProjectQuery === "skin" && p.id.includes("skin")) ||
      (targetProjectQuery === "ordo" && p.id.includes("ordo")) ||
      (targetProjectQuery === "supermanager" && p.id.includes("supermanager"))
  );

  const specificT2 = TIER2_PROJECTS.find(
    (p) =>
      p.id.toLowerCase().includes(targetProjectQuery) ||
      p.title.toLowerCase().includes(targetProjectQuery) ||
      (targetProjectQuery === "parfum" && p.id.includes("parfum")) ||
      (targetProjectQuery === "car" && p.id.includes("car")) ||
      (targetProjectQuery === "adult" && p.id.includes("adult"))
  );

  if (specificT1 && targetProjectQuery !== "projects" && targetProjectQuery !== "project") {
    return (
      <div className="space-y-3 rounded-lg border border-sky-500/30 bg-slate-900/80 p-4 font-mono text-xs text-slate-200">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
          <span className="rounded bg-sky-950/60 px-2 py-0.5 text-sky-300 font-bold text-[10px] border border-sky-500/30">
            {specificT1.category}
          </span>
          <div className="flex items-center gap-2">
            {specificT1.liveUrl && (
              <a
                href={specificT1.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sky-400 hover:underline flex items-center gap-1 font-bold"
              >
                <span>Live System</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            )}
            {specificT1.repoUrl && (
              <a
                href={specificT1.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-300 hover:text-white flex items-center gap-1"
              >
                <Github className="h-3 w-3" />
                <span>Repo</span>
              </a>
            )}
          </div>
        </div>

        <h4 className="font-bold text-white text-sm">{specificT1.title}</h4>
        <p className="text-slate-300 font-sans text-xs leading-relaxed">{specificT1.tagline}</p>

        <div className="grid grid-cols-2 gap-2 text-[11px] pt-1">
          {specificT1.highlights.map((h, i) => (
            <div key={i} className="rounded border border-slate-800 bg-slate-950/60 p-1.5">
              <span className="text-slate-400 block text-[10px]">{h.label}</span>
              <span className="text-sky-400 font-bold">{h.value}</span>
            </div>
          ))}
        </div>

        <div className="space-y-2 pt-2 border-t border-slate-800/80 text-[11px]">
          <div>
            <span className="text-amber-400 font-bold">Problem:</span>{" "}
            <span className="text-slate-300 font-sans">{specificT1.challenge}</span>
          </div>
          <div>
            <span className="text-sky-400 font-bold">Solution:</span>{" "}
            <span className="text-slate-300 font-sans">{specificT1.solution}</span>
          </div>
          <div>
            <span className="text-emerald-400 font-bold">Result:</span>{" "}
            <span className="text-slate-300 font-sans">{specificT1.result}</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-1 pt-1">
          {specificT1.tags.map((t) => (
            <span key={t} className="rounded bg-slate-950 px-1.5 py-0.5 text-[10px] text-slate-400 border border-slate-800">
              {t}
            </span>
          ))}
        </div>
      </div>
    );
  }

  if (specificT2 && targetProjectQuery !== "projects" && targetProjectQuery !== "project") {
    return (
      <div className="space-y-2 rounded-lg border border-slate-800 bg-slate-900/80 p-4 font-mono text-xs text-slate-200">
        <div className="flex items-center justify-between">
          <span className="text-sky-400 font-bold text-[10px] uppercase">{specificT2.category}</span>
          <div className="flex items-center gap-2">
            {specificT2.liveUrl && (
              <a
                href={specificT2.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sky-400 hover:underline flex items-center gap-1 font-bold"
              >
                <span>Live</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            )}
            <a
              href={specificT2.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-300 hover:text-white flex items-center gap-1"
            >
              <Github className="h-3 w-3" />
              <span>Source</span>
            </a>
          </div>
        </div>
        <h4 className="font-bold text-white text-sm">{specificT2.title}</h4>
        <p className="text-slate-300 font-sans text-xs leading-relaxed">{specificT2.description}</p>
        {specificT2.stats && (
          <div className="text-[11px] text-teal-300 font-bold">{specificT2.stats}</div>
        )}
        <div className="flex flex-wrap gap-1 pt-1">
          {specificT2.tags.map((t) => (
            <span key={t} className="rounded bg-slate-950 px-1.5 py-0.5 text-[10px] text-slate-400 border border-slate-800">
              {t}
            </span>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4 font-mono text-xs">
      <div className="flex items-center justify-between border-b border-slate-800 pb-2">
        <span className="text-sky-400 font-bold uppercase tracking-wider">// FLAGSHIP CASE STUDIES (TIER 1)</span>
        <span className="text-[10px] text-slate-500">Type &apos;project &lt;name&gt;&apos; for deep-dive</span>
      </div>

      <div className="space-y-2">
        {TIER1_PROJECTS.map((p, idx) => (
          <div
            key={p.id}
            className="rounded border border-slate-800/80 bg-slate-900/60 p-3 space-y-1 hover:border-sky-500/40 transition-colors"
          >
            <div className="flex flex-wrap items-center justify-between gap-1">
              <span className="font-bold text-white">
                [{idx + 1}] {p.title}
              </span>
              <div className="flex items-center gap-2 text-[11px]">
                {p.liveUrl && (
                  <a
                    href={p.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sky-400 hover:underline flex items-center gap-0.5"
                  >
                    <span>Live</span>
                    <ExternalLink className="h-2.5 w-2.5" />
                  </a>
                )}
                {p.repoUrl && (
                  <a
                    href={p.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-400 hover:text-white flex items-center gap-0.5"
                  >
                    <Github className="h-2.5 w-2.5" />
                    <span>Code</span>
                  </a>
                )}
              </div>
            </div>
            <p className="text-slate-400 font-sans text-xs">{p.tagline}</p>
            <div className="flex flex-wrap gap-2 text-[10px] text-slate-400 pt-0.5">
              {p.highlights.slice(0, 2).map((h, i) => (
                <span key={i} className="text-sky-300 font-semibold">
                  {h.label}: {h.value}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="border-b border-slate-800 pb-1 pt-2">
        <span className="text-slate-400 font-bold uppercase tracking-wider text-[11px]">
          // OPEN-SOURCE CODEBASES &amp; DATA BENCHMARKS (TIER 2)
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {TIER2_PROJECTS.map((p) => (
          <div key={p.id} className="rounded border border-slate-800/60 bg-slate-900/40 p-2.5 space-y-1">
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-200 text-xs">{p.title}</span>
              <a
                href={p.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-sky-400"
              >
                <Github className="h-3 w-3" />
              </a>
            </div>
            <p className="text-[11px] text-slate-400 font-sans line-clamp-2">{p.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// 8. EXPERIENCE / LEADERSHIP
function renderExperience(): React.ReactNode {
  return (
    <div className="space-y-3 font-mono text-xs">
      <div className="text-sky-400 font-bold uppercase tracking-wider border-b border-slate-800 pb-2">
        // PROFESSIONAL &amp; TECHNICAL LEADERSHIP RECORD
      </div>
      <div className="space-y-3">
        {EXPERIENCES_DATA.map((exp) => (
          <div
            key={exp.id}
            className="rounded-lg border border-slate-800 bg-slate-900/60 p-3 space-y-2 text-slate-300"
          >
            <div className="flex flex-wrap items-center justify-between gap-1">
              <div>
                <h4 className="font-bold text-white text-xs">{exp.role}</h4>
                <span className="text-sky-400 text-[11px]">{exp.organization}</span>
              </div>
              <div className="text-right text-[11px]">
                <span className="text-slate-400">{exp.period}</span>
                <span className="block text-emerald-400 font-semibold">{exp.metrics}</span>
              </div>
            </div>
            <p className="text-xs text-slate-300 font-sans leading-relaxed">{exp.summary}</p>
            <ul className="space-y-1 text-[11px] text-slate-400 font-sans">
              {exp.highlights.map((h, i) => (
                <li key={i} className="flex items-start gap-1.5">
                  <span className="text-sky-400">&bull;</span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-1 pt-1 font-mono text-[10px]">
              {exp.technologies.map((t) => (
                <span key={t} className="rounded bg-slate-950 px-1.5 py-0.5 text-slate-400 border border-slate-800">
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// 9. SKILLS / STACK
function renderSkills(): React.ReactNode {
  return (
    <div className="space-y-3 font-mono text-xs">
      <div className="text-sky-400 font-bold uppercase tracking-wider border-b border-slate-800 pb-2">
        // TECHNICAL PROFICIENCIES &amp; STACK
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {SKILLS_DATA.map((cat) => (
          <div key={cat.name} className="rounded border border-slate-800 bg-slate-900/60 p-3 space-y-2">
            <div className="font-bold text-white text-xs flex items-center justify-between">
              <span>{cat.name}</span>
              <span className="text-[10px] text-sky-400 font-mono">[{cat.skills.length}]</span>
            </div>
            <p className="text-[11px] text-slate-400 font-sans">{cat.description}</p>
            <div className="flex flex-wrap gap-1 pt-1 font-mono text-[10px]">
              {cat.skills.map((s) => (
                <span
                  key={s}
                  className="rounded bg-slate-950 px-2 py-0.5 text-slate-300 border border-slate-800"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// 10. EDUCATION
function renderEducation(): React.ReactNode {
  return (
    <div className="space-y-3 font-mono text-xs">
      <div className="text-sky-400 font-bold uppercase tracking-wider border-b border-slate-800 pb-1">
        // ACADEMIC INSTITUTION
      </div>
      {EDUCATION_DATA.map((edu) => (
        <div key={edu.id} className="rounded border border-slate-800 bg-slate-900/60 p-3 space-y-1">
          <div className="flex justify-between items-center text-xs">
            <span className="font-bold text-white">{edu.institution}</span>
            <span className="text-slate-400">{edu.period}</span>
          </div>
          <div className="text-sky-400 text-xs font-semibold">{edu.degree}</div>
          <p className="text-xs text-slate-300 font-sans leading-relaxed pt-1">{edu.description}</p>
        </div>
      ))}
    </div>
  );
}

// 11. CERTIFICATIONS
function renderCertifications(): React.ReactNode {
  return (
    <div className="space-y-3 font-mono text-xs">
      <div className="text-slate-400 font-bold uppercase tracking-wider border-b border-slate-800 pb-1 text-[11px]">
        // VERIFIED CERTIFICATIONS &amp; ACCREDITATIONS
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        {EDUCATION_CERTIFICATIONS.map((cert) => (
          <div key={cert.id} className="rounded border border-slate-800 bg-slate-900/40 p-2.5 space-y-1">
            <div className="text-sky-400 font-bold text-[10px] uppercase">{cert.badge}</div>
            <div className="font-bold text-white text-xs leading-snug">{cert.title}</div>
            <div className="text-[10px] text-slate-400">{cert.institution}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// 12. SUMMARY / ALL
function renderSummary(): React.ReactNode {
  return (
    <div className="space-y-4 rounded-lg border border-slate-800 bg-slate-900/80 p-4 font-mono text-xs text-slate-200">
      <div className="flex items-center justify-between border-b border-slate-800 pb-2">
        <span className="text-sky-400 font-bold uppercase tracking-wider">
          // EXECUTIVE CANDIDATE SUMMARY
        </span>
        <span className="text-emerald-400 text-[11px] font-bold">VERIFIED RECRUITER DOSSIER</span>
      </div>

      <div>
        <h3 className="text-base font-bold text-white">{PROFILE_DATA.name}</h3>
        <p className="text-sky-400 text-xs">{PROFILE_DATA.headline}</p>
      </div>

      <p className="text-xs text-slate-300 font-sans leading-relaxed">
        {PROFILE_DATA.executiveSummary}
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 font-mono text-xs">
        <div className="rounded border border-slate-800 bg-slate-950/60 p-2">
          <span className="text-slate-400 text-[10px] block">TEMPERATURE SCALING</span>
          <span className="text-sky-400 font-bold">T = 1.5909</span>
        </div>
        <div className="rounded border border-slate-800 bg-slate-950/60 p-2">
          <span className="text-slate-400 text-[10px] block">OFFLINE SPEED</span>
          <span className="text-sky-400 font-bold">&lt; 15ms Dexie</span>
        </div>
        <div className="rounded border border-slate-800 bg-slate-950/60 p-2">
          <span className="text-slate-400 text-[10px] block">ENGINEERING COACHING</span>
          <span className="text-emerald-400 font-bold">60+ Mentored</span>
        </div>
        <div className="rounded border border-slate-800 bg-slate-950/60 p-2">
          <span className="text-slate-400 text-[10px] block">ORDO-DZ CATALOG</span>
          <span className="text-slate-200 font-bold">16,700+ Meds &bull; 5,300+ Ph.</span>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-slate-800">
        <a
          href={PROFILE_DATA.cvUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded bg-sky-500 px-3 py-1 font-bold text-slate-950 hover:bg-sky-400 transition-colors"
        >
          <Download className="h-3 w-3" />
          <span>Download CV</span>
        </a>
        <div className="inline-flex items-center gap-2">
          <a
            href={`mailto:${PROFILE_DATA.contacts.email}`}
            className="inline-flex items-center gap-1 text-slate-300 hover:text-white"
          >
            <Mail className="h-3 w-3 text-sky-400" />
            <span>{PROFILE_DATA.contacts.email}</span>
          </a>
          <CopyEmailButton />
        </div>
      </div>
    </div>
  );
}

export function executeTerminalCommand(
  rawInput: string,
  _legacyCallback?: () => void
): React.ReactNode {
  const query = rawInput.trim();
  const lower = query.toLowerCase();

  // 1. HELP / COMMANDS
  if (lower === "help" || lower === "?" || lower === "commands" || lower === "man") {
    return renderHelp();
  }

  // 2. CLEAR
  if (lower === "clear" || lower === "cls") {
    return null;
  }

  // 3. EXECUTIVE BRIEF
  if (lower === "summary" || lower === "all" || lower === "brief") {
    return renderSummary();
  }

  // 4. CHECK SPECIFIC INTENTS FOR SINGLE AND MULTI-INTENT RESOLUTION
  const intentCheckers = [
    {
      key: "cv",
      label: "CURRICULUM VITAE",
      test: (s: string) => /\b(cv|resume|pdf|curriculum)\b/i.test(s),
      render: renderCv,
    },
    {
      key: "github",
      label: "GITHUB REPOSITORIES",
      test: (s: string) => /\b(github|gh|repos?|repositories|source\s*code)\b/i.test(s),
      render: renderGithub,
    },
    {
      key: "linkedin",
      label: "LINKEDIN NETWORK",
      test: (s: string) => /\b(linkedin|li)\b/i.test(s),
      render: renderLinkedin,
    },
    {
      key: "contact",
      label: "DIRECT COMMS",
      test: (s: string) =>
        /\b(contact|contacts|email|mail|socials|links?|reach)\b/i.test(s) &&
        !/\b(github|linkedin)\b/i.test(s),
      render: renderContact,
    },
    {
      key: "projects",
      label: "ENGINEERING PROJECTS",
      test: (s: string) =>
        /\b(projects?|cases?|flagships?|systems?|software)\b/i.test(s) ||
        /\b(skin|ordo|supermanager|parfum)\b/i.test(s),
      render: () => renderProjects(query),
    },
    {
      key: "experience",
      label: "LEADERSHIP & EXPERIENCE",
      test: (s: string) =>
        /\b(experience|history|career|coach|mentorship|leadership|cirtec)\b/i.test(s),
      render: renderExperience,
    },
    {
      key: "skills",
      label: "TECHNICAL STACK",
      test: (s: string) =>
        /\b(skills?|stack|technologies|tools|languages|frameworks)\b/i.test(s),
      render: renderSkills,
    },
    {
      key: "education",
      label: "EDUCATION & ACADEMICS",
      test: (s: string) => /\b(education|polytechnic|enpc|degree|university)\b/i.test(s),
      render: renderEducation,
    },
    {
      key: "certifications",
      label: "CERTIFICATIONS",
      test: (s: string) =>
        /\b(certifications?|certs?|credentials?|accreditations?|diploma)\b/i.test(s),
      render: renderCertifications,
    },
    {
      key: "about",
      label: "IDENTITY & ABOUT",
      test: (s: string) =>
        /\b(whoami|about|bio|profile|intro|background)\b/i.test(s) &&
        !/\b(projects?|experience|skills|contact)\b/i.test(s),
      render: renderAbout,
    },
  ];

  // Match all intents satisfied by the user prompt
  const matchedIntents = intentCheckers.filter((ic) => ic.test(lower));

  // If multiple intents matched (e.g. "show me his github and cv", "projects and experience")
  if (matchedIntents.length >= 2) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-1.5 font-mono text-xs">
          <span className="text-sky-400 font-bold uppercase tracking-wider">
            // MULTI-INTENT QUERY RESOLVED ({matchedIntents.length} SECTIONS)
          </span>
          <span className="text-[10px] text-emerald-400 font-bold">
            [{matchedIntents.map((m) => m.key).join(" + ")}]
          </span>
        </div>
        <div className="space-y-3">
          {matchedIntents.map((item, idx) => (
            <div key={idx} className="space-y-1">
              {item.render()}
            </div>
          ))}
        </div>
      </div>
    );
  }

  // If exactly one intent matched
  if (matchedIntents.length === 1) {
    return matchedIntents[0].render();
  }

  // 5. SMART FALLBACK SEARCH ACROSS ENTIRE LIB/DATA.TS
  const matches: { title: string; subtitle: string; snippet: string; link?: string }[] = [];

  // Match in profile
  if (
    PROFILE_DATA.name.toLowerCase().includes(lower) ||
    PROFILE_DATA.headline.toLowerCase().includes(lower) ||
    PROFILE_DATA.bio.toLowerCase().includes(lower) ||
    PROFILE_DATA.location.toLowerCase().includes(lower)
  ) {
    matches.push({
      title: PROFILE_DATA.name,
      subtitle: PROFILE_DATA.headline,
      snippet: PROFILE_DATA.bio,
      link: PROFILE_DATA.cvUrl,
    });
  }

  // Match in Tier 1 projects
  for (const p of TIER1_PROJECTS) {
    const haystack = `${p.title} ${p.tagline} ${p.category} ${p.tags.join(" ")} ${p.challenge} ${p.solution} ${p.result}`.toLowerCase();
    if (haystack.includes(lower)) {
      matches.push({
        title: p.title,
        subtitle: `Tier 1 Case Study &bull; ${p.category}`,
        snippet: p.tagline,
        link: p.liveUrl || p.repoUrl,
      });
    }
  }

  // Match in Tier 2 projects
  for (const p of TIER2_PROJECTS) {
    const haystack = `${p.title} ${p.description} ${p.category} ${p.tags.join(" ")}`.toLowerCase();
    if (haystack.includes(lower)) {
      matches.push({
        title: p.title,
        subtitle: `Tier 2 Project &bull; ${p.category}`,
        snippet: p.description,
        link: p.liveUrl || p.repoUrl,
      });
    }
  }

  // Match in Experiences
  for (const exp of EXPERIENCES_DATA) {
    const haystack = `${exp.role} ${exp.organization} ${exp.summary} ${exp.highlights.join(" ")} ${exp.technologies.join(" ")}`.toLowerCase();
    if (haystack.includes(lower)) {
      matches.push({
        title: exp.role,
        subtitle: `${exp.organization} &bull; ${exp.period}`,
        snippet: exp.summary,
      });
    }
  }

  // Match in Skills
  for (const cat of SKILLS_DATA) {
    const matchingSkills = cat.skills.filter((s) => s.toLowerCase().includes(lower));
    if (
      matchingSkills.length > 0 ||
      cat.name.toLowerCase().includes(lower) ||
      cat.description.toLowerCase().includes(lower)
    ) {
      matches.push({
        title: cat.name,
        subtitle: "Technical Skill Domain",
        snippet: `Matched skills: ${
          matchingSkills.length > 0 ? matchingSkills.join(", ") : cat.skills.slice(0, 5).join(", ")
        }`,
      });
    }
  }

  // Match in Certifications
  for (const cert of EDUCATION_CERTIFICATIONS) {
    const haystack = `${cert.title} ${cert.institution} ${cert.description}`.toLowerCase();
    if (haystack.includes(lower)) {
      matches.push({
        title: cert.title,
        subtitle: `${cert.institution} &bull; ${cert.period}`,
        snippet: cert.description,
      });
    }
  }

  if (matches.length > 0) {
    return (
      <div className="space-y-3 font-mono text-xs">
        <div className="flex items-center justify-between border-b border-slate-800 pb-1.5">
          <span className="text-sky-400 font-bold uppercase tracking-wider">
            // SEARCH RESULTS FOR: &quot;{query}&quot;
          </span>
          <span className="text-[10px] text-emerald-400 font-bold">
            [{matches.length} MATCHES FOUND]
          </span>
        </div>
        <div className="space-y-2">
          {matches.slice(0, 5).map((m, idx) => (
            <div key={idx} className="rounded border border-slate-800/80 bg-slate-900/60 p-2.5 space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white text-xs">{m.title}</span>
                {m.link && (
                  <a
                    href={m.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sky-400 hover:underline flex items-center gap-1 text-[11px]"
                  >
                    <span>Inspect</span>
                    <ExternalLink className="h-2.5 w-2.5" />
                  </a>
                )}
              </div>
              <div className="text-[10px] text-sky-400/80">{m.subtitle}</div>
              <p className="text-[11px] text-slate-300 font-sans line-clamp-2">{m.snippet}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // 6. NO MATCH: SUGGEST CLOSEST VALID COMMANDS
  const suggestions = VALID_COMMANDS.filter(
    (cmd) => cmd.startsWith(lower.slice(0, 2)) || cmd.includes(lower.slice(0, 3))
  );

  return (
    <div className="space-y-2 font-mono text-xs text-slate-400">
      <div className="text-amber-400">
        Command not recognized: <span className="text-white font-bold">&quot;{query}&quot;</span>
      </div>
      <p className="text-[11px] text-slate-400">
        Type <span className="text-sky-300 font-bold">help</span> to view all commands, or try one of these:
      </p>
      <div className="flex flex-wrap gap-1.5 pt-1">
        {(suggestions.length > 0
          ? suggestions
          : ["about", "projects", "experience", "skills", "cv", "github"]
        ).map((cmd) => (
          <span
            key={cmd}
            className="rounded bg-slate-900 px-2 py-0.5 text-sky-400 border border-slate-800 text-[11px]"
          >
            {cmd}
          </span>
        ))}
      </div>
    </div>
  );
}
