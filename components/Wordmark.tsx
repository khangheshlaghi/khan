"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { LiveRing } from "./LiveRing";

// Glyphs are drawn as 24u monoline strokes on a 100u x-height grid.
const STROKE = 24;
const GAP = 16;
const W = 100;
const X = { s: 0, a: W + GAP, e1: 2 * (W + GAP), e2: 3 * (W + GAP), d: 4 * (W + GAP) };
const VB = { x: 0, y: -72, w: 5 * W + 4 * GAP, h: 174 };
const RING_PAD = 30;

const glyph = {
  s: (x: number) => `M${x + 100} 12H${x + 31}A19 19 0 0 0 ${x + 31} 50H${x + 69}A19 19 0 0 1 ${x + 69} 88H${x}`,
  e: (x: number) => `M${x + 12} 50H${x + 88}A38 38 0 1 0 ${x + 76.87} 76.87`,
  bowl: (x: number) => `M${x + 88} 50A38 38 0 1 0 ${x + 12} 50A38 38 0 1 0 ${x + 88} 50Z`,
  stem: (x: number, top: number) => `M${x + 88} ${top}V100`,
};

const GLITCH_MS = 460;
const SWAP_MS = 210;
const FLASH_MS = 1000;

type Mode = "word" | "a";

function Glyphs({ show }: { show: Mode | "both" }) {
  const word = show === "word" || show === "both";
  const a = show === "a" || show === "both";
  return (
    <>
      <g opacity={word ? 1 : 0}>
        <g className="wm-rise" data-rise="0">
          <path d={glyph.s(X.s)} />
        </g>
        <g className="wm-rise" data-rise="2">
          <path d={glyph.e(X.e1)} />
        </g>
        <g className="wm-rise" data-rise="3">
          <path d={glyph.e(X.e2)} />
        </g>
        <g className="wm-rise" data-rise="4">
          <path d={glyph.bowl(X.d)} />
          <path d={glyph.stem(X.d, -70)} />
        </g>
      </g>
      <g opacity={a ? 1 : 0}>
        <path d={glyph.bowl(X.a)} />
        <path d={glyph.stem(X.a, 0)} />
      </g>
    </>
  );
}

function Svg({ show, className, clipId }: { show: Mode | "both"; className?: string; clipId: string }) {
  return (
    <svg
      className={className}
      viewBox={`${VB.x} ${VB.y} ${VB.w} ${VB.h}`}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <clipPath id={clipId}>
          <rect x={VB.x - 20} y={VB.y} width={VB.w + 40} height={VB.h} />
        </clipPath>
      </defs>
      <g className="wm-layer" strokeWidth={STROKE} clipPath={`url(#${clipId})`}>
        <Glyphs show={show} />
      </g>
    </svg>
  );
}

export function Wordmark() {
  const [mode, setMode] = useState<Mode>("word");
  const [glitch, setGlitch] = useState(false);
  const [webgl, setWebgl] = useState(true);
  const rootRef = useRef<HTMLDivElement>(null);
  const busy = useRef(false);
  const current = useRef<Mode>("word");
  const wanted = useRef<Mode>("word");
  const flashTimer = useRef<number | undefined>(undefined);
  const noWebgl = useCallback(() => setWebgl(false), []);

  const run = useCallback(function step() {
    if (busy.current || wanted.current === current.current) return;
    busy.current = true;
    setGlitch(true);
    const next = wanted.current;
    window.setTimeout(() => {
      current.current = next;
      setMode(next);
    }, SWAP_MS);
    window.setTimeout(() => {
      setGlitch(false);
      busy.current = false;
      step();
    }, GLITCH_MS);
  }, []);

  const go = useCallback(
    (m: Mode) => {
      wanted.current = m;
      run();
    },
    [run],
  );

  const flash = useCallback(() => {
    if (wanted.current === "a") return;
    go("a");
    window.clearTimeout(flashTimer.current);
    flashTimer.current = window.setTimeout(() => go("word"), FLASH_MS);
  }, [go]);

  useEffect(() => {
    const touchOnly = window.matchMedia("(hover: none)");
    let idle = true;
    let idleTimer: number | undefined;
    const onScroll = () => {
      if (!touchOnly.matches) return;
      const r = rootRef.current?.getBoundingClientRect();
      const onScreen = r && r.bottom > 0 && r.top < window.innerHeight;
      if (idle && onScreen) flash();
      idle = false;
      window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => (idle = true), 700);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(idleTimer);
      window.clearTimeout(flashTimer.current);
    };
  }, [flash]);

  const ring = {
    left: `${((X.a - RING_PAD - VB.x) / VB.w) * 100}%`,
    top: `${((0 - RING_PAD - VB.y) / VB.h) * 100}%`,
    width: `${((W + RING_PAD * 2) / VB.w) * 100}%`,
    height: `${((W + RING_PAD * 2) / VB.h) * 100}%`,
  };

  return (
    <div
      ref={rootRef}
      className={`wm${glitch ? " glitch" : ""}`}
      role="img"
      aria-label="saeed"
      onPointerEnter={(e) => e.pointerType === "mouse" && go("a")}
      onPointerLeave={(e) => e.pointerType === "mouse" && go("word")}
      onPointerDown={(e) => e.pointerType !== "mouse" && flash()}
    >
      <Svg className="wm-main" show={mode} clipId="wm-clip-main" />
      {!webgl && mode === "word" ? (
        <svg className="wm-ghost" style={{ opacity: 1 }} viewBox={`${VB.x} ${VB.y} ${VB.w} ${VB.h}`} aria-hidden="true">
          <circle cx={X.a + 50} cy={50} r={11} fill="var(--ink)" />
        </svg>
      ) : null}
      <div
        className="wm-ring"
        data-ring
        style={{ ...ring, opacity: mode === "word" && webgl ? (glitch ? 0.5 : 1) : 0 }}
      >
        {webgl ? <LiveRing onUnsupported={noWebgl} /> : null}
      </div>
      <Svg className="wm-ghost" show="both" clipId="wm-clip-b" />
      <Svg className="wm-ghost red" show="both" clipId="wm-clip-r" />
    </div>
  );
}
