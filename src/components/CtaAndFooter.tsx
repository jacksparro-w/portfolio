"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";
import { Reveal } from "./Reveal";

interface CtaSectionProps {
  onCopyEmail: () => void;
}

export function CtaSection({ onCopyEmail }: CtaSectionProps) {
  return (
    <Reveal
      as="section"
      id="cta"
      className="max-w-3xl mx-auto px-5 sm:px-8 pt-16 pb-16 sm:pb-20 text-center space-y-6"
    >
      <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 mx-auto flex items-center justify-center font-serif text-2xl shadow-sm">
        B
      </div>
      <h2 className="text-3xl sm:text-5xl font-medium tracking-[-0.025em] leading-[1.12]">
        Let&apos;s build your next
        <br />
        <span className="text-neutral-400">scalable application</span>
      </h2>
      <p className="text-sm sm:text-base text-neutral-500">
        brajinbrajin10@gmail.com &bull; +91 9952557410
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
        <button
          id="ctaCopyEmailBtn"
          type="button"
          onClick={onCopyEmail}
          className="px-5 py-3 rounded-[8px] bg-[#171717] text-[#F5F5F2] text-sm font-medium hover:opacity-90 transition-opacity"
        >
          Copy Email
        </button>
        <a
          href="https://linkedin.com/in/brajin-s-j"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-[8px] bg-white border border-black/10 text-sm font-medium hover:bg-neutral-50 transition-colors"
        >
          <Linkedin className="w-4 h-4" />
          <span>Connect on LinkedIn</span>
        </a>
      </div>
    </Reveal>
  );
}

interface SiteFooterProps {
  onCopyEmail?: () => void;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  len: number;
  life: number;
}

