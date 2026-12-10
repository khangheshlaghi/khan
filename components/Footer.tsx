import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="footer wrap">
      <div>©saeed 2026</div>
      <div className="fa" dir="rtl" style={{ textAlign: "left" }}>
        ساخته‌شده در تهران
      </div>
      <div>
        {site.nav.map((item) => (
          <a key={item.href} className="li slash" href={item.href}>
            {item.label}
          </a>
        ))}
      </div>
      <div>
        {site.socials.map((s) => (
          <a key={s.href} className="li" href={s.href} target="_blank" rel="noopener noreferrer">
            {s.label}
          </a>
        ))}
      </div>
      <div>
        <a className="li" href="/#top">
          back to top ↑
        </a>
      </div>
    </footer>
  );
}
