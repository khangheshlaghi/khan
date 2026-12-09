import { lab } from "@/content/site";
import { LabSlider } from "./LabSlider";
import { Split } from "./Split";

function Stencil() {
  return (
    <svg className="stencil" viewBox="0 0 1000 196" role="img" aria-label="ZEGOND">
      <defs>
        <mask id="stencil-cut">
          <rect width="1000" height="196" fill="#fff" />
          <rect y="96" width="1000" height="9" fill="#000" />
        </mask>
      </defs>
      <text
        x="0"
        y="192"
        textLength="1000"
        lengthAdjust="spacingAndGlyphs"
        mask="url(#stencil-cut)"
        style={{ fontSize: 262, fontWeight: 800, letterSpacing: 0 }}
      >
        ZEGOND
      </text>
    </svg>
  );
}

export function Lab() {
  return (
    <section id="lab" className="lab wrap section-pt theme-ink">
      <div className="section-head">
        <h2 className="slash">lab</h2>
        <Split as="p" text={lab.lead} />
        <a className="meta txt-s li" href="https://www.zegond.com" target="_blank" rel="noopener noreferrer">
          zegond.com ↗
        </a>
      </div>
      <LabSlider />
      <div className="lab-hint txt-s">
        <span className="spaced">d r a g</span>
        <span className="fa" dir="rtl">
          تب رو نبند؛ موسیقی رو پخش کن
        </span>
      </div>
      <Stencil />
    </section>
  );
}
