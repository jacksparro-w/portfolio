"use client";

import React, { useEffect, useState } from "react";
import { ChevronRight, Menu } from "lucide-react";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const updateScroll = () => {
      setScrolled(window.scrollY > window.innerHeight * 0.78);
    };
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll);
    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, []);

  return (
    <header
      id="siteHeader"
      className={`fixed top-0 left-0 right-0 z-40 px-6 sm:px-10 py-4 sm:py-5 ${
        scrolled ? "scrolled" : ""
      }`}
    >
      <div className="max-w-[1120px] mx-auto flex items-center justify-between">
        <a
          href="#home"
          className="brand-wordmark font-serif text-white text-[30px] sm:text-[35px] leading-none tracking-[-0.01em] drop-shadow-[0_1px_10px_rgba(10,40,85,0.22)] transition-colors"
        >
          Brajin S J
        </a>

        <nav className="hidden md:flex items-center gap-2.5 text-[15px] font-normal">
          <a
            href="#workspace"
            className="nav-glass-pill px-4 lg:px-5 py-2.5 rounded-[12px]"
          >
            Workspace
          </a>
          <a
            href="#process"
            className="nav-glass-pill px-4 lg:px-5 py-2.5 rounded-[12px]"
          >
            Approach
          </a>
          <a
            href="#toolkit"
            className="nav-glass-pill px-4 lg:px-5 py-2.5 rounded-[12px]"
          >
            Toolkit
          </a>
          <a
            href="#builds"
            className="nav-glass-pill px-4 lg:px-5 py-2.5 rounded-[12px]"
          >
            Projects
          </a>
          <a
            href="#cta"
            className="header-cta inline-flex items-center gap-1.5 px-5 py-2.5 rounded-[12px] bg-[#F5F5F2] text-[#171717] border border-white/60 font-medium shadow-sm hover:bg-white transition-all"
          >
            <span>Contact</span>
            <ChevronRight className="w-4 h-4" />
          </a>
        </nav>

        <button
          id="mobileMenuBtn"
          type="button"
          aria-label="Open menu"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="md:hidden nav-glass-pill w-10 h-10 rounded-[11px] flex items-center justify-center"
        >
          <Menu className="w-5 h-5" />
        </button>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobileMenu"
          className="md:hidden mt-3 max-w-[1120px] mx-auto rounded-2xl bg-white/95 backdrop-blur-xl p-3 shadow-xl border border-black/5 text-[#171717]"
        >
          <div className="flex flex-col gap-1 text-sm font-medium">
            <a
              href="#workspace"
              onClick={() => setMobileMenuOpen(false)}
              className="mobile-link px-3.5 py-2.5 rounded-lg hover:bg-black/5"
            >
              Workspace
            </a>
            <a
              href="#process"
              onClick={() => setMobileMenuOpen(false)}
              className="mobile-link px-3.5 py-2.5 rounded-lg hover:bg-black/5"
            >
              Approach
            </a>
            <a
              href="#toolkit"
              onClick={() => setMobileMenuOpen(false)}
              className="mobile-link px-3.5 py-2.5 rounded-lg hover:bg-black/5"
            >
              Toolkit
            </a>
            <a
              href="#builds"
              onClick={() => setMobileMenuOpen(false)}
              className="mobile-link px-3.5 py-2.5 rounded-lg hover:bg-black/5"
            >
              Projects
            </a>
            <a
              href="#cta"
              onClick={() => setMobileMenuOpen(false)}
              className="mobile-link px-3.5 py-2.5 rounded-lg bg-[#171717] text-[#F5F5F2] text-center mt-1"
            >
              Contact &rsaquo;
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
