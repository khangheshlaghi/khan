/* eslint-disable @next/next/no-img-element */
import { about, services, stats } from "@/content/site";
import { Split } from "./Split";

export function About() {
  return (
    <section id="about" className="wrap section-pt">
      <div className="section-head">
        <h2 className="slash">about</h2>
        <Split as="p" text={about.lead} />
      </div>
      <div className="about-body">
        <div className="about-photo" data-media>
          <img src="/media/saeed-portrait.jpg" alt="Portrait of Saeed Khanqeshlaqi" loading="lazy" data-parallax />
        </div>
        <div className="about-side">
          <div data-fade>
            <h4>Services:</h4>
            <ul>
              {services.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
          <div data-fade>
            <h4>Stats:</h4>
            <ul>
              {stats.map((s) => (
                <li key={s.label} className="stat">
                  <span>{s.label}</span>
                  <b data-count={s.value}>{s.value}</b>
                </li>
              ))}
            </ul>
          </div>
          <div className="about-text" data-fade>
            <p>{about.body}</p>
            <p className="fa" dir="rtl" style={{ opacity: 0.55 }}>
              سعید محمدی خانقشلاقی — زگوند
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
