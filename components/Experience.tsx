import { experience, learnings } from "@/content/site";
import { Split } from "./Split";

export function Experience() {
  return (
    <section id="experience" className="wrap section-pt">
      <div className="section-head">
        <h2 className="slash">experience</h2>
        <Split as="p" text="Studios, brands and labs I have shaped from the inside since 2006." />
      </div>
      <ul className="xp-list">
        {experience.map((x) => {
          const Row = x.href ? "a" : "div";
          return (
            <li key={x.company + x.period} data-fade>
              <Row
                className="xp-row"
                {...(x.href ? { href: x.href, target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                <span>{x.period}</span>
                <span>{x.role}</span>
                <span>{x.company}</span>
                <span className="txt-s">{x.place}</span>
              </Row>
            </li>
          );
        })}
      </ul>
      <div className="learn">
        <h4>Learnings:</h4>
        <ul className="txt-s">
          {learnings.map((l) => (
            <li key={l.title} data-fade>
              <b>
                {l.year} — {l.title}
              </b>
              <span style={{ opacity: 0.55 }}>{l.by}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
