"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useState } from "react";
import { lockScroll } from "./MotionRoot";

export function Showreel() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    lockScroll(open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <div className="reel" data-media data-preload>
        <img src="/media/saeed-dj.jpg" alt="Saeed behind the decks" data-parallax />
        <button className="reel-cta" type="button" onClick={() => setOpen(true)}>
          <span className="reel-play">
            <i />
            <svg viewBox="0 0 10 12" aria-hidden="true">
              <path d="M0 0l10 6-10 6z" />
            </svg>
          </span>
          <span>
            Watch Showreel
            <small>2006—26</small>
          </span>
        </button>
      </div>

      <div className={`reel-overlay${open ? " open" : ""}`} role="dialog" aria-modal="true" inert={!open} aria-label="Showreel">
        <div className="txt-s spaced">/ s h o w r e e l</div>
        <h3>In the edit room.</h3>
        <p className="txt-s" style={{ maxWidth: 420, textAlign: "center", opacity: 0.6, margin: 0 }}>
          Sound and image from twenty years of work are being cut together. Until then, put the radio on.
        </p>
        <div style={{ display: "flex", gap: "2rem" }}>
          <a className="li txt-s" href="https://www.zegond.com/radio" target="_blank" rel="noopener noreferrer">
            zegond radio ↗
          </a>
          <button className="li txt-s" type="button" onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>
            close
          </button>
        </div>
      </div>
    </>
  );
}
