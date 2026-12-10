"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

const EXPO = "expo.out";
const MIN_LOADER_MS = 1400;

export function lockScroll(locked: boolean) {
  window.dispatchEvent(new CustomEvent("saeed:lock", { detail: locked }));
}

function whenAssetsReady(root: HTMLElement, onProgress: (p: number) => void) {
  const imgs = Array.from(root.querySelectorAll<HTMLImageElement>("[data-preload] img"));
  const tasks: Promise<unknown>[] = [
    document.fonts.ready,
    ...imgs.map((img) => (img.complete ? Promise.resolve() : img.decode().catch(() => undefined))),
  ];
  let done = 0;
  tasks.forEach((t) => t.then(() => onProgress(++done / tasks.length)));
  return Promise.all(tasks);
}

export function MotionRoot({ playIntro = true }: { playIntro?: boolean }) {
  const loaderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const html = document.documentElement;
    const motion = html.classList.contains("motion");
    gsap.registerPlugin(ScrollTrigger);

    let lenis: Lenis | null = null;
    const tick = (time: number) => lenis?.raf(time * 1000);
    if (motion) {
      history.scrollRestoration = "manual";
      window.scrollTo(0, 0);
      lenis = new Lenis({ lerp: 0.09, anchors: { offset: 0 } });
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    const onLock = (e: Event) => {
      const locked = (e as CustomEvent<boolean>).detail;
      if (locked) lenis?.stop();
      else lenis?.start();
      html.style.overflow = locked ? "hidden" : "";
    };
    window.addEventListener("saeed:lock", onLock);

    const ctx = gsap.context(() => {});
    let cancelled = false;

    const setupScroll = () => {
      ctx.add(() => {
        gsap.utils.toArray<HTMLElement>("[data-split]").forEach((el) => {
          if (el.closest(".hero")) return;
          gsap.to(el.querySelectorAll(".w > span"), {
            y: 0,
            duration: 1.1,
            ease: EXPO,
            stagger: 0.012,
            scrollTrigger: { trigger: el, start: "top 92%", once: true },
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-media]").forEach((el) => {
          if (el.closest(".hero")) return;
          gsap.to(el, {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.5,
            ease: EXPO,
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
          gsap.fromTo(
            el,
            { yPercent: -5 },
            {
              yPercent: 5,
              ease: "none",
              scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
            },
          );
        });

        gsap.utils.toArray<HTMLElement>("[data-fade]").forEach((el) => {
          gsap.fromTo(
            el,
            { opacity: 0, y: 24 },
            {
              opacity: 1,
              y: 0,
              duration: 1.2,
              ease: EXPO,
              scrollTrigger: { trigger: el, start: "top 92%", once: true },
            },
          );
        });

        gsap.utils.toArray<HTMLElement>(".work-row").forEach((el) => {
          ScrollTrigger.create({ trigger: el, start: "top 92%", once: true, onEnter: () => el.classList.add("in") });
        });

        gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
          const raw = el.dataset.count ?? "";
          const target = parseInt(raw, 10);
          const suffix = raw.replace(/^\d+/, "");
          const state = { v: 0 };
          el.textContent = `0${suffix}`;
          gsap.to(state, {
            v: target,
            duration: 1.6,
            ease: "power3.out",
            onUpdate: () => (el.textContent = `${Math.round(state.v)}${suffix}`),
            scrollTrigger: { trigger: el, start: "top 92%", once: true },
          });
        });

        const lab = document.querySelector("#lab");
        if (lab) {
          ScrollTrigger.create({
            trigger: lab,
            start: "top 55%",
            end: "bottom 80%",
            onToggle: (self) => html.classList.toggle("is-night", self.isActive),
          });
        }
      });
      ScrollTrigger.refresh();
    };

    const intro = () => {
      const loader = loaderRef.current;
      const rise = gsap.utils.toArray<SVGGElement>(".wm [data-rise]");
      ctx.add(() => {
        gsap.set(rise, { y: 190 });
        gsap.set(".wm", { visibility: "visible" });

        const tl = gsap.timeline({ defaults: { ease: EXPO } });
        tl.to(".loader-count span", { yPercent: -110, duration: 0.6, ease: "power3.in" })
          .to(loader, { clipPath: "inset(0% 0% 100% 0%)", duration: 1.1, ease: "expo.inOut" }, "-=0.1")
          .set(loader, { display: "none" })
          .to(rise, { y: 0, duration: 1.5, stagger: 0.07 }, 0.75)
          .to("[data-nav]", { opacity: 1, y: 0, duration: 1, stagger: 0.05 }, 0.9)
          .to(".hero [data-split] .w > span", { y: 0, duration: 1.1, stagger: 0.012 }, 1.1)
          .to(".hero [data-media]", { clipPath: "inset(0% 0% 0% 0%)", duration: 1.6 }, 1.0);
      });
    };

    if (!motion) {
      return () => {
        window.removeEventListener("saeed:lock", onLock);
      };
    }

    if (!playIntro) {
      setupScroll();
      return () => {
        cancelled = true;
        ctx.revert();
        gsap.ticker.remove(tick);
        lenis?.destroy();
        window.removeEventListener("saeed:lock", onLock);
        html.classList.remove("is-night");
      };
    }

    gsap.set("[data-nav]", { opacity: 0, y: 12 });
    const count = { v: 0 };
    const countEl = loaderRef.current?.querySelector("span");
    const bar = loaderRef.current?.querySelector<HTMLElement>(".loader-bar");
    let progress = 0;
    const counter = gsap.to(count, {
      v: 100,
      duration: MIN_LOADER_MS / 1000,
      ease: "power2.inOut",
      paused: true,
      onUpdate: () => {
        const v = Math.round(Math.min(count.v, progress * 100));
        if (countEl) countEl.textContent = String(v);
        if (bar) bar.style.transform = `scaleX(${v / 100})`;
      },
    });
    counter.play();
    lenis?.stop();

    const minDelay = new Promise((r) => setTimeout(r, MIN_LOADER_MS));
    whenAssetsReady(document.body, (p) => (progress = p))
      .then(() => minDelay)
      .then(() => {
        if (cancelled) return;
        progress = 1;
        counter.progress(1);
        lenis?.start();
        intro();
        setupScroll();
      });

    return () => {
      cancelled = true;
      ctx.revert();
      counter.kill();
      gsap.ticker.remove(tick);
      lenis?.destroy();
      window.removeEventListener("saeed:lock", onLock);
      html.classList.remove("is-night");
    };
  }, [playIntro]);

  if (!playIntro) return null;

  return (
    <div ref={loaderRef} className="loader" aria-hidden="true">
      <div className="loader-count">
        <span>0</span>
      </div>
      <div className="loader-bar" />
    </div>
  );
}
