"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { contactOptions, site } from "@/content/site";
import { lockScroll } from "./MotionRoot";

export function Contact() {
  const [open, setOpen] = useState(false);
  const firstField = useRef<HTMLInputElement>(null);

  useEffect(() => {
    lockScroll(open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    const t = window.setTimeout(() => firstField.current?.focus({ preventScroll: true }), 700);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.clearTimeout(t);
    };
  }, [open]);

  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const services = data.getAll("services").join(", ") || "—";
    const name = String(data.get("name") || "");
    const lines = [
      `Hi Saeed,`,
      ``,
      String(data.get("details") || ""),
      ``,
      `Services: ${services}`,
      `Timeline: ${data.get("timeline") || "—"}`,
      ``,
      `${name}`,
      `${data.get("email") || ""}`,
    ];
    const subject = `New project${name ? ` — ${name}` : ""}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
  };

  return (
    <section id="contact" className="contact wrap section-pt">
      <div className="section-head">
        <h2 className="slash">contact</h2>
      </div>
      <h3 className="contact-big" data-fade>
        Let&apos;s make it <em>loud</em>,
        <br />
        or beautifully quiet.
      </h3>
      <div className="contact-row">
        <div className="txt-s" data-fade>
          <a className="li" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          <br />
          <a className="li" href={site.telegram} target="_blank" rel="noopener noreferrer">
            t.me/saeedkhanqeshlaqi
          </a>
        </div>
        <div data-fade>
          <button className="btn-line" type="button" onClick={() => setOpen(true)}>
            Start a project <span className="arrow">→</span>
          </button>
        </div>
      </div>

      <div className={`sheet${open ? " open" : ""}`} inert={!open} data-lenis-prevent>
        <div className="sheet-bg" onClick={() => setOpen(false)} />
        <div className="sheet-panel" role="dialog" aria-modal="true" aria-label="Start a project">
          <button className="sheet-close" type="button" aria-label="Close" onClick={() => setOpen(false)} tabIndex={open ? 0 : -1} />
          <h3 className="sheet-title">
            Let&apos;s
            <br />
            collaborate!
          </h3>
          <form className="form" onSubmit={send}>
            <div className="form-row">
              <span className="n">01</span>
              <span className="q">What can I do for you?</span>
              <div className="a">
                {contactOptions.services.map((s) => (
                  <label key={s} className="pill">
                    <input type="checkbox" name="services" value={s} tabIndex={open ? 0 : -1} />
                    <span>{s}</span>
                  </label>
                ))}
              </div>
            </div>
            <div className="form-row">
              <span className="n">02</span>
              <label className="q" htmlFor="c-name">
                Your name
              </label>
              <div className="a">
                <input ref={firstField} id="c-name" className="field" name="name" autoComplete="name" required tabIndex={open ? 0 : -1} />
              </div>
            </div>
            <div className="form-row">
              <span className="n">03</span>
              <label className="q" htmlFor="c-email">
                Your email
              </label>
              <div className="a">
                <input id="c-email" className="field" name="email" type="email" autoComplete="email" required tabIndex={open ? 0 : -1} />
              </div>
            </div>
            <div className="form-row">
              <span className="n">04</span>
              <label className="q" htmlFor="c-details">
                Project details
              </label>
              <div className="a">
                <textarea id="c-details" className="field" name="details" rows={5} placeholder="The idea, the goal, the vibe" tabIndex={open ? 0 : -1} />
              </div>
            </div>
            <div className="form-row">
              <span className="n">05</span>
              <span className="q">When would you like to start?</span>
              <div className="a">
                {contactOptions.timeline.map((t) => (
                  <label key={t} className="pill">
                    <input type="radio" name="timeline" value={t} tabIndex={open ? 0 : -1} />
                    <span>{t}</span>
                  </label>
                ))}
              </div>
            </div>
            <div className="form-send">
              <button className="btn-line" type="submit" tabIndex={open ? 0 : -1}>
                Send request <span className="arrow">→</span>
              </button>
              <span className="txt-xs" style={{ opacity: 0.5 }}>
                Opens your mail app, addressed to {site.email}
              </span>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
