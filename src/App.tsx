import React, { useState, useEffect, useRef, useCallback } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import NavControls from "./components/NavControls";
import {
  Slide01Title, Slide02Problem, Slide03Goals, Slide04Stack,
  Slide05Arch, Slide06Demo, Slide07Code, Slide08Launch,
  Slide09Conclusion, Slide10Thanks,
} from "./slides";

gsap.registerPlugin(ScrollTrigger);

type Preset = "slide-up" | "glitch" | "zoom-rotate" | "warp" | "curtain";
const PRESETS: Preset[] = ["slide-up", "glitch", "zoom-rotate", "warp", "curtain"];
const getPreset = (i: number): Preset => PRESETS[i % PRESETS.length];

function leaveSlide(el: HTMLElement, p: Preset): gsap.core.Timeline {
  const tl = gsap.timeline({ defaults: { ease: "power3.inOut" } });
  if (p === "slide-up")      tl.to(el, { y: "-100vh", opacity: 0, duration: 0.65, ease: "expo.inOut" });
  else if (p === "glitch")   tl.to(el, { x: "+=8", skewX: 3, duration: 0.06, repeat: 4, yoyo: true }).to(el, { opacity: 0, duration: 0.25, ease: "power2.in" });
  else if (p === "zoom-rotate") tl.to(el, { scale: 0.7, rotate: -4, opacity: 0, duration: 0.55, ease: "back.in(1.5)" });
  else if (p === "warp")     tl.to(el, { scaleX: 1.3, scaleY: 0, opacity: 0, duration: 0.5, ease: "expo.in" });
  else if (p === "curtain")  tl.to(el, { clipPath: "inset(0 0 100% 0)", opacity: 0.8, duration: 0.55, ease: "expo.inOut" });
  return tl;
}

function enterSlide(el: HTMLElement, p: Preset): gsap.core.Timeline {
  const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
  if (p === "slide-up")      { gsap.set(el, { y: "100vh", opacity: 0 }); tl.to(el, { y: 0, opacity: 1, duration: 0.65, ease: "expo.out" }); }
  else if (p === "glitch")   { gsap.set(el, { opacity: 0, x: 20 }); tl.to(el, { opacity: 1, x: 0, duration: 0.3 }).to(el, { x: "+=6", skewX: -2, duration: 0.05, repeat: 3, yoyo: true }); }
  else if (p === "zoom-rotate") { gsap.set(el, { scale: 1.25, rotate: 5, opacity: 0 }); tl.to(el, { scale: 1, rotate: 0, opacity: 1, duration: 0.65, ease: "back.out(1.4)" }); }
  else if (p === "warp")     { gsap.set(el, { scaleX: 0, scaleY: 1.4, opacity: 0 }); tl.to(el, { scaleX: 1, scaleY: 1, opacity: 1, duration: 0.6, ease: "expo.out" }); }
  else if (p === "curtain")  { gsap.set(el, { clipPath: "inset(0 100% 0 0)", opacity: 1 }); tl.to(el, { clipPath: "inset(0 0% 0 0)", duration: 0.6, ease: "expo.out" }); }
  return tl;
}

function revealContent(el: HTMLElement) {
  const items = el.querySelectorAll<HTMLElement>(".reveal");
  gsap.fromTo(items, { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55, stagger: 0.09, ease: "power3.out", delay: 0.1 });
}

const SLIDES = [
  Slide01Title, Slide02Problem, Slide03Goals, Slide04Stack,
  Slide05Arch, Slide06Demo, Slide07Code, Slide08Launch,
  Slide09Conclusion, Slide10Thanks,
];

