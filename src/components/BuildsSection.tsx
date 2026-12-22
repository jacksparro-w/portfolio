"use client";

import React, { useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { BUILD_DETAILS, BuildKey, SLIDE_KEYS } from "@/data/portfolio";
import { Reveal } from "./Reveal";

interface BuildsSectionProps {
  onOpenModal: (key: BuildKey) => void;
}

export function BuildsSection({ onOpenModal }: BuildsSectionProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const goToSlide = (idx: number) => {
    setCurrentSlide((idx + SLIDE_KEYS.length) % SLIDE_KEYS.length);
  };

  const activeKey = SLIDE_KEYS[currentSlide];
  const item = BUILD_DETAILS[activeKey];

  return (
    <section
      id="builds"
      className="max-w-6xl mx-auto px-5 sm:px-8 py-20 scroll-mt-16"
    >
      <Reveal className="text-center max-w-2xl mx-auto space-y-3">
        <h2 className="text-3xl sm:text-[42px] font-medium tracking-[-0.025em] leading-[1.12]">
          Projects &amp; internship work
          <br />
          <span className="text-neutral-400">built from the ground up</span>
        </h2>
        <p className="text-[15.5px] sm:text-[16.5px] text-neutral-500 leading-relaxed">
          Switch between Brajin&apos;s core engineering builds to inspect
          architecture highlights and resume milestones.
        </p>
      </Reveal>

      {/* 4-Column Snapshot Metric Row */}
      <Reveal className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-10">
        <div className="bg-white rounded-2xl p-5 border border-black/[0.07]">
          <div className="text-xs text-neutral-500">B.E. CSE CGPA</div>
          <div className="text-2xl font-semibold mt-1">8.35</div>
          <svg viewBox="0 0 120 26" className="w-full h-6 mt-2 text-teal-500">
            <polyline
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              points="0,22 25,18 55,14 85,9 120,5"
            />
          </svg>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-black/[0.07]">
          <div className="text-xs text-neutral-500">12th Standard</div>
          <div className="text-2xl font-semibold mt-1">90%</div>
          <svg viewBox="0 0 120 26" className="w-full h-6 mt-2 text-sky-500">
            <polyline
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              points="0,20 35,16 70,11 120,4"
            />
          </svg>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-black/[0.07]">
          <div className="text-xs text-neutral-500">Featured Builds</div>
          <div className="text-2xl font-semibold mt-1">3</div>
          <svg viewBox="0 0 120 26" className="w-full h-6 mt-2 text-violet-500">
            <polyline
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              points="0,22 40,22 40,14 80,14 80,6 120,6"
            />
          </svg>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-black/[0.07]">
          <div className="text-xs text-neutral-500">Internship Role</div>
          <div className="text-2xl font-semibold mt-1">FastAPI</div>
          <svg
            viewBox="0 0 120 26"
            className="w-full h-6 mt-2 text-emerald-500"
          >
            <polyline
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              points="0,22 30,17 65,12 95,8 120,4"
            />
          </svg>
        </div>
      </Reveal>

      {/* Interactive Pill Tab Bar */}
      <Reveal
        id="carouselTabs"
        className="flex flex-wrap items-center justify-center gap-2 mt-10"
      >
        {SLIDE_KEYS.map((key, idx) => {
          const active = idx === currentSlide;
          return (
            <button
              key={key}
              type="button"
              onClick={() => goToSlide(idx)}
              className={
                active
                  ? "slide-tab px-4 py-2 rounded-full text-xs font-medium bg-[#171717] text-white transition-all"
                  : "slide-tab px-4 py-2 rounded-full text-xs font-medium bg-white border border-black/10 text-neutral-600 hover:text-[#171717] transition-all"
              }
            >
              {BUILD_DETAILS[key].tabLabel}
            </button>
          );
        })}
      </Reveal>

      {/* Active Showcase Card */}
      <Reveal id="carouselStage" className="mt-6">
        <div className="bg-white rounded-[24px] border border-black/[0.08] overflow-hidden shadow-sm grid grid-cols-1 lg:grid-cols-12">
          <div
            className="group relative lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between text-white min-h-[320px] sm:min-h-[360px] overflow-hidden"
            style={{ backgroundColor: item.fallbackColor }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              key={item.image}
              src={item.image}
              alt={item.title}
              className="build-showcase-img absolute inset-0 w-full h-full object-cover object-[72%_center] transition-transform duration-700 group-hover:scale-[1.04]"
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{ background: item.scrim }}
            />

            <div className="relative z-10 flex items-center justify-between">
              <span className="px-3 py-1 rounded-full bg-black/35 border border-white/20 backdrop-blur-md text-[11px] font-medium">
                Featured Build 0{currentSlide + 1}
              </span>
              <button
                type="button"
                onClick={() => onOpenModal(activeKey)}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white text-[#171717] text-xs font-medium hover:bg-neutral-100 transition-colors shadow-sm"
              >
                <span>Details</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="relative z-10 mt-10">
              <div className="text-xs text-white/90 drop-shadow-sm">
                {item.badge}
              </div>
              <h3 className="font-serif text-3xl sm:text-4xl mt-1 drop-shadow-[0_2px_14px_rgba(0,0,0,0.4)]">
                {item.title}
              </h3>
              <div className="flex flex-wrap gap-1.5 mt-4">
                {item.tags.map((tg) => (
                  <span
                    key={tg}
                    className="px-2.5 py-0.5 rounded-full bg-black/40 border border-white/15 backdrop-blur-md text-[11px]"
                  >
                    {tg}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center space-y-4">
            <div className="text-xs uppercase tracking-wider text-neutral-400 font-medium">
              Engineering Activity Log
            </div>
            <div className="space-y-3">
              {item.bullets.slice(0, 3).map((b, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 p-3.5 rounded-xl bg-[#FAFAF8] border border-black/[0.06] text-sm text-neutral-700"
                >
                  <span className="w-6 h-6 rounded-lg bg-[#171717] text-white text-[11px] font-mono flex items-center justify-center shrink-0">
                    0{i + 1}
                  </span>
                  <span>{b}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Reveal>

      {/* Pagination Controls */}
      <div className="flex items-center justify-center gap-4 mt-6">
        <button
          id="prevSlideBtn"
          type="button"
          aria-label="Previous project"
          onClick={() => goToSlide(currentSlide - 1)}
          className="w-9 h-9 rounded-full bg-white border border-black/10 flex items-center justify-center hover:bg-neutral-100 transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <div id="carouselDots" className="flex items-center gap-2">
          {SLIDE_KEYS.map((key, i) => (
            <button
              key={key}
              type="button"
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => goToSlide(i)}
              className={`h-2 rounded-full transition-all ${
                i === currentSlide
                  ? "w-7 bg-[#171717]"
                  : "w-2 bg-neutral-300 hover:bg-neutral-400"
              }`}
            />
          ))}
        </div>
        <button
          id="nextSlideBtn"
          type="button"
          aria-label="Next project"
          onClick={() => goToSlide(currentSlide + 1)}
          className="w-9 h-9 rounded-full bg-white border border-black/10 flex items-center justify-center hover:bg-neutral-100 transition-colors"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
}
