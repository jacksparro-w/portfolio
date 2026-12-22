"use client";

import React, { useState } from "react";
import { Reveal } from "./Reveal";

export function ProcessSection() {
  const [activeStep, setActiveStep] = useState<number>(0);

  const badgeClass = (idx: number) =>
    activeStep === idx
      ? "inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white text-[#171717] text-xs font-semibold shadow-sm"
      : "inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/40 backdrop-blur-md text-white text-xs font-semibold border border-white/15";

  return (
    <section
      id="process"
      className="max-w-6xl mx-auto px-5 sm:px-8 py-20 scroll-mt-16"
    >
      <Reveal className="text-center max-w-2xl mx-auto space-y-3">
        <h2 className="text-3xl sm:text-[42px] font-medium tracking-[-0.025em] leading-[1.12]">
          From clean architecture to production-ready apps.
        </h2>
        <p className="text-[15.5px] sm:text-[16.5px] text-neutral-500 leading-relaxed">
          How Brajin approaches every project—from modeling databases and APIs
          to integrating LLMs and shipping reliable interfaces. Click any step
          to expand.
        </p>
      </Reveal>

      <Reveal className="step-accordion mt-12 flex gap-3.5 h-[450px]">
        {/* Panel 1: 1 Architect */}
        <div
          onClick={() => setActiveStep(0)}
          className={`step-panel ${
            activeStep === 0 ? "expanded" : ""
          } rounded-[22px] p-6 flex flex-col justify-between text-white shadow-sm`}
          style={{
            backgroundColor: "#1d5fa7",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/step-architect.jpg"
            alt="Sunlit coastal conservatory desk with architectural blueprints and glowing layered glass cubes"
            className="step-panel-bg"
          />
          <div
            className="step-panel-scrim"
            style={{
              background:
                "linear-gradient(180deg, rgba(12, 38, 78, 0.22) 0%, rgba(12, 38, 78, 0.08) 38%, rgba(9, 24, 48, 0.68) 100%), radial-gradient(ellipse 75% 65% at 22% 82%, rgba(10, 32, 66, 0.46) 0%, rgba(10, 32, 66, 0) 72%)",
            }}
          />

          <div className="relative z-10 flex items-center justify-between">
            <span className={badgeClass(0)}>
              <span>1</span>
              <span>Architect</span>
            </span>
          </div>

          <div className="relative z-10 step-expanded-body space-y-4">
            <h3 className="text-2xl sm:text-3xl font-medium tracking-tight drop-shadow-[0_2px_14px_rgba(0,0,0,0.35)]">
              Design layered APIs &amp; data models
            </h3>
            <div className="frosted-widget rounded-2xl p-4 text-[#171717] max-w-md space-y-2.5">
              <div className="bg-[#171717] text-white text-xs rounded-xl px-3 py-2 w-fit">
                How should the E-Commerce backend be structured?
              </div>
              <div className="text-xs text-neutral-700 leading-relaxed">
                Separate HTTP handling in <strong>Controllers</strong>, business
                rules in <strong>Services</strong>, and persistent
                PostgreSQL/MySQL queries in <strong>JPA Repositories</strong>{" "}
                with JWT + RBAC protection.
              </div>
            </div>
          </div>
        </div>

        {/* Panel 2: 2 Build */}
        <div
          onClick={() => setActiveStep(1)}
          className={`step-panel ${
            activeStep === 1 ? "expanded" : ""
          } rounded-[22px] p-6 flex flex-col justify-between text-white shadow-sm`}
          style={{
            backgroundColor: "#0f6268",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/step-build.jpg"
            alt="Open-air timber engineering workshop overlooking a turquoise river valley with glowing cyan crystal nodes and laptop"
            className="step-panel-bg"
          />
          <div
            className="step-panel-scrim"
            style={{
              background:
                "linear-gradient(180deg, rgba(10, 44, 52, 0.24) 0%, rgba(10, 44, 52, 0.08) 38%, rgba(8, 28, 36, 0.70) 100%), radial-gradient(ellipse 75% 65% at 22% 82%, rgba(8, 36, 44, 0.48) 0%, rgba(8, 36, 44, 0) 72%)",
            }}
          />

          <div className="relative z-10 flex items-center justify-between">
            <span className={badgeClass(1)}>
              <span>2</span>
              <span>Build</span>
            </span>
          </div>

          <div className="relative z-10 step-expanded-body space-y-4">
            <h3 className="text-2xl sm:text-3xl font-medium tracking-tight drop-shadow-[0_2px_14px_rgba(0,0,0,0.35)]">
              Connect FastAPI, React &amp; LLM workflows
            </h3>
            <div className="frosted-widget rounded-2xl p-4 text-[#171717] max-w-md space-y-2.5">
              <div className="bg-[#171717] text-white text-xs rounded-xl px-3 py-2 w-fit">
                What powers the Auction App &amp; E-DNA Analysis?
              </div>
              <div className="text-xs text-neutral-700 leading-relaxed">
                Scalable <strong>FastAPI</strong> endpoints wired to a{" "}
                <strong>React Native</strong> client for live auction workflows,
                plus full-stack <strong>LLM integration</strong> for E-DNA
                sequence analysis.
              </div>
            </div>
          </div>
        </div>

        {/* Panel 3: 3 Ship */}
        <div
          onClick={() => setActiveStep(2)}
          className={`step-panel ${
            activeStep === 2 ? "expanded" : ""
          } rounded-[22px] p-6 flex flex-col justify-between text-white shadow-sm`}
          style={{
            backgroundColor: "#9a4a17",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/step-ship.jpg"
            alt="Golden-hour coastal terrace overlooking sailboats and a sunlit lighthouse with warm lantern light"
            className="step-panel-bg"
          />
          <div
            className="step-panel-scrim"
            style={{
              background:
                "linear-gradient(180deg, rgba(64, 28, 10, 0.22) 0%, rgba(64, 28, 10, 0.08) 38%, rgba(42, 18, 8, 0.68) 100%), radial-gradient(ellipse 75% 65% at 22% 82%, rgba(48, 20, 8, 0.46) 0%, rgba(48, 20, 8, 0) 72%)",
            }}
          />

          <div className="relative z-10 flex items-center justify-between">
            <span className={badgeClass(2)}>
              <span>3</span>
              <span>Ship</span>
            </span>
          </div>

          <div className="relative z-10 step-expanded-body space-y-4">
            <h3 className="text-2xl sm:text-3xl font-medium tracking-tight drop-shadow-[0_2px_14px_rgba(0,0,0,0.35)]">
              Validate endpoints &amp; deploy cleanly
            </h3>
            <div className="frosted-widget rounded-2xl p-4 text-[#171717] max-w-md space-y-2.5">
              <div className="bg-[#171717] text-white text-xs rounded-xl px-3 py-2 w-fit">
                How are builds tested and deployed?
              </div>
              <div className="text-xs text-neutral-700 leading-relaxed">
                Every CRUD and auction route is verified in{" "}
                <strong>Postman</strong>, versioned with{" "}
                <strong>Git &amp; GitHub</strong>, containerized in{" "}
                <strong>Docker</strong>, and shipped via <strong>Vercel</strong>{" "}
                or <strong>Netlify</strong>.
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
