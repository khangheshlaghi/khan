import { projects } from "@/content/site";
import { Duo } from "./Duo";
import { Split } from "./Split";

export function WorkList() {
  return (
    <section id="work" className="wrap section-pt">
      <div className="section-head">
        <h2 className="slash">work</h2>
        <Split
          as="p"
          text="Identities, posters, platforms and nights. A selection of things I imagined, designed, built or played."
        />
        <div className="meta txt-s">({String(projects.length).padStart(2, "0")})</div>
      </div>
      <ul className="work-list">
        {projects.map((p, i) => {
          return (
            <li key={p.slug}>
              <a className="work-row" href={`/work/${p.slug}`}>
                <div className="work-no">{String(i + 1).padStart(2, "0")}</div>
                <div className="work-info">
                  <div className="work-role">{p.role}</div>
                  <div className="work-tags">
                    {p.tags.map((t) => (
                      <div key={t}>{t}</div>
                    ))}
                  </div>
                </div>
                <div className="work-name">
                  <h3>{p.name}</h3>
                  <div className="txt-s">{p.category}</div>
                  <div className="txt-s">{p.year}</div>
                </div>
                <div className="work-thumb" data-media>
                  <Duo src={p.image} alt={p.name} />
                </div>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
