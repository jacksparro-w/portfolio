"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ArrowUp,
  Briefcase,
  Cpu,
  FolderGit2,
  GraduationCap,
  Home,
} from "lucide-react";
import {
  BUILD_DETAILS,
  BuildKey,
  getWorkspaceChatReply,
  SLIDE_KEYS,
} from "@/data/portfolio";
import { Reveal } from "./Reveal";

type WorkspaceApp =
  | "overview"
  | "projects"
  | "internship"
  | "skills"
  | "education";

interface ChatTurn {
  question: string;
  answer: string;
}

interface WorkspaceSectionProps {
  onOpenModal: (key: BuildKey) => void;
}

export function WorkspaceSection({ onOpenModal }: WorkspaceSectionProps) {
  const [activeApp, setActiveApp] = useState<WorkspaceApp>("overview");
  const [chatTurns, setChatTurns] = useState<ChatTurn[]>([]);
  const [chatInput, setChatInput] = useState("");
  const chatLogRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (chatLogRef.current) {
      chatLogRef.current.scrollTop = chatLogRef.current.scrollHeight;
    }
  }, [chatTurns]);

  const handleAsk = (question: string) => {
    const trimmed = question.trim();
    if (!trimmed) return;
    setChatTurns((prev) => [
      ...prev,
      {
        question: trimmed,
        answer: getWorkspaceChatReply(trimmed),
      },
    ]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    handleAsk(chatInput);
    setChatInput("");
  };

  const dockButtonClass = (app: WorkspaceApp) =>
    activeApp === app
      ? "dock-btn relative w-10 h-10 rounded-xl bg-[#171717] text-white flex items-center justify-center transition-all shadow-sm"
      : "dock-btn relative w-10 h-10 rounded-xl bg-white text-neutral-600 border border-black/[0.07] hover:text-[#171717] flex items-center justify-center transition-all";

  return (
    <section
      id="workspace"
      className="max-w-6xl mx-auto px-5 sm:px-8 pt-24 pb-20 scroll-mt-16"
    >
      <Reveal className="text-center max-w-2xl mx-auto space-y-3">
        <h2 className="text-3xl sm:text-[42px] font-medium tracking-[-0.025em] leading-[1.12] text-[#171717]">
          Brajin designs, builds, and ships full-stack &amp; AI software.
        </h2>
        <p className="text-[15.5px] sm:text-[16.5px] text-neutral-500 leading-relaxed">
          Click any app in the workspace dock below to inspect Brajin&apos;s
          projects, FastAPI internship, tech stack, and education—or ask a quick
          question in the chat pane.
        </p>
      </Reveal>

      {/* macOS-style Interactive Desktop Window */}
      <Reveal className="mt-12 bg-white rounded-[22px] border border-black/[0.09] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.16)] overflow-hidden">
        {/* Window Chrome */}
        <div className="px-4 py-3 bg-[#FAFAF8] border-b border-black/[0.06] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#FF5F57]" />
            <span className="w-3 h-3 rounded-full bg-[#FEBC2E]" />
            <span className="w-3 h-3 rounded-full bg-[#28C840]" />
            <span className="ml-3 text-xs font-medium text-neutral-500">
              Brajin S J — Developer Workspace
            </span>
          </div>
          <span className="text-[11px] font-mono text-neutral-400 hidden sm:inline">
            B.E. CSE &apos;27 &bull; CGPA 8.35
          </span>
        </div>

        {/* 3-Pane Interactive Body */}
        <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[460px]">
          {/* Left Chat Pane */}
          <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-black/[0.06] bg-[#FCFCFA] flex flex-col justify-between p-4">
            <div className="space-y-3">
              <div className="flex items-center gap-2.5 pb-2 border-b border-black/[0.05]">
                <div className="w-7 h-7 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center font-serif font-bold text-sm">
                  B
                </div>
                <div>
                  <div className="text-xs font-semibold">Ask about Brajin</div>
                  <div className="text-[11px] text-emerald-600 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />{" "}
                    Grounded in resume
                  </div>
                </div>
              </div>

              <div
                id="workspaceChatLog"
                ref={chatLogRef}
                className="space-y-2.5 max-h-[250px] overflow-y-auto pr-1 text-[13px]"
              >
                <div className="bg-[#171717] text-white rounded-2xl rounded-tr-sm px-3.5 py-2.5 ml-6">
                  What&apos;s Brajin&apos;s primary backend &amp; full-stack
                  experience?
                </div>
                <div className="bg-white border border-black/[0.07] text-neutral-700 rounded-2xl rounded-tl-sm px-3.5 py-2.5 mr-4 leading-relaxed">
                  He completed a <strong>FastAPI Developer</strong> internship
                  building RESTful auction APIs integrated with React Native,
                  built a layered <strong>Spring Boot E-Commerce</strong>{" "}
                  backend, and worked on LLM integration for{" "}
                  <strong>E-DNA Analysis</strong>.
                </div>

                {chatTurns.map((turn, idx) => (
                  <React.Fragment key={idx}>
                    <div className="bg-[#171717] text-white rounded-2xl rounded-tr-sm px-3.5 py-2 ml-6">
                      {turn.question}
                    </div>
                    <div className="bg-white border border-black/[0.07] text-neutral-700 rounded-2xl rounded-tl-sm px-3.5 py-2 mr-4 leading-relaxed">
                      {turn.answer}
                    </div>
                  </React.Fragment>
                ))}
              </div>
            </div>

            <div className="pt-3 space-y-2">
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => handleAsk("Tech stack?")}
                  className="text-[11px] px-2.5 py-1 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-700 transition-colors"
                >
                  Tech stack?
                </button>
                <button
                  type="button"
                  onClick={() => handleAsk("Education & CGPA?")}
                  className="text-[11px] px-2.5 py-1 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-700 transition-colors"
                >
                  Education &amp; CGPA?
                </button>
                <button
                  type="button"
                  onClick={() => handleAsk("Contact info?")}
                  className="text-[11px] px-2.5 py-1 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-700 transition-colors"
                >
                  Contact info?
                </button>
              </div>
              <form
                id="workspaceChatForm"
                onSubmit={handleSubmit}
                className="flex items-center gap-2 bg-white border border-black/[0.1] rounded-xl px-3 py-2"
              >
                <input
                  id="workspaceChatInput"
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Ask about skills, projects..."
                  className="w-full text-xs focus:outline-none bg-transparent"
                />
                <button
                  type="submit"
                  aria-label="Send"
                  className="w-6 h-6 rounded-lg bg-[#171717] text-white flex items-center justify-center shrink-0 hover:opacity-85"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
              </form>
            </div>
          </div>

          {/* Center Vertical App Dock */}
          <div className="lg:col-span-1 border-b lg:border-b-0 lg:border-r border-black/[0.06] bg-[#F7F7F4] p-2.5 flex lg:flex-col items-center justify-center gap-2">
            <button
              type="button"
              title="Overview"
              onClick={() => setActiveApp("overview")}
              className={dockButtonClass("overview")}
            >
              <Home className="w-4 h-4" />
            </button>
            <button
              type="button"
              title="Projects (3)"
              onClick={() => setActiveApp("projects")}
              className={dockButtonClass("projects")}
            >
              <FolderGit2 className="w-4 h-4" />
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-emerald-600 text-white text-[9px] font-bold flex items-center justify-center">
                3
              </span>
            </button>
            <button
              type="button"
              title="Internship"
              onClick={() => setActiveApp("internship")}
              className={dockButtonClass("internship")}
            >
              <Briefcase className="w-4 h-4" />
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-sky-600 text-white text-[9px] font-bold flex items-center justify-center">
                1
              </span>
            </button>
            <button
              type="button"
              title="Skills"
              onClick={() => setActiveApp("skills")}
              className={dockButtonClass("skills")}
            >
              <Cpu className="w-4 h-4" />
            </button>
            <button
              type="button"
              title="Education"
              onClick={() => setActiveApp("education")}
              className={dockButtonClass("education")}
            >
              <GraduationCap className="w-4 h-4" />
            </button>
          </div>

          {/* Right Main Dashboard Pane */}
          <div id="workspacePane" className="lg:col-span-7 p-5 sm:p-6 bg-white">
            {activeApp === "overview" && (
              <div className="space-y-5">
                <div>
                  <h3 className="text-lg font-semibold">
                    Good day &mdash; Brajin S J&apos;s Engineering Workspace
                  </h3>
                  <p className="text-xs text-neutral-500 mt-0.5">
                    Full-Stack Developer &bull; React, Next.js, FastAPI, Spring
                    Boot, PostgreSQL &amp; Generative AI
                  </p>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div className="rounded-xl border border-black/[0.07] p-3.5 bg-[#FAFAF8]">
                    <div className="text-[11px] text-neutral-500">
                      B.E. CSE CGPA
                    </div>
                    <div className="text-xl font-semibold mt-1">8.35</div>
                    <div className="text-[11px] text-emerald-600 mt-1">
                      2023 – 2027
                    </div>
                  </div>
                  <div className="rounded-xl border border-black/[0.07] p-3.5 bg-[#FAFAF8]">
                    <div className="text-[11px] text-neutral-500">
                      12th Standard
                    </div>
                    <div className="text-xl font-semibold mt-1">90%</div>
                    <div className="text-[11px] text-sky-600 mt-1">
                      2022 – 2023
                    </div>
                  </div>
                  <div className="rounded-xl border border-black/[0.07] p-3.5 bg-[#FAFAF8]">
                    <div className="text-[11px] text-neutral-500">
                      Core Projects
                    </div>
                    <div className="text-xl font-semibold mt-1">3</div>
                    <div className="text-[11px] text-emerald-600 mt-1">
                      API &bull; AI &bull; Full-Stack
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="rounded-xl border border-dashed border-black/15 p-3 space-y-2">
                    <div className="text-[11px] font-semibold text-neutral-500">
                      Backend APIs
                    </div>
                    <div className="text-xs bg-[#F5F5F2] rounded-lg p-2 font-medium">
                      Spring Boot E-Commerce
                    </div>
                    <div className="text-xs bg-[#F5F5F2] rounded-lg p-2 font-medium">
                      JPA + PostgreSQL CRUD
                    </div>
                  </div>
                  <div className="rounded-xl border border-dashed border-black/15 p-3 space-y-2">
                    <div className="text-[11px] font-semibold text-neutral-500">
                      Internship Delivery
                    </div>
                    <div className="text-xs bg-[#F5F5F2] rounded-lg p-2 font-medium">
                      FastAPI Auction Service
                    </div>
                    <div className="text-xs bg-[#F5F5F2] rounded-lg p-2 font-medium">
                      React Native Integration
                    </div>
                  </div>
                  <div className="rounded-xl border border-dashed border-black/15 p-3 space-y-2">
                    <div className="text-[11px] font-semibold text-neutral-500">
                      Full-Stack &amp; AI
                    </div>
                    <div className="text-xs bg-[#F5F5F2] rounded-lg p-2 font-medium">
                      E-DNA LLM Workflow
                    </div>
                    <div className="text-xs bg-[#F5F5F2] rounded-lg p-2 font-medium">
                      JWT &amp; RBAC Auth
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeApp === "projects" && (
              <div className="space-y-3">
                <h3 className="text-base font-semibold">
                  Featured Projects (3)
                </h3>
                {SLIDE_KEYS.map((k) => {
                  const p = BUILD_DETAILS[k];
                  return (
                    <button
                      key={k}
                      type="button"
                      onClick={() => onOpenModal(k)}
                      className="w-full text-left p-3.5 rounded-xl border border-black/[0.08] hover:border-black/25 bg-[#FAFAF8] transition-all"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-sm">{p.title}</span>
                        <span className="text-[11px] text-neutral-500">
                          Inspect &rarr;
                        </span>
                      </div>
                      <p className="text-xs text-neutral-600 mt-1">
                        {p.summary}
                      </p>
                    </button>
                  );
                })}
              </div>
            )}

            {activeApp === "internship" && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-semibold">
                    Auction App Backend &mdash; FastAPI Developer
                  </h3>
                  <span className="text-xs font-mono text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                    Dec 2025 – 18 Jan 2026
                  </span>
                </div>
                <ul className="space-y-2.5 text-sm text-neutral-700 pt-1">
                  <li>
                    &bull; Designed and developed FastAPI backend services for
                    an auction-based application.
                  </li>
                  <li>
                    &bull; Implemented RESTful APIs for auction workflows,
                    request handling, and application data.
                  </li>
                  <li>
                    &bull; Integrated the FastAPI backend with a React Native
                    frontend through API integration.
                  </li>
                </ul>
              </div>
            )}

            {activeApp === "skills" && (
              <div className="space-y-3 text-xs">
                <h3 className="text-base font-semibold">Technical Skills</h3>
                <div>
                  <span className="font-semibold text-neutral-500">
                    Languages:
                  </span>{" "}
                  Python, Java, JavaScript
                </div>
                <div>
                  <span className="font-semibold text-neutral-500">
                    Frontend:
                  </span>{" "}
                  React.js, Next.js, HTML, CSS, Tailwind CSS, TypeScript
                </div>
                <div>
                  <span className="font-semibold text-neutral-500">
                    Backend &amp; DB:
                  </span>{" "}
                  Spring Boot, FastAPI, Django (Basic), REST APIs, PostgreSQL
                </div>
                <div>
                  <span className="font-semibold text-neutral-500">
                    Security &amp; AI:
                  </span>{" "}
                  JWT Authentication, RBAC, Generative AI, AI Chatbots, Prompt
                  Engineering
                </div>
                <div>
                  <span className="font-semibold text-neutral-500">Tools:</span>{" "}
                  Git, GitHub, Vercel, Netlify, Docker, VS Code, Postman
                </div>
              </div>
            )}

            {activeApp === "education" && (
              <div className="space-y-3.5 text-sm">
                <h3 className="text-base font-semibold">Education</h3>
                <div className="p-3.5 rounded-xl bg-[#FAFAF8] border border-black/[0.07]">
                  <div className="font-semibold">
                    Hindusthan College of Engineering and Technology
                  </div>
                  <div className="text-xs text-neutral-600 mt-0.5">
                    B.E. Computer Science and Engineering &bull; CGPA 8.35
                    &bull; 2023 – 2027
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-[#FAFAF8] border border-black/[0.07]">
                  <div className="font-semibold">
                    S.N.M. Hindu Vidyalaya Matric Higher Secondary School
                  </div>
                  <div className="text-xs text-neutral-600 mt-0.5">
                    12th Standard — 90% (2022–2023) &bull; 10th Standard — Pass
                    (2020–2021)
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </Reveal>

      {/* 3-Column Feature Row Below Window */}
      <Reveal className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
        <div>
          <h3 className="font-semibold text-[15.5px] text-[#171717]">
            Clean layered architecture
          </h3>
          <p className="text-sm text-neutral-500 mt-1.5 leading-relaxed">
            Structured Controller, Service, and JPA Repository patterns in Java
            &amp; Spring Boot designed for maintainability and testing.
          </p>
        </div>
        <div>
          <h3 className="font-semibold text-[15.5px] text-[#171717]">
            Scalable REST APIs
          </h3>
          <p className="text-sm text-neutral-500 mt-1.5 leading-relaxed">
            FastAPI and Django backends connected seamlessly with React.js,
            Next.js, and React Native clients over clean endpoints.
          </p>
        </div>
        <div>
          <h3 className="font-semibold text-[15.5px] text-[#171717]">
            Generative AI workflows
          </h3>
          <p className="text-sm text-neutral-500 mt-1.5 leading-relaxed">
            Hands-on LLM integration, AI chatbots, and prompt engineering woven
            directly into full-stack application features.
          </p>
        </div>
      </Reveal>
    </section>
  );
}