const App: React.FC = () => {
  const [current, setCurrent] = useState(1);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const slidesRef = useRef<(HTMLDivElement | null)[]>([]);
  const prevRef = useRef(1);

  useEffect(() => {
    slidesRef.current.forEach((el, i) => {
      if (!el) return;
      if (i === 0) { gsap.set(el, { opacity: 1, zIndex: 1, pointerEvents: "all", y: 0, scale: 1, rotate: 0, skewX: 0, scaleX: 1, scaleY: 1 }); revealContent(el); }
      else gsap.set(el, { opacity: 0, zIndex: 0, pointerEvents: "none" });
    });
  }, []);

  const goTo = useCallback((next: number) => {
    if (isTransitioning || next === current) return;
    setIsTransitioning(true);
    const prevIdx = prevRef.current - 1, nextIdx = next - 1;
    const prevEl = slidesRef.current[prevIdx], nextEl = slidesRef.current[nextIdx];
    if (!prevEl || !nextEl) { setIsTransitioning(false); return; }
    gsap.set(nextEl, { opacity: 0, zIndex: 0, pointerEvents: "none" });
    gsap.timeline({
      onStart: () => gsap.set(prevEl, { zIndex: 1, pointerEvents: "none" }),
      onComplete: () => {
        gsap.set(prevEl, { opacity: 0, zIndex: 0, pointerEvents: "none" });
        gsap.set(nextEl, { zIndex: 1, pointerEvents: "all" });
        revealContent(nextEl);
        prevRef.current = next; setCurrent(next); setIsTransitioning(false);
      },
    }).add(leaveSlide(prevEl, getPreset(prevIdx)), 0).add(enterSlide(nextEl, getPreset(nextIdx)), "-=0.25");
  }, [isTransitioning, current]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " ") { e.preventDefault(); goTo(Math.min(current + 1, SLIDES.length)); }
      if (e.key === "ArrowLeft") { e.preventDefault(); goTo(Math.max(current - 1, 1)); }
    };
    let lastWheel = 0;
    const onWheel = (e: WheelEvent) => {
      const now = Date.now(); if (now - lastWheel < 900) return; lastWheel = now;
      if (e.deltaY > 0) goTo(Math.min(current + 1, SLIDES.length)); else goTo(Math.max(current - 1, 1));
    };
    window.addEventListener("keydown", onKey); window.addEventListener("wheel", onWheel, { passive: true });
    return () => { window.removeEventListener("keydown", onKey); window.removeEventListener("wheel", onWheel); };
  }, [current, goTo]);

  useEffect(() => {
    let touchX = 0;
    const onStart = (e: TouchEvent) => { touchX = e.touches[0].clientX; };
    const onEnd = (e: TouchEvent) => {
      const diff = touchX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 50) goTo(diff > 0 ? Math.min(current + 1, SLIDES.length) : Math.max(current - 1, 1));
    };
    window.addEventListener("touchstart", onStart); window.addEventListener("touchend", onEnd);
    return () => { window.removeEventListener("touchstart", onStart); window.removeEventListener("touchend", onEnd); };
  }, [current, goTo]);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const el = document.querySelector<HTMLDivElement>(".mouse-spotlight");
      if (el) el.style.background = `radial-gradient(600px circle at ${e.clientX}px ${e.clientY}px, rgba(124,92,252,0.07), transparent 40%)`;
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  const slide: React.CSSProperties = {
    position: "absolute", top: 0, left: 0, width: "100%", height: "100%",
    background: "var(--bg)", display: "flex", alignItems: "center",
    justifyContent: "center", overflow: "hidden",
  };
  const noise: React.CSSProperties = {
    position: "absolute", inset: 0, zIndex: 1, pointerEvents: "none",
    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.7' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E")`,
    opacity: 0.04, mixBlendMode: "overlay" as React.CSSProperties["mixBlendMode"],
  };
  const vignette: React.CSSProperties = {
    position: "absolute", inset: 0, zIndex: 1, pointerEvents: "none",
    background: "radial-gradient(ellipse at center, transparent 48%, rgba(0,0,0,0.55) 100%)",
  };

  return (
    <>
      <div className="mouse-spotlight" style={{ position: "fixed", inset: 0, zIndex: 99, pointerEvents: "none" }} />
      <div style={{ position: "relative", width: "100vw", height: "100vh", overflow: "hidden" }}>
        {SLIDES.map((SlideComp, i) => (
          <div key={i} ref={(el) => { slidesRef.current[i] = el; }} style={slide}>
            <div style={noise} />
            <div style={vignette} />
            <SlideComp />
          </div>
        ))}
      </div>
      <NavControls current={current} total={SLIDES.length}
        onPrev={() => goTo(Math.max(current - 1, 1))}
        onNext={() => goTo(Math.min(current + 1, SLIDES.length))}
        onGoto={goTo}
      />
    </>
  );
};
export default App;
