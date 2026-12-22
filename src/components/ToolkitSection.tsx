import React from "react";
import { Reveal } from "./Reveal";

export function ToolkitSection() {
  return (
    <section
      id="toolkit"
      className="max-w-6xl mx-auto px-5 sm:px-8 py-20 scroll-mt-16"
    >
      <Reveal className="text-center max-w-2xl mx-auto space-y-3">
        <h2 className="text-3xl sm:text-[42px] font-medium tracking-[-0.025em] leading-[1.12]">
          Everything in Brajin&apos;s toolkit, ready to put to work.
        </h2>
        <p className="text-[15.5px] sm:text-[16.5px] text-neutral-500 leading-relaxed">
          Full-stack web fundamentals, backend frameworks, database modeling,
          API security, and Generative AI—all grounded in real project builds.
        </p>
      </Reveal>

      <div className="mt-12 space-y-5">
        {/* Row 1: Wide Left (2/3) + Narrow Right (1/3) */}
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Bento 1 */}
          <div className="lg:col-span-8 bg-white rounded-[24px] p-6 sm:p-7 border border-black/[0.07] flex flex-col justify-between gap-6">
            <div className="space-y-2.5">
              <h3 className="text-xl sm:text-2xl font-medium tracking-tight">
                Developer identity{" "}
                <span className="text-neutral-400">
                  ready for your engineering team.
                </span>
              </h3>
              <p className="text-sm text-neutral-500 max-w-xl">
                B.E. Computer Science &amp; Engineering undergraduate combining
                hands-on backend internship experience with modern full-stack
                web craft.
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1 text-xs">
                <span className="px-2.5 py-1 rounded-lg border border-black/10 bg-[#FAFAF8]">
                  B.E. CSE &apos;27
                </span>
                <span className="px-2.5 py-1 rounded-lg border border-black/10 bg-[#FAFAF8]">
                  CGPA 8.35
                </span>
                <span className="px-2.5 py-1 rounded-lg border border-black/10 bg-[#FAFAF8]">
                  GitHub
                </span>
                <span className="px-2.5 py-1 rounded-lg border border-black/10 bg-[#FAFAF8]">
                  LinkedIn
                </span>
              </div>
            </div>

            <div className="bento-sky-1 rounded-2xl p-5 sm:p-6">
              <div className="frosted-widget rounded-2xl p-5 max-w-lg mx-auto space-y-3 text-xs">
                <div className="flex items-center justify-between border-b border-black/[0.06] pb-2.5">
                  <span className="font-semibold text-sm">
                    Brajin S J &mdash; Developer Profile
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 font-medium text-[11px]">
                    Open to Roles
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-y-2 gap-x-4">
                  <div>
                    <span className="text-neutral-400 block">College</span>
                    <span className="font-medium">
                      Hindusthan College of Engg.
                    </span>
                  </div>
                  <div>
                    <span className="text-neutral-400 block">Degree</span>
                    <span className="font-medium">B.E. CSE (2023–2027)</span>
                  </div>
                  <div>
                    <span className="text-neutral-400 block">Email</span>
                    <span className="font-mono text-[11px]">
                      brajinbrajin10@gmail.com
                    </span>
                  </div>
                  <div>
                    <span className="text-neutral-400 block">Phone</span>
                    <span className="font-mono text-[11px]">
                      +91 9952557410
                    </span>
                  </div>
                  <div>
                    <span className="text-neutral-400 block">GitHub</span>
                    <span className="font-mono text-[11px]">
                      github.com/jacksparro-w
                    </span>
                  </div>
                  <div>
                    <span className="text-neutral-400 block">LinkedIn</span>
                    <span className="font-mono text-[11px]">
                      linkedin.com/in/brajin-s-j
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bento 2 */}
          <div className="lg:col-span-4 bg-white rounded-[24px] p-6 sm:p-7 border border-black/[0.07] flex flex-col justify-between gap-6">
            <div className="space-y-2.5">
              <h3 className="text-xl sm:text-2xl font-medium tracking-tight">
                Security &amp; Auth.{" "}
                <span className="text-neutral-400">
                  Built into every route.
                </span>
              </h3>
              <p className="text-sm text-neutral-500">
                Token-based authentication and role-based access control
                protecting backend endpoints.
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1 text-xs">
                <span className="px-2.5 py-1 rounded-lg border border-black/10 bg-[#FAFAF8]">
                  JWT Auth
                </span>
                <span className="px-2.5 py-1 rounded-lg border border-black/10 bg-[#FAFAF8]">
                  RBAC
                </span>
              </div>
            </div>

            <div className="bento-sky-2 rounded-2xl p-4 space-y-3">
              <div className="bg-[#171717] text-white rounded-xl p-4 shadow-md">
                <div className="flex items-center justify-between text-[11px] text-neutral-400">
                  <span>Auth Token</span>
                  <span className="text-emerald-400 font-mono">VERIFIED</span>
                </div>
                <div className="font-mono text-sm font-semibold mt-2">
                  JWT + RBAC
                </div>
                <div className="text-[11px] text-neutral-400 mt-1">
                  Bearer &bull; Role Guards Active
                </div>
              </div>
              <div className="frosted-widget rounded-xl p-3 text-xs space-y-1.5 font-mono">
                <div className="flex justify-between">
                  <span>POST /auctions/bid</span>
                  <span className="text-emerald-700">200</span>
                </div>
                <div className="flex justify-between">
                  <span>PUT /products/:id</span>
                  <span className="text-emerald-700">200</span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Row 2: Narrow Left (1/3) + Wide Right (2/3) */}
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Bento 3 */}
          <div className="lg:col-span-4 bg-white rounded-[24px] p-6 sm:p-7 border border-black/[0.07] flex flex-col justify-between gap-6">
            <div className="space-y-2.5">
              <h3 className="text-xl sm:text-2xl font-medium tracking-tight">
                Modern Frontend{" "}
                <span className="text-neutral-400">shipped fast.</span>
              </h3>
              <p className="text-sm text-neutral-500">
                Responsive interfaces crafted with React.js, Next.js,
                TypeScript, and Tailwind CSS.
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1 text-xs">
                <span className="px-2.5 py-1 rounded-lg border border-black/10 bg-[#FAFAF8]">
                  React.js
                </span>
                <span className="px-2.5 py-1 rounded-lg border border-black/10 bg-[#FAFAF8]">
                  Next.js
                </span>
                <span className="px-2.5 py-1 rounded-lg border border-black/10 bg-[#FAFAF8]">
                  TypeScript
                </span>
                <span className="px-2.5 py-1 rounded-lg border border-black/10 bg-[#FAFAF8]">
                  Tailwind
                </span>
              </div>
            </div>

            <div className="bento-sky-3 rounded-2xl p-4">
              <div className="frosted-widget rounded-xl p-3.5 space-y-2.5 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-semibold">UI &amp; Deployment</span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 font-medium">
                    Live
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 font-mono text-[11px]">
                  <div className="bg-white/80 rounded-lg p-2 text-center">
                    Vercel
                  </div>
                  <div className="bg-white/80 rounded-lg p-2 text-center">
                    Netlify
                  </div>
                  <div className="bg-white/80 rounded-lg p-2 text-center">
                    HTML5
                  </div>
                  <div className="bg-white/80 rounded-lg p-2 text-center">
                    CSS3
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bento 4 */}
          <div className="lg:col-span-8 bg-white rounded-[24px] p-6 sm:p-7 border border-black/[0.07] flex flex-col justify-between gap-6">
            <div className="space-y-2.5">
              <h3 className="text-xl sm:text-2xl font-medium tracking-tight">
                Backend &amp; Databases{" "}
                <span className="text-neutral-400">engineered to scale.</span>
              </h3>
              <p className="text-sm text-neutral-500 max-w-xl">
                Production-minded REST APIs in Java Spring Boot, Python FastAPI,
                and Django backed by relational PostgreSQL data modeling.
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1 text-xs">
                <span className="px-2.5 py-1 rounded-lg border border-black/10 bg-[#FAFAF8]">
                  Java &amp; Spring Boot
                </span>
                <span className="px-2.5 py-1 rounded-lg border border-black/10 bg-[#FAFAF8]">
                  Python &amp; FastAPI
                </span>
                <span className="px-2.5 py-1 rounded-lg border border-black/10 bg-[#FAFAF8]">
                  Django (Basic)
                </span>
                <span className="px-2.5 py-1 rounded-lg border border-black/10 bg-[#FAFAF8]">
                  PostgreSQL
                </span>
              </div>
            </div>

            <div className="bento-sky-4 rounded-2xl p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="frosted-widget rounded-xl p-4 space-y-2 text-xs">
                <div className="font-semibold text-neutral-800">
                  Spring Boot Layered Flow
                </div>
                <div className="font-mono text-[11px] space-y-1.5">
                  <div className="bg-white rounded-lg px-2.5 py-1.5 border border-black/5">
                    1. REST Controller
                  </div>
                  <div className="bg-white rounded-lg px-2.5 py-1.5 border border-black/5">
                    2. Business Service
                  </div>
                  <div className="bg-white rounded-lg px-2.5 py-1.5 border border-black/5">
                    3. JPA Repository &rarr; PostgreSQL
                  </div>
                </div>
              </div>
              <div className="frosted-widget rounded-xl p-4 space-y-2 text-xs">
                <div className="font-semibold text-neutral-800">
                  FastAPI Auction Service
                </div>
                <div className="font-mono text-[11px] space-y-1.5">
                  <div className="bg-white rounded-lg px-2.5 py-1.5 border border-black/5">
                    React Native Client &harr; API
                  </div>
                  <div className="bg-white rounded-lg px-2.5 py-1.5 border border-black/5">
                    Auction Workflows &amp; Requests
                  </div>
                  <div className="bg-white rounded-lg px-2.5 py-1.5 border border-black/5">
                    Validated via Postman
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Row 3: Wide Left (2/3) + Narrow Right (1/3) */}
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Bento 5 */}
          <div className="lg:col-span-8 bg-white rounded-[24px] p-6 sm:p-7 border border-black/[0.07] flex flex-col justify-between gap-6">
            <div className="space-y-2.5">
              <h3 className="text-xl sm:text-2xl font-medium tracking-tight">
                Generative AI &amp; LLMs{" "}
                <span className="text-neutral-400">
                  integrated into real workflows.
                </span>
              </h3>
              <p className="text-sm text-neutral-500 max-w-xl">
                Applying prompt engineering, AI chatbots, and LLM-powered
                application integration—demonstrated in the full-stack E-DNA
                Analysis solution.
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1 text-xs">
                <span className="px-2.5 py-1 rounded-lg border border-black/10 bg-[#FAFAF8]">
                  Generative AI
                </span>
                <span className="px-2.5 py-1 rounded-lg border border-black/10 bg-[#FAFAF8]">
                  AI Chatbots
                </span>
                <span className="px-2.5 py-1 rounded-lg border border-black/10 bg-[#FAFAF8]">
                  Prompt Engineering
                </span>
              </div>
            </div>

            <div className="bento-sky-5 rounded-2xl p-5">
              <div className="frosted-widget rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono">
                <div className="bg-white rounded-lg px-3 py-2 border border-black/5 text-center w-full sm:w-auto">
                  E-DNA Input
                </div>
                <span className="text-neutral-500">&rarr;</span>
                <div className="bg-[#171717] text-white rounded-lg px-3 py-2 text-center w-full sm:w-auto">
                  LLM Workflow Engine
                </div>
                <span className="text-neutral-500">&rarr;</span>
                <div className="bg-white rounded-lg px-3 py-2 border border-black/5 text-center w-full sm:w-auto">
                  Full-Stack UI Output
                </div>
              </div>
            </div>
          </div>

          {/* Bento 6 */}
          <div className="lg:col-span-4 bg-white rounded-[24px] p-6 sm:p-7 border border-black/[0.07] flex flex-col justify-between gap-6">
            <div className="space-y-2.5">
              <h3 className="text-xl sm:text-2xl font-medium tracking-tight">
                Academic foundation{" "}
                <span className="text-neutral-400">&amp; daily tools.</span>
              </h3>
              <div className="flex flex-wrap gap-1.5 pt-1 text-xs">
                <span className="px-2.5 py-1 rounded-lg border border-black/10 bg-[#FAFAF8]">
                  Docker
                </span>
                <span className="px-2.5 py-1 rounded-lg border border-black/10 bg-[#FAFAF8]">
                  Git
                </span>
                <span className="px-2.5 py-1 rounded-lg border border-black/10 bg-[#FAFAF8]">
                  Postman
                </span>
              </div>
            </div>

            <div className="bento-sky-6 rounded-2xl p-4">
              <div className="frosted-widget rounded-xl p-3.5 space-y-2.5 text-xs">
                <div className="flex justify-between items-start gap-2">
                  <div>
                    <div className="font-semibold">
                      Hindusthan College of Engg.
                    </div>
                    <div className="text-neutral-500">
                      B.E. CSE &bull; 2023–2027
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-700 font-mono font-semibold shrink-0">
                    8.35
                  </span>
                </div>
                <div className="border-t border-black/[0.06] pt-2 flex justify-between items-start gap-2">
                  <div>
                    <div className="font-semibold">S.N.M. Hindu Vidyalaya</div>
                    <div className="text-neutral-500">
                      12th Standard &bull; 2022–2023
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-sky-100 text-sky-700 font-mono font-semibold shrink-0">
                    90%
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
