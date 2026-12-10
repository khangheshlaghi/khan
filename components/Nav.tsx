import { site } from "@/content/site";
import { Clock } from "./Clock";

export function Nav() {
  return (
    <nav className="nav" aria-label="Main">
      <div data-nav>
        <a className="li" href="/#top">
          saeed®
        </a>
      </div>
      <div data-nav>{site.tagline}</div>
      <div data-nav>
        {site.nav.map((item) => (
          <a key={item.href} className="li slash" href={item.href}>
            {item.label}
          </a>
        ))}
      </div>
      <div data-nav>
        {site.socials.slice(0, 3).map((s) => (
          <a key={s.href} className="li" href={s.href} target="_blank" rel="noopener noreferrer">
            {s.label}
          </a>
        ))}
      </div>
      <div data-nav>
        <div>{site.location}</div>
        <Clock timeZone={site.timezone} />
      </div>
    </nav>
  );
}
