"use client";

import { useEffect, useRef } from "react";
import { Mesh, Program, Renderer, Triangle } from "ogl";

const vertex = /* glsl */ `
  attribute vec2 uv;
  attribute vec2 position;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 0.0, 1.0);
  }
`;

// Box space: the canvas spans 160 wordmark units (1.0 = 80u), centred on
// the empty "a" slot. A pulsing core emits sound-wave rings that fade out
// before they reach the slot edge, so it never reads as a letter "o".
const fragment = /* glsl */ `
  precision highp float;
  uniform float uTime;
  uniform float uPhase;
  uniform float uEnergy;
  uniform float uHover;
  uniform float uPx;
  uniform vec2 uPointer;
  uniform vec3 uInk;
  uniform vec3 uBlue;
  uniform vec3 uRed;
  varying vec2 vUv;

  float disc(float d) {
    return 1.0 - smoothstep(-uPx, uPx, d);
  }

  float scene(vec2 p) {
    float a = atan(p.y, p.x);
    float e = uEnergy;
    float len = length(p);
    vec2 dir = p / max(len, 1e-4);
    float pull = dot(dir, normalize(uPointer + 1e-5)) * 0.03 * uHover;
    float wob = sin(a * 3.0 + uTime * 1.3) * 0.006 + sin(a * 7.0 - uTime * 3.0) * 0.012 * e;

    float beat = pow(0.5 + 0.5 * sin(uPhase * 4.5 * 6.2831853), 6.0);
    float core = disc(len - (0.13 + beat * 0.025 + e * 0.04 + wob + pull));

    float waves = 0.0;
    for (int i = 0; i < 3; i++) {
      float ph = fract(uPhase + float(i) / 3.0);
      float r = 0.2 + ph * 0.42 + wob * (1.0 + ph * 2.0) + pull * ph;
      float w = mix(0.03, 0.008, ph);
      float fade = smoothstep(0.0, 0.08, ph) * (1.0 - smoothstep(0.4, 0.85, ph));
      waves = max(waves, disc(abs(len - r) - w) * fade);
    }
    return max(core, waves);
  }

  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float e = uEnergy;
    vec2 off = vec2(cos(uTime * 0.7), sin(uTime * 0.9)) * (0.004 + e * 0.05);
    float core = scene(p);
    float b = scene(p + off);
    float rd = scene(p - off);

    vec3 col = uInk * core + uBlue * b * (1.0 - core) + uRed * rd * (1.0 - core) * (1.0 - b);
    float alpha = max(core, max(b, rd));
    gl_FragColor = vec4(col, alpha);
  }
`;

const hex = (h: string) => {
  const n = parseInt(h.replace("#", ""), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
};

export function LiveRing({ onUnsupported }: { onUnsupported: () => void }) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let renderer: Renderer;
    try {
      renderer = new Renderer({ alpha: true, premultipliedAlpha: true, antialias: false, dpr: Math.min(window.devicePixelRatio, 2) });
    } catch {
      onUnsupported();
      return;
    }
    const gl = renderer.gl;
    if (!gl) {
      onUnsupported();
      return;
    }
    gl.clearColor(0, 0, 0, 0);
    host.appendChild(gl.canvas);

    const css = getComputedStyle(document.documentElement);
    const color = (name: string, fallback: string) => hex(css.getPropertyValue(name).trim() || fallback);

    const program = new Program(gl, {
      vertex,
      fragment,
      transparent: false,
      uniforms: {
        uTime: { value: 0 },
        uPhase: { value: 0 },
        uEnergy: { value: 0 },
        uHover: { value: 0 },
        uPx: { value: 0.01 },
        uPointer: { value: [0, 0] },
        uInk: { value: color("--ink", "#1a1a1a") },
        uBlue: { value: color("--blue", "#2b3bff") },
        uRed: { value: color("--red", "#e11d48") },
      },
    });
    const mesh = new Mesh(gl, { geometry: new Triangle(gl), program });

    const resize = () => {
      const { width, height } = host.getBoundingClientRect();
      renderer.setSize(width, height);
      program.uniforms.uPx.value = 2 / Math.max(width, 1);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const pointer = { x: 0, y: 0, hover: 0, speed: 0 };
    let lastPX = 0;
    let lastPY = 0;
    const onPointer = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const nx = (e.clientX - cx) / (r.width / 2);
      const ny = -(e.clientY - cy) / (r.height / 2);
      pointer.x = nx;
      pointer.y = ny;
      const dist = Math.hypot(nx, ny);
      pointer.hover = Math.max(0, 1 - Math.max(0, dist - 0.6) / 3);
      pointer.speed = Math.min(1, Math.hypot(e.clientX - lastPX, e.clientY - lastPY) / 80) * pointer.hover;
      lastPX = e.clientX;
      lastPY = e.clientY;
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    let audio = 0;
    const onAudio = (e: Event) => {
      audio = Math.max(0, Math.min(1, (e as CustomEvent<number>).detail ?? 0));
    };
    window.addEventListener("saeed:audio", onAudio);

    let visible = true;
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(host);

    let raf = 0;
    let energy = 0;
    let hover = 0;
    let lastScroll = window.scrollY;
    let phase = 0.25;
    let last = performance.now();
    const t0 = last;

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!visible) return;
      if (!reduced) phase += dt * (0.45 + energy * 1.6);
      program.uniforms.uPhase.value = phase;
      const scrollV = Math.min(1, Math.abs(window.scrollY - lastScroll) / 60);
      lastScroll = window.scrollY;

      const target = Math.max(scrollV, pointer.speed, audio);
      energy += (target - energy) * (target > energy ? 0.25 : 0.04);
      pointer.speed *= 0.9;
      hover += (pointer.hover - hover) * 0.08;

      program.uniforms.uTime.value = reduced ? 0 : (now - t0) / 1000;
      program.uniforms.uEnergy.value = reduced ? 0 : energy;
      program.uniforms.uHover.value = reduced ? 0 : hover;
      program.uniforms.uPointer.value = [pointer.x, pointer.y];
      renderer.render({ scene: mesh });
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("saeed:audio", onAudio);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      gl.canvas.remove();
    };
  }, [onUnsupported]);

  return <div ref={hostRef} style={{ width: "100%", height: "100%" }} />;
}