export function SiteFooter({ onCopyEmail }: SiteFooterProps) {
  const footerRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const spawnMeteorRef = useRef<((cx?: number, cy?: number) => void) | null>(
    null
  );

  const [istTime, setIstTime] = useState<string>("");
  const [copiedInline, setCopiedInline] = useState(false);
  const [pingLoading, setPingLoading] = useState(false);
  const [latencyMs, setLatencyMs] = useState(14);
  const [pingCount, setPingCount] = useState(1);
  const [meteorCount, setMeteorCount] = useState(0);

  // Real-time IST (UTC+5:30) live clock
  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        }).format(new Date());
        setIstTime(formatted.toUpperCase());
      } catch {
        setIstTime("IST • UTC+5:30");
      }
    };
    updateClock();
    const interval = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(interval);
  }, []);

  // 60fps Starry Twilight Observatory Canvas (Twinkling Stars, Shooting Stars, Fireflies, Harbor Glints, Lantern Aura & Mug Steam)
  useEffect(() => {
    const footer = footerRef.current;
    const canvas = canvasRef.current;
    if (!footer || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let t = 0;
    let rafId = 0;
    const mouse = { x: -9999, y: -9999 };

    let stars: Array<{
      x: number;
      y: number;
      r: number;
      phase: number;
      speed: number;
      baseA: number;
    }> = [];
    let fireflies: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      r: number;
      phase: number;
      hue: string;
    }> = [];
    let harborGlints: Array<{
      x: number;
      y: number;
      phase: number;
      speed: number;
      color: string;
    }> = [];
    let mugSteam: Array<{
      progress: number;
      drift: number;
      size: number;
      speed: number;
    }> = [];
    const meteors: ShootingStar[] = [];
    const sparkles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      r: number;
      life: number;
    }> = [];

    const spawnMeteor = (cx?: number, cy?: number) => {
      const startX =
        typeof cx === "number" ? cx : w * (0.18 + Math.random() * 0.62);
      const startY =
        typeof cy === "number"
          ? Math.min(cy, h * 0.58)
          : h * (0.08 + Math.random() * 0.24);
      const angle = Math.PI * (0.78 + Math.random() * 0.1);
      const speed = 7.5 + Math.random() * 3.5;
      meteors.push({
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed * 0.55 + 2.4,
        len: 85 + Math.random() * 55,
        life: 1,
      });

      for (let i = 0; i < 10; i++) {
        const a = (Math.PI * 2 * i) / 10 + Math.random() * 0.3;
        const spd = 0.6 + Math.random() * 1.6;
        sparkles.push({
          x: startX,
          y: startY,
          vx: Math.cos(a) * spd,
          vy: Math.sin(a) * spd,
          r: 1.1 + Math.random() * 1.4,
          life: 1,
        });
      }
    };

    spawnMeteorRef.current = spawnMeteor;

    function resize() {
      if (!canvas) return;
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;

      stars = Array.from({ length: 68 }, () => ({
        x: Math.random() * w,
        y: Math.random() * (h * 0.58),
        r: Math.random() * 1.45 + 0.45,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.035 + 0.015,
        baseA: Math.random() * 0.55 + 0.28,
      }));

      const fireflyColors = [
        "255, 224, 130",
        "167, 243, 208",
        "253, 230, 138",
      ];
      fireflies = Array.from({ length: 20 }, () => ({
        x: Math.random() * w,
        y: h * (0.6 + Math.random() * 0.36),
        vx: (Math.random() - 0.5) * 0.38,
        vy: (Math.random() - 0.5) * 0.24,
        r: Math.random() * 2.2 + 1.2,
        phase: Math.random() * Math.PI * 2,
        hue: fireflyColors[Math.floor(Math.random() * fireflyColors.length)],
      }));

      const harborColors = [
        "255, 219, 148",
        "165, 243, 252",
        "254, 240, 195",
      ];
      harborGlints = Array.from({ length: 22 }, () => ({
        x: w * (0.1 + Math.random() * 0.48),
        y: h * (0.67 + Math.random() * 0.09),
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.05 + 0.02,
        color: harborColors[Math.floor(Math.random() * harborColors.length)],
      }));

      mugSteam = Array.from({ length: 7 }, (_, i) => ({
        progress: i / 7,
        drift: (Math.random() - 0.5) * 14,
        size: Math.random() * 8 + 6,
        speed: 0.004 + Math.random() * 0.002,
      }));
    }

    const onMouseMove = (e: MouseEvent) => {
      const rect = footer.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const onMouseLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest("a, button")) return;
      const rect = footer.getBoundingClientRect();
      spawnMeteor(e.clientX - rect.left, e.clientY - rect.top);
      setMeteorCount((c) => c + 1);
    };

    footer.addEventListener("mousemove", onMouseMove);
    footer.addEventListener("mouseleave", onMouseLeave);
    footer.addEventListener("click", onClick);
    window.addEventListener("resize", resize);
    resize();

    let nextAutoMeteor = 160;

    function tick() {
      if (!ctx) return;
      t += 0.016;
      ctx.clearRect(0, 0, w, h);

      // Periodic autonomous shooting star
      nextAutoMeteor -= 1;
      if (nextAutoMeteor <= 0) {
        spawnMeteor();
        nextAutoMeteor = 210 + Math.floor(Math.random() * 180);
      }

      // 1. Twinkling starfield across upper indigo sky
      for (const st of stars) {
        st.phase += st.speed;
        const alpha = st.baseA * (0.45 + 0.55 * Math.sin(st.phase));
        ctx.beginPath();
        ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(240, 248, 255, ${alpha.toFixed(3)})`;
        ctx.fill();
      }

      // 2. Shimmering coastal city harbor reflections
      for (const hg of harborGlints) {
        hg.phase += hg.speed;
        const a = Math.max(0, Math.sin(hg.phase)) * 0.58;
        if (a > 0.05) {
          ctx.beginPath();
          ctx.ellipse(hg.x, hg.y, 2.4, 0.9, 0, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${hg.color}, ${a.toFixed(3)})`;
          ctx.fill();
        }
      }

      // 3. Warm lantern glow & gentle mug steam on the wooden terrace
      const lanternX = w * 0.49;
      const lanternY = h * 0.855;
      const lPulse = 0.82 + Math.sin(t * 2.6) * 0.18;
      const lGrad = ctx.createRadialGradient(
        lanternX,
        lanternY,
        2,
        lanternX,
        lanternY,
        64 * lPulse
      );
      lGrad.addColorStop(
        0,
        `rgba(255, 198, 105, ${(0.28 * lPulse).toFixed(3)})`
      );
      lGrad.addColorStop(1, "rgba(255, 198, 105, 0)");
      ctx.beginPath();
      ctx.arc(lanternX, lanternY, 64 * lPulse, 0, Math.PI * 2);
      ctx.fillStyle = lGrad;
      ctx.fill();

      const mugX = w * 0.548;
      const mugY = h * 0.875;
      for (const ms of mugSteam) {
        ms.progress += ms.speed;
        if (ms.progress >= 1) ms.progress = 0;
        const sy = mugY - ms.progress * 58;
        const sx =
          mugX +
          Math.sin(ms.progress * Math.PI * 2.2 + t) * 7 +
          ms.drift * ms.progress;
        const sr = ms.size * (0.6 + ms.progress * 1.1);
        const sGrad = ctx.createRadialGradient(sx, sy, 1, sx, sy, sr);
        sGrad.addColorStop(
          0,
          `rgba(235, 244, 255, ${(
            Math.sin(ms.progress * Math.PI) * 0.2
          ).toFixed(3)})`
        );
        sGrad.addColorStop(1, "rgba(235, 244, 255, 0)");
        ctx.beginPath();
        ctx.arc(sx, sy, sr, 0, Math.PI * 2);
        ctx.fillStyle = sGrad;
        ctx.fill();
      }

      // 4. Cursor-reactive golden-emerald fireflies above terrace foliage
      for (const ff of fireflies) {
        ff.phase += 0.035;
        const dx = ff.x - mouse.x;
        const dy = ff.y - mouse.y;
        const d = Math.hypot(dx, dy);
        if (d < 120 && d > 1) {
          ff.x += (dx / d) * 0.85;
          ff.y += (dy / d) * 0.65;
        }
        ff.x += ff.vx + Math.sin(ff.phase) * 0.18;
        ff.y += ff.vy + Math.cos(ff.phase * 0.8) * 0.14;
        if (ff.x < -10) ff.x = w + 10;
        if (ff.x > w + 10) ff.x = -10;
        if (ff.y < h * 0.54) ff.vy = Math.abs(ff.vy);
        if (ff.y > h - 10) ff.vy = -Math.abs(ff.vy);

        const glowA = 0.35 + 0.55 * (0.5 + 0.5 * Math.sin(ff.phase * 1.3));
        const fGrad = ctx.createRadialGradient(
          ff.x,
          ff.y,
          0.5,
          ff.x,
          ff.y,
          ff.r * 4.2
        );
        fGrad.addColorStop(0, `rgba(${ff.hue}, ${glowA.toFixed(3)})`);
        fGrad.addColorStop(1, `rgba(${ff.hue}, 0)`);
        ctx.beginPath();
        ctx.arc(ff.x, ff.y, ff.r * 4.2, 0, Math.PI * 2);
        ctx.fillStyle = fGrad;
        ctx.fill();
      }

      // 5. Shooting stars / meteors
      for (let i = meteors.length - 1; i >= 0; i--) {
        const mt = meteors[i];
        mt.x += mt.vx;
        mt.y += mt.vy;
        mt.life -= 0.018;
        if (mt.life <= 0 || mt.x < -120 || mt.y > h) {
          meteors.splice(i, 1);
          continue;
        }
        const speedMag = Math.hypot(mt.vx, mt.vy) || 1;
        const tailX = mt.x - (mt.vx / speedMag) * mt.len;
        const tailY = mt.y - (mt.vy / speedMag) * mt.len;
        const mGrad = ctx.createLinearGradient(mt.x, mt.y, tailX, tailY);
        mGrad.addColorStop(
          0,
          `rgba(255, 252, 235, ${(mt.life * 0.95).toFixed(3)})`
        );
        mGrad.addColorStop(
          0.35,
          `rgba(165, 243, 252, ${(mt.life * 0.55).toFixed(3)})`
        );
        mGrad.addColorStop(1, "rgba(165, 243, 252, 0)");
        ctx.beginPath();
        ctx.moveTo(mt.x, mt.y);
        ctx.lineTo(tailX, tailY);
        ctx.strokeStyle = mGrad;
        ctx.lineWidth = 2.0;
        ctx.lineCap = "round";
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(mt.x, mt.y, 2.2 * mt.life, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 245, ${mt.life.toFixed(3)})`;
        ctx.fill();
      }

      // 6. Starburst sparkles on click/launch
      for (let i = sparkles.length - 1; i >= 0; i--) {
        const sp = sparkles[i];
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.vx *= 0.95;
        sp.vy *= 0.95;
        sp.life -= 0.03;
        if (sp.life <= 0) {
          sparkles.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.r * sp.life, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(254, 243, 199, ${(sp.life * 0.9).toFixed(3)})`;
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(tick);
    }

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      footer.removeEventListener("mousemove", onMouseMove);
      footer.removeEventListener("mouseleave", onMouseLeave);
      footer.removeEventListener("click", onClick);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const handleInlineCopy = useCallback(() => {
    setCopiedInline(true);
    if (onCopyEmail) {
      onCopyEmail();
    } else if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText("brajinbrajin10@gmail.com");
    }
    window.setTimeout(() => setCopiedInline(false), 2200);
  }, [onCopyEmail]);

  const handlePingEndpoint = () => {
    setPingLoading(true);
    window.setTimeout(() => {
      setLatencyMs(11 + Math.floor(Math.random() * 9));
      setPingCount((c) => c + 1);
      setPingLoading(false);
    }, 220);
  };

  const handleLaunchMeteor = () => {
    spawnMeteorRef.current?.();
    setMeteorCount((c) => c + 1);
  };

  return (
    <div className="px-3 sm:px-6 pb-3 sm:pb-6">
      <footer
        ref={footerRef}
        className="relative overflow-hidden rounded-[28px] sm:rounded-[36px] bg-[#0a1428] text-white ring-1 ring-black/10 shadow-[0_28px_70px_-18px_rgba(8,18,38,0.42)] select-none sm:select-auto"
      >
        {/* Subtle inner specular border */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[28px] sm:rounded-[36px] ring-1 ring-inset ring-white/15 z-30"
        />

        {/* Full-Bleed Starry Twilight Rooftop Observatory Artwork */}
      <div className="relative min-h-[640px] sm:min-h-[680px] flex flex-col justify-between pt-10 sm:pt-14">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/footer-twilight.jpg"
          alt="Starry twilight rooftop observatory overlooking a glowing coastal harbor with lantern, steaming mug, and laptop"
          className="absolute inset-0 w-full h-full object-cover object-[center_78%]"
        />

        {/* Subtle Atmospheric Legibility Gradient (keeps crescent moon, harbor lights & lantern crisp) */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(180deg, rgba(8, 18, 38, 0.56) 0%, rgba(10, 22, 46, 0.28) 46%, rgba(8, 14, 28, 0.22) 74%, rgba(6, 10, 20, 0.78) 100%)",
          }}
        />

        {/* Interactive 60fps Starlight, Shooting-Star & Firefly Canvas */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none z-10"
        />

        {/* Upper Sky Observatory Telemetry & Interactive Command Deck */}
        <div className="relative z-20 max-w-6xl w-full mx-auto px-5 sm:px-8 space-y-7">
          {/* Top Telemetry Strip */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex flex-wrap items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.09] border border-white/20 backdrop-blur-md text-xs">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span className="font-medium text-white/95">
                Night Shift Observatory
              </span>
              <span className="text-white/35">&bull;</span>
              <span className="inline-flex items-center gap-1 text-sky-200/90 font-mono text-[11px]">
                <MapPin className="w-3 h-3" />
                Coimbatore, IN {istTime ? `• ${istTime} IST` : "• IST"}
              </span>
            </div>

            <button
              type="button"
              onClick={handleLaunchMeteor}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-amber-300/15 hover:bg-amber-300/25 border border-amber-200/35 backdrop-blur-md text-xs font-medium text-amber-100 transition-all cursor-pointer shadow-sm"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>
                Launch Shooting Star
                {meteorCount > 0 ? ` (${meteorCount})` : ""}
              </span>
            </button>
          </div>

          {/* Two-Column Frosted Twilight Showcase Deck */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Editorial Signature & Quick-Connect Glass Card */}
            <div className="lg:col-span-7 rounded-[24px] p-6 sm:p-7 bg-[#0b162c]/55 border border-white/15 backdrop-blur-xl shadow-[0_20px_50px_-20px_rgba(0,0,0,0.6)] space-y-5">
              <div className="space-y-2">
                <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-sky-300/90">
                  Daylight Ideas &rarr; Midnight Production
                </div>
                <h3 className="font-serif text-3xl sm:text-[40px] leading-[1.08] tracking-tight text-white">
                  Engineered with clean layered APIs, resilient databases &amp;
                  applied AI.
                </h3>
              </div>

              {/* Interactive Contact & Social Pills */}
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={handleInlineCopy}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white text-[#171717] hover:bg-sky-50 text-xs font-medium transition-all shadow-sm"
                >
                  <Mail className="w-3.5 h-3.5 text-neutral-600" />
                  <span className="font-mono">brajinbrajin10@gmail.com</span>
                  {copiedInline ? (
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-neutral-400" />
                  )}
                </button>

                <a
                  href="tel:+919952557410"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-mono text-white/95 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-sky-300" />
                  <span>+91 9952557410</span>
                </a>

                <a
                  href="https://github.com/jacksparro-w"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-medium text-white transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3 h-3 opacity-75" />
                </a>

                <a
                  href="https://linkedin.com/in/brajin-s-j"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-medium text-white transition-colors"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3 h-3 opacity-75" />
                </a>
              </div>

              {/* Stack Capability Micro-Pills */}
              <div className="pt-2 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-[11.5px] text-white/70">
                <span className="inline-flex items-center gap-1.5">
                  <GraduationCap className="w-3.5 h-3.5 text-amber-300" />
                  Hindusthan College of Engineering &bull; B.E. CSE &apos;27
                  (CGPA 8.35)
                </span>
                <span className="text-white/50 hidden sm:inline">
                  Tip: Click anywhere in the starry sky
                </span>
              </div>
            </div>

            {/* Right Interactive Live API Status Terminal Widget */}
            <div className="lg:col-span-5 rounded-[24px] overflow-hidden bg-[#081122]/70 border border-white/15 backdrop-blur-xl shadow-[0_20px_50px_-20px_rgba(0,0,0,0.65)]">
              <div className="px-4 py-3 bg-white/[0.05] border-b border-white/10 flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
                  <span className="ml-2 inline-flex items-center gap-1.5 font-mono text-[11px] text-white/75">
                    <Terminal className="w-3 h-3 text-sky-400" />
                    GET /api/v1/brajin/status
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handlePingEndpoint}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-400/15 hover:bg-emerald-400/25 border border-emerald-300/30 text-emerald-200 font-mono text-[10.5px] transition-colors"
                >
                  <Zap className="w-3 h-3 text-emerald-300" />
                  <span>{pingLoading ? "Pinging..." : "Ping API"}</span>
                </button>
              </div>

              <div className="p-4 sm:p-5 font-mono text-[11.5px] leading-relaxed space-y-2.5">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-semibold">
                    HTTP 200 OK
                  </span>
                  <span className="text-sky-200/70">
                    {latencyMs}ms &bull; req #{pingCount}
                  </span>
                </div>

                <pre className="text-sky-100/90 overflow-x-auto whitespace-pre-wrap">
                  {`{
  "developer": "Brajin S J",
  "focus": ["FastAPI", "Spring Boot", "Next.js"],
  "ai_stack": ["LLM Workflows", "Prompt Eng."],
  "security": "JWT + RBAC Verified",
  "status": "open_to_opportunities"
}`}
                </pre>
              </div>
            </div>
          </div>
        </div>

        {/* Spacer preserving unobstructed view of the glowing harbor, lantern, mug & laptop */}
        <div className="h-36 sm:h-44 pointer-events-none" />

        {/* Bottom Horizon Glass Navigation & "Back to Daylight" Elevator Bar */}
        <div className="relative z-20 border-t border-white/15 bg-[#060c18]/65 backdrop-blur-md">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
            <div className="flex items-center gap-3">
              <a
                href="#home"
                className="font-serif text-xl text-white tracking-tight hover:text-amber-200 transition-colors"
              >
                Brajin S J
              </a>
              <span className="text-white/30">|</span>
              <span className="text-white/70">
                &copy; 2026 &mdash; Full-Stack &amp; AI Developer
              </span>
            </div>

            <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-white/80">
              <a href="#home" className="hover:text-white transition-colors">
                Home
              </a>
              <a
                href="#workspace"
                className="hover:text-white transition-colors"
              >
                Workspace
              </a>
              <a href="#process" className="hover:text-white transition-colors">
                Approach
              </a>
              <a href="#toolkit" className="hover:text-white transition-colors">
                Toolkit
              </a>
              <a href="#builds" className="hover:text-white transition-colors">
                Projects
              </a>
            </nav>

            <a
              href="#home"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/12 hover:bg-white/22 border border-white/25 text-white font-medium transition-all"
            >
              <span>Back to Daylight</span>
              <ArrowUp className="w-3.5 h-3.5 text-amber-300" />
            </a>
          </div>
        </div>
      </div>
      </footer>
    </div>
  );
}
