"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ChevronRight,
  Github,
  RotateCcw,
  Server,
  Sparkles,
  Zap,
} from "lucide-react";
import { BuildKey } from "@/data/portfolio";

interface HeroSectionProps {
  onOpenModal: (key: BuildKey) => void;
}

export function HeroSection({ onOpenModal }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const bgWrapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const feedTimersRef = useRef<number[]>([]);
  const [shownCards, setShownCards] = useState<[boolean, boolean, boolean]>([
    false,
    false,
    false,
  ]);

  const clearFeedTimers = useCallback(() => {
    feedTimersRef.current.forEach((timerId) => window.clearTimeout(timerId));
    feedTimersRef.current = [];
  }, []);

  const playNotificationFeed = useCallback(() => {
    clearFeedTimers();
    setShownCards([false, false, false]);

    const startTimer = window.setTimeout(() => {
      [0, 1, 2].forEach((idx) => {
        const t = window.setTimeout(() => {
          setShownCards((prev) => {
            const next: [boolean, boolean, boolean] = [...prev] as [
              boolean,
              boolean,
              boolean,
            ];
            next[idx] = true;
            return next;
          });
        }, 550 + idx * 800);
        feedTimersRef.current.push(t);
      });
    }, 20);
    feedTimersRef.current.push(startTimer);
  }, [clearFeedTimers]);

  useEffect(() => {
    playNotificationFeed();
    return () => clearFeedTimers();
  }, [playNotificationFeed, clearFeedTimers]);

  // Cursor Parallax + 60fps 12-Layer Rooftop AI Garden Canvas Engine
  useEffect(() => {
    const hero = heroRef.current;
    const bg = bgWrapRef.current;
    const canvas = canvasRef.current;
    if (!hero || !bg || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let t = 0;
    let rafId = 0;
    const mouse = { x: -9999, y: -9999 };

    let motes: Array<{
      x: number;
      y: number;
      r: number;
      vx: number;
      vy: number;
      phase: number;
      a: number;
    }> = [];
    let petals: Array<{
      x: number;
      y: number;
      rx: number;
      ry: number;
      vx: number;
      vy: number;
      rot: number;
      vrot: number;
      sway: number;
      color: string;
    }> = [];
    let clouds: Array<{
      x: number;
      y: number;
      rx: number;
      ry: number;
      vx: number;
      a: number;
    }> = [];
    let birds: Array<{
      x: number;
      y: number;
      vx: number;
      wing: number;
      scale: number;
    }> = [];
    let waterGlints: Array<{
      ox: number;
      oy: number;
      phase: number;
      speed: number;
      size: number;
    }> = [];
    let ripples: Array<{ r: number; maxR: number }> = [];
    let sprayMist: Array<{
      progress: number;
      spread: number;
      size: number;
      speed: number;
    }> = [];
    let phoneSparks: Array<{
      angle: number;
      dist: number;
      speed: number;
      size: number;
    }> = [];
    let bokeh: Array<{
      x: number;
      y: number;
      r: number;
      vx: number;
      vy: number;
      phase: number;
      a: number;
    }> = [];
    let droplets: Array<{ y: number; speed: number; wait: number }> = [];
    let windRibbons: Array<{
      x: number;
      y: number;
      len: number;
      vx: number;
      amp: number;
      phase: number;
      a: number;
    }> = [];
    const clickBursts: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      r: number;
      life: number;
    }> = [];

    function resize() {
      if (!canvas) return;
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;

      motes = Array.from({ length: 46 }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 2.0 + 0.7,
        vx: (Math.random() - 0.25) * 0.3,
        vy: -(Math.random() * 0.24 + 0.08),
        phase: Math.random() * Math.PI * 2,
        a: Math.random() * 0.48 + 0.2,
      }));

      const petalColors = [
        "rgba(255,198,212,0.82)",
        "rgba(255,244,218,0.82)",
        "rgba(186,238,176,0.76)",
        "rgba(255,218,225,0.84)",
      ];
      petals = Array.from({ length: 16 }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        rx: Math.random() * 4.4 + 3.0,
        ry: Math.random() * 2.2 + 1.4,
        vx: -(Math.random() * 0.6 + 0.32),
        vy: Math.random() * 0.4 + 0.16,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.032,
        sway: Math.random() * Math.PI * 2,
        color: petalColors[Math.floor(Math.random() * petalColors.length)],
      }));

      clouds = Array.from({ length: 5 }, (_, i) => ({
        x: (w / 5) * i + Math.random() * 140,
        y: h * (0.1 + Math.random() * 0.26),
        rx: Math.random() * 110 + 95,
        ry: Math.random() * 26 + 18,
        vx: Math.random() * 0.15 + 0.08,
        a: Math.random() * 0.08 + 0.04,
      }));

      birds = Array.from({ length: 5 }, (_, i) => ({
        x: Math.random() * w,
        y: h * (0.16 + i * 0.042),
        vx: Math.random() * 0.45 + 0.34,
        wing: Math.random() * Math.PI * 2,
        scale: Math.random() * 0.48 + 0.52,
      }));

      waterGlints = Array.from({ length: 18 }, () => ({
        ox: (Math.random() - 0.35) * 0.34,
        oy: (Math.random() - 0.35) * 0.16,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.045 + 0.025,
        size: Math.random() * 2.2 + 1.0,
      }));

      ripples = [
        { r: 8, maxR: 120 },
        { r: 46, maxR: 120 },
        { r: 84, maxR: 120 },
      ];

      // Watering-can sparkling spray droplets (calibrated to right robotic arm watering can)
      sprayMist = Array.from({ length: 14 }, (_, i) => ({
        progress: i / 14,
        spread: (Math.random() - 0.5) * 44,
        size: Math.random() * 2.2 + 1.1,
        speed: 0.008 + Math.random() * 0.005,
      }));

      // Subtle ambient notification glow particles above the smartphone on the wooden tray
      phoneSparks = Array.from({ length: 10 }, (_, i) => ({
        angle: (Math.PI * 2 * i) / 10,
        dist: 18 + Math.random() * 26,
        speed: (Math.random() * 0.015 + 0.008) * (i % 2 === 0 ? 1 : -1),
        size: Math.random() * 1.6 + 0.8,
      }));

      bokeh = Array.from({ length: 8 }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 26 + 14,
        vx: (Math.random() - 0.3) * 0.15,
        vy: -(Math.random() * 0.12 + 0.04),
        phase: Math.random() * Math.PI * 2,
        a: Math.random() * 0.075 + 0.025,
      }));

      // Fountain stream splash droplet into turquoise pool
      droplets = [{ y: h * 0.58, speed: 2.5, wait: 0 }];

      windRibbons = Array.from({ length: 3 }, (_, i) => ({
        x: -260 - i * 320,
        y: h * (0.15 + i * 0.13),
        len: 170 + Math.random() * 90,
        vx: 1.5 + Math.random() * 0.6,
        amp: 9 + Math.random() * 8,
        phase: Math.random() * Math.PI * 2,
        a: 0.2 + Math.random() * 0.1,
      }));
    }

    const onMouseMove = (e: MouseEvent) => {
      const rect = hero.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      bg.style.transform = `translate3d(${-(e.clientX / rect.width - 0.5) * 14}px, ${-(e.clientY / rect.height - 0.5) * 10}px, 0)`;
    };

    const onMouseLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
      bg.style.transform = "translate3d(0,0,0)";
    };

    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest("a, button")) return;
      const rect = hero.getBoundingClientRect();
      const cx = e.clientX - rect.left;
      const cy = e.clientY - rect.top;
      for (let i = 0; i < 14; i++) {
        const ang = (Math.PI * 2 * i) / 14 + Math.random() * 0.3;
        const spd = 0.9 + Math.random() * 1.9;
        clickBursts.push({
          x: cx,
          y: cy,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          r: 1.4 + Math.random() * 1.8,
          life: 1,
        });
      }
    };

    hero.addEventListener("mousemove", onMouseMove);
    hero.addEventListener("mouseleave", onMouseLeave);
    hero.addEventListener("click", onClick);
    window.addEventListener("resize", resize);
    resize();

    function tick() {
      if (!ctx) return;
      t += 0.016;
      ctx.clearRect(0, 0, w, h);

      // 1. Drifting translucent clouds across upper sky
      for (const c of clouds) {
        c.x += c.vx;
        if (c.x - c.rx > w + 40) c.x = -c.rx - 40;
        const grad = ctx.createRadialGradient(c.x, c.y, 4, c.x, c.y, c.rx);
        grad.addColorStop(0, `rgba(255,255,255,${c.a})`);
        grad.addColorStop(1, "rgba(255,255,255,0)");
        ctx.save();
        ctx.translate(c.x, c.y);
        ctx.scale(1, c.ry / c.rx);
        ctx.beginPath();
        ctx.arc(0, 0, c.rx, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
        ctx.restore();
      }

      // 2. Distant skyline birds
      ctx.strokeStyle = "rgba(255,255,255,0.52)";
      ctx.lineWidth = 1.2;
      for (const b of birds) {
        b.x += b.vx;
        b.wing += 0.075;
        if (b.x > w + 30) {
          b.x = -30;
          b.y = h * (0.14 + Math.random() * 0.22);
        }
        const flap = Math.sin(b.wing) * 3.4 * b.scale;
        const span = 6.2 * b.scale;
        ctx.beginPath();
        ctx.moveTo(b.x - span, b.y - flap);
        ctx.quadraticCurveTo(b.x - span * 0.4, b.y - 3 * b.scale, b.x, b.y);
        ctx.quadraticCurveTo(
          b.x + span * 0.4,
          b.y - 3 * b.scale,
          b.x + span,
          b.y - flap
        );
        ctx.stroke();
      }

      // 3 & 4. Turquoise fountain pool ripples & underwater caustic glints (bottom-left pool)
      const basinX = w * 0.215;
      const basinY = h * 0.775;
      const maxBasinR = Math.min(w * 0.16, 185);
      for (const rp of ripples) {
        rp.r += 0.42;
        if (rp.r > maxBasinR) rp.r = 5;
        const alpha = (1 - rp.r / maxBasinR) * 0.52;
        ctx.beginPath();
        ctx.ellipse(basinX, basinY, rp.r, rp.r * 0.28, 0, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(225,250,255,${alpha.toFixed(3)})`;
        ctx.lineWidth = 1.35;
        ctx.stroke();
      }
      for (const g of waterGlints) {
        g.phase += g.speed;
        const ga = Math.max(0, Math.sin(g.phase)) * 0.76;
        if (ga > 0.05) {
          ctx.beginPath();
          ctx.arc(
            w * 0.24 + g.ox * w,
            h * 0.82 + g.oy * h,
            g.size,
            0,
            Math.PI * 2
          );
          ctx.fillStyle = `rgba(255,255,242,${ga.toFixed(3)})`;
          ctx.fill();
        }
      }

      // 5 & 6. Subtle ambient notification aura & sparks above smartphone on wooden tray
      const phoneX = w * 0.715;
      const phoneY = h * 0.875;
      const pulse = 0.65 + Math.sin(t * 2.1) * 0.35;
      const phoneGrad = ctx.createRadialGradient(
        phoneX,
        phoneY,
        2,
        phoneX,
        phoneY,
        52 * pulse
      );
      phoneGrad.addColorStop(
        0,
        `rgba(220,248,255,${(0.24 * pulse).toFixed(3)})`
      );
      phoneGrad.addColorStop(1, "rgba(220,248,255,0)");
      ctx.beginPath();
      ctx.arc(phoneX, phoneY, 52 * pulse, 0, Math.PI * 2);
      ctx.fillStyle = phoneGrad;
      ctx.fill();
      for (const sp of phoneSparks) {
        sp.angle += sp.speed;
        ctx.beginPath();
        ctx.arc(
          phoneX + Math.cos(sp.angle) * sp.dist,
          phoneY + Math.sin(sp.angle) * sp.dist * 0.45 - 6,
          sp.size,
          0,
          Math.PI * 2
        );
        ctx.fillStyle = `rgba(240,252,255,${Math.max(
          0.08,
          0.38 + Math.sin(t * 2.8 + sp.angle) * 0.32
        ).toFixed(3)})`;
        ctx.fill();
      }

      // 7. Sparkling watering-can spray droplets from the right garden robotic arm
      const spoutX = w * 0.735;
      const spoutY = h * 0.485;
      for (const sm of sprayMist) {
        sm.progress += sm.speed;
        if (sm.progress >= 1) sm.progress = 0;
        const sx = spoutX - sm.progress * 54 + sm.spread * sm.progress;
        const sy = spoutY + sm.progress * sm.progress * 88;
        const alpha = Math.sin(sm.progress * Math.PI) * 0.62;
        ctx.beginPath();
        ctx.arc(sx, sy, sm.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(235,252,255,${alpha.toFixed(3)})`;
        ctx.fill();
      }

      // 8. Cursor-reactive golden sunlit dust motes
      for (const m of motes) {
        m.phase += 0.03;
        const dx = m.x - mouse.x;
        const dy = m.y - mouse.y;
        const d = Math.hypot(dx, dy);
        if (d < 130 && d > 1) {
          m.x += (dx / d) * 0.75;
          m.y += (dy / d) * 0.75;
        }
        m.x += m.vx + Math.sin(m.phase) * 0.14;
        m.y += m.vy;
        if (m.y < -12) {
          m.y = h + 12;
          m.x = Math.random() * w;
        }
        if (m.x > w + 12) m.x = -12;
        if (m.x < -12) m.x = w + 12;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,252,224,${(
          m.a *
          (0.65 + 0.35 * Math.sin(m.phase * 1.4))
        ).toFixed(3)})`;
        ctx.fill();
      }

      // 9. Cursor-reactive drifting garden blossom petals
      for (const p of petals) {
        p.sway += 0.025;
        p.rot += p.vrot;
        p.x += p.vx + Math.sin(p.sway) * 0.35;
        p.y += p.vy + Math.cos(p.sway * 0.8) * 0.18;
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const d = Math.hypot(dx, dy);
        if (d < 140 && d > 1) {
          p.x += (dx / d) * 1.1;
          p.y += (dy / d) * 0.8;
        }
        if (p.x < -20 || p.y > h + 20) {
          p.x = Math.random() * (w * 0.85) + w * 0.15;
          p.y = -15;
        }
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.beginPath();
        ctx.ellipse(0, 0, p.rx, p.ry, 0, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
        ctx.restore();
      }

      // 10. Sinusoidal summer breeze ribbons
      for (const wr of windRibbons) {
        wr.x += wr.vx;
        wr.phase += 0.035;
        if (wr.x - wr.len > w + 120) {
          wr.x = -wr.len - 180 - Math.random() * 240;
          wr.y = h * (0.14 + Math.random() * 0.32);
        }
        const grad = ctx.createLinearGradient(wr.x - wr.len, wr.y, wr.x, wr.y);
        grad.addColorStop(0, "rgba(255,255,255,0)");
        grad.addColorStop(0.55, `rgba(255,255,255,${wr.a})`);
        grad.addColorStop(1, "rgba(255,255,255,0)");
        ctx.beginPath();
        for (let s = 0; s <= 18; s++) {
          const frac = s / 18;
          const px = wr.x - wr.len * (1 - frac);
          const py = wr.y + Math.sin(frac * Math.PI * 2 + wr.phase) * wr.amp;
          if (s === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.35;
        ctx.stroke();
      }

      // 11. Fountain pipe splash droplets triggering fresh turquoise ripples
      for (const dr of droplets) {
        if (dr.wait > 0) {
          dr.wait -= 1;
          continue;
        }
        dr.y += dr.speed;
        dr.speed += 0.1;
        if (dr.y >= basinY) {
          ripples.push({ r: 4, maxR: maxBasinR });
          if (ripples.length > 5) ripples.shift();
          dr.y = h * 0.57;
          dr.speed = 2.1;
          dr.wait = 95 + Math.floor(Math.random() * 75);
        } else {
          ctx.beginPath();
          ctx.ellipse(basinX - 6, dr.y, 1.5, 4.4, -0.18, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(232,251,255,0.78)";
          ctx.fill();
        }
      }

      // 12. Soft sunlit bokeh orbs + interactive click bursts
      for (const bk of bokeh) {
        bk.phase += 0.015;
        bk.x += bk.vx;
        bk.y += bk.vy;
        if (bk.y < -bk.r) {
          bk.y = h + bk.r;
          bk.x = Math.random() * w;
        }
        if (bk.x > w + bk.r) bk.x = -bk.r;
        if (bk.x < -bk.r) bk.x = w + bk.r;
        const bGrad = ctx.createRadialGradient(bk.x, bk.y, 2, bk.x, bk.y, bk.r);
        bGrad.addColorStop(
          0,
          `rgba(255,250,224,${(
            bk.a *
            (0.65 + 0.35 * Math.sin(bk.phase))
          ).toFixed(3)})`
        );
        bGrad.addColorStop(1, "rgba(255,250,224,0)");
        ctx.beginPath();
        ctx.arc(bk.x, bk.y, bk.r, 0, Math.PI * 2);
        ctx.fillStyle = bGrad;
        ctx.fill();
      }

      for (let i = clickBursts.length - 1; i >= 0; i--) {
        const cb = clickBursts[i];
        cb.x += cb.vx;
        cb.y += cb.vy;
        cb.vx *= 0.96;
        cb.vy *= 0.96;
        cb.life -= 0.025;
        if (cb.life <= 0) {
          clickBursts.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(cb.x, cb.y, cb.r * cb.life, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,252,225,${(cb.life * 0.9).toFixed(3)})`;
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(tick);
    }

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      hero.removeEventListener("mousemove", onMouseMove);
      hero.removeEventListener("mouseleave", onMouseLeave);
      hero.removeEventListener("click", onClick);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <section
      id="home"
      ref={heroRef}
      className="hero-stage flex flex-col justify-between pt-20 sm:pt-24"
    >
      {/* Full-bleed edge-to-edge 100svh background artwork */}
      <div id="heroBgWrap" ref={bgWrapRef} className="hero-bg-wrap">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/hero-rooftop.jpg"
          alt="Sunlit rooftop AI garden with turquoise reflecting pool, robotic arms, and smartphone on a wooden tray"
          className="hero-bg-img"
        />
      </div>
      <div className="hero-scrim" />
      <div className="sunbeams-layer" aria-hidden="true">
        <div className="sun-flare" />
        <div className="sunbeam" />
        <div className="sunbeam sunbeam-2" />
      </div>
      <canvas id="ambientCanvas" ref={canvasRef} aria-hidden="true" />

      {/* Main Full-Viewport Hero Stage (aligned to exact 1120px editorial container) */}
      <div className="relative z-20 flex-1 w-full max-w-[1120px] mx-auto px-6 sm:px-10 pt-4 sm:pt-8 lg:pt-10 pb-20 flex flex-col lg:flex-row lg:items-start justify-between gap-8">
        {/* Left-Aligned Hero Headline & CTA Row */}
        <div className="max-w-[490px]">
          <h1 className="hero-headline enter-1 text-[40px] sm:text-[52px] lg:text-[56px] font-normal leading-[1.06] tracking-[-0.025em]">
            Brajin builds
            <br />
            scalable backends
            <br />
            &amp; AI web apps
          </h1>

          <p className="enter-2 mt-5 text-[16px] sm:text-[17px] font-normal leading-[1.42] text-white max-w-[365px] drop-shadow-[0_1px_10px_rgba(0,0,0,0.36)]">
            Start with an idea and Brajin builds your FastAPI, Spring Boot &amp;
            Generative AI stack.
          </p>

          <div className="enter-3 mt-7 flex flex-wrap items-center gap-5">
            <a
              href="#builds"
              className="inline-flex items-center gap-1.5 px-5 py-3 rounded-[12px] bg-[#F5F5F2] text-[#171717] text-[15.5px] font-medium hover:bg-white hover:-translate-y-0.5 transition-all shadow-[0_8px_24px_rgba(0,0,0,0.20)]"
            >
              <span>View projects</span>
              <ChevronRight className="w-4 h-4" />
            </a>
            <a
              href="https://github.com/jacksparro-w"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 py-2.5 px-1 text-white text-[15.5px] font-medium hover:opacity-85 transition-opacity drop-shadow-[0_1px_10px_rgba(0,0,0,0.55)]"
            >
              <Github className="w-4 h-4" />
              <span>GitHub Profile</span>
            </a>
          </div>
        </div>

        {/* Right Floating iOS Notification Stack Hovering Directly Above Smartphone on Wooden Tray */}
        <div className="group/feed lg:self-end lg:mb-[15vh] w-full max-w-[400px] sm:max-w-[420px] space-y-2.5 ml-auto">
          <div className="flex justify-end pr-1">
            <button
              id="replayFeedBtn"
              type="button"
              onClick={playNotificationFeed}
              title="Replay notification feed"
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/25 hover:bg-black/40 border border-white/25 backdrop-blur-md text-[11px] font-medium text-white/90 hover:text-white transition-all opacity-80 hover:opacity-100"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Replay</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => onOpenModal("auction")}
            className={`ios-notif ${
              shownCards[0] ? "shown" : ""
            } w-full text-left rounded-[20px] px-4 py-3.5 flex items-center gap-3.5 cursor-pointer`}
          >
            <div className="w-10 h-10 rounded-[11px] bg-white text-emerald-600 flex items-center justify-center shrink-0 shadow-sm">
              <Zap className="w-5 h-5 fill-emerald-500/20" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="text-[14px] font-semibold text-[#171717] truncate">
                    FastAPI Auction API live
                  </span>
                  <span className="px-1.5 py-0.5 rounded-[6px] bg-emerald-600/15 text-emerald-900 text-[11.5px] font-semibold shrink-0">
                    REST API
                  </span>
                </div>
                <span className="text-[12px] text-neutral-600/80 shrink-0">
                  10:21 AM
                </span>
              </div>
              <p className="text-[13.5px] text-[#262624] truncate mt-0.5">
                Auction workflows wired to React Native client.
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onOpenModal("ecommerce")}
            className={`ios-notif ${
              shownCards[1] ? "shown" : ""
            } w-full text-left rounded-[20px] px-4 py-3.5 flex items-center gap-3.5 cursor-pointer`}
          >
            <div className="w-10 h-10 rounded-[11px] bg-white text-sky-600 flex items-center justify-center shrink-0 shadow-sm">
              <Server className="w-5 h-5 fill-sky-500/20" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[14px] font-semibold text-[#171717] truncate">
                  Spring Boot E-Commerce
                </span>
                <span className="text-[12px] text-neutral-600/80 shrink-0">
                  9:04 AM
                </span>
              </div>
              <p className="text-[13.5px] text-[#262624] truncate mt-0.5">
                Layered Controller, Service &amp; JPA CRUD endpoints.
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onOpenModal("edna")}
            className={`ios-notif ${
              shownCards[2] ? "shown" : ""
            } w-full text-left rounded-[20px] px-4 py-3.5 flex items-center gap-3.5 cursor-pointer`}
          >
            <div className="w-10 h-10 rounded-[11px] bg-white text-amber-600 flex items-center justify-center shrink-0 shadow-sm">
              <Sparkles className="w-5 h-5 fill-amber-500/20" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[14px] font-semibold text-[#171717] truncate">
                  E-DNA Analysis is live
                </span>
                <span className="text-[12px] text-neutral-600/80 shrink-0">
                  9:20 AM
                </span>
              </div>
              <p className="text-[13.5px] text-[#262624] truncate mt-0.5">
                Full-stack sequence analysis with LLM integration.
              </p>
            </div>
          </button>
        </div>
      </div>

      {/* Bottom-Center Frosted Scroll Cue Pill (Flush near bottom of full-screen 100svh hero) */}
      <div className="enter-pill absolute bottom-5 sm:bottom-6 left-1/2 -translate-x-1/2 z-30 w-max max-w-[92vw]">
        <a
          href="#workspace"
          className="bottom-pill inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full text-[13.5px] sm:text-[14px] font-medium tracking-[-0.01em]"
        >
          <span className="relative flex items-center justify-center h-4 w-4 rounded-full bg-emerald-500/20 shrink-0">
            <span className="animate-ping absolute inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span>See 3 core builds Brajin is shipping</span>
          <ArrowDown className="w-3.5 h-3.5 text-neutral-700 shrink-0" />
        </a>
      </div>
    </section>
  );
}
