"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { BUILD_DETAILS, BuildKey } from "@/data/portfolio";
import { SiteHeader } from "./SiteHeader";
import { HeroSection } from "./HeroSection";
import { WorkspaceSection } from "./WorkspaceSection";
import { ProcessSection } from "./ProcessSection";
import { ToolkitSection } from "./ToolkitSection";
import { BuildsSection } from "./BuildsSection";
import { CtaSection, SiteFooter } from "./CtaAndFooter";

export function PortfolioApp() {
  const [modalKey, setModalKey] = useState<BuildKey | null>(null);
  const [toastMsg, setToastMsg] = useState("Copied");
  const [toastVisible, setToastVisible] = useState(false);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    setToastVisible(true);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastVisible(false);
    }, 2400);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setModalKey(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = useCallback(() => {
    const email = "brajinbrajin10@gmail.com";
    const fallbackCopy = (val: string) => {
      const ta = document.createElement("textarea");
      ta.value = val;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        showToast("Copied: " + val);
      } catch {
        showToast(val);
      }
      document.body.removeChild(ta);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(email)
        .then(() => showToast("Copied: " + email))
        .catch(() => fallbackCopy(email));
    } else {
      fallbackCopy(email);
    }
  }, [showToast]);

  const activeDetail = modalKey ? BUILD_DETAILS[modalKey] : null;

  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection onOpenModal={setModalKey} />
        <WorkspaceSection onOpenModal={setModalKey} />
        <ProcessSection />
        <ToolkitSection />
        <BuildsSection onOpenModal={setModalKey} />
        <CtaSection onCopyEmail={handleCopyEmail} />
      </main>
      <SiteFooter onCopyEmail={handleCopyEmail} />

      {/* Project Detail Modal */}
      {activeDetail && (
        <div
          id="detailModal"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalKey(null);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
        >
          <div className="bg-[#F5F5F2] text-[#171717] rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl border border-black/10 relative">
            <div
              className="relative h-44 w-full overflow-hidden"
              style={{ backgroundColor: activeDetail.fallbackColor }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={activeDetail.image}
                alt={activeDetail.title}
                className="w-full h-full object-cover object-[70%_center]"
              />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0.05) 50%, rgba(0,0,0,0.45) 100%)",
                }}
              />
              <button
                id="closeDetailBtn"
                type="button"
                aria-label="Close modal"
                onClick={() => setModalKey(null)}
                className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-black/45 hover:bg-black/65 text-white backdrop-blur-md flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div id="detailContent" className="p-6 sm:p-7">
              <span className="text-xs font-medium uppercase tracking-wider text-neutral-500">
                {activeDetail.badge}
              </span>
              <h3 className="font-serif text-3xl mt-1">
                {activeDetail.title}
              </h3>
              <div className="flex flex-wrap gap-1.5 mt-3">
                {activeDetail.tags.map((tg) => (
                  <span
                    key={tg}
                    className="px-2.5 py-0.5 rounded-full bg-white border border-black/10 text-neutral-700 text-[11px] font-medium"
                  >
                    {tg}
                  </span>
                ))}
              </div>
              <ul className="mt-4 space-y-2.5 text-sm text-neutral-700 leading-relaxed">
                {activeDetail.bullets.map((b, i) => (
                  <li key={i} className="flex gap-2.5">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#171717] shrink-0" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      <div
        id="toast"
        className={`fixed bottom-5 right-5 z-50 pointer-events-none transition-all duration-300 bg-[#171717] text-[#F5F5F2] px-4 py-2.5 rounded-xl text-sm shadow-xl ${
          toastVisible
            ? "translate-y-0 opacity-100"
            : "translate-y-16 opacity-0"
        }`}
      >
        {toastMsg}
      </div>
    </>
  );
}
