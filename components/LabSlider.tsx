"use client";

import { useEffect, useRef } from "react";
import { lab } from "@/content/site";
import { Duo } from "./Duo";

export function LabSlider() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const track = trackRef.current;
    if (!wrap || !track) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let max = 0;
    const measure = () => {
      max = Math.max(0, track.scrollWidth - wrap.clientWidth);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(wrap);
    ro.observe(track);

    let drag = 0;
    let current = 0;
    let velocity = 0;
    let down = false;
    let moved = 0;
    let startX = 0;
    let startDrag = 0;
    let lastX = 0;

    const scrollPart = () => {
      if (reduced) return 0;
      const r = wrap.getBoundingClientRect();
      const p = 1 - (r.top + r.height) / (window.innerHeight + r.height);
      return Math.min(1, Math.max(0, p)) * max * 0.6;
    };

    const onDown = (e: PointerEvent) => {
      down = true;
      moved = 0;
      startX = lastX = e.clientX;
      startDrag = drag;
      velocity = 0;
      wrap.classList.add("dragging");
    };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      moved = Math.max(moved, Math.abs(e.clientX - startX));
      velocity = e.clientX - lastX;
      lastX = e.clientX;
      drag = startDrag - (e.clientX - startX);
    };
    const onUp = () => {
      if (!down) return;
      down = false;
      wrap.classList.remove("dragging");
    };
    const onClick = (e: MouseEvent) => {
      if (moved > 6) {
        e.preventDefault();
        e.stopPropagation();
      }
    };

    wrap.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    wrap.addEventListener("click", onClick, true);

    let raf = 0;
    const frame = () => {
      raf = requestAnimationFrame(frame);
      if (!down && Math.abs(velocity) > 0.1) {
        drag -= velocity;
        velocity *= 0.92;
      }
      const base = scrollPart();
      drag = Math.min(max - base, Math.max(-base, drag));
      const target = base + drag;
      current += (target - current) * (reduced ? 1 : 0.12);
      track.style.transform = `translate3d(${-current}px,0,0)`;
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      wrap.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      wrap.removeEventListener("click", onClick, true);
    };
  }, []);

  return (
    <div ref={wrapRef} className="lab-track-wrap" style={{ touchAction: "pan-y" }}>
      <div ref={trackRef} className="lab-track">
        {lab.items.map((item) => (
          <a
            key={item.label}
            className="lab-card"
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            draggable={false}
          >
            <div className="media">
              <Duo src={item.image} alt={item.label} />
            </div>
            <div className="cap">
              <span>{item.label}</span>
              <span>{item.note}</span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
