/* eslint-disable @next/next/no-img-element */
import type { ReactNode } from "react";
import s from "./zivaryab.module.css";

const media = "/media/jewelry/proto";

const about =
  "این گروه با مجموعه‌ای از محصولات برندهای مطرح چون الیور وبر (Oliver Weber)، کالوین کلاین (Calvin Klein)، سواچ (Swatch)، پیر کاردین (Pierre Cardin)، اسپریت (Esprit)، لوتوس (Lotus) و همچنین دست‌سازه‌های ایرانی چون نادونه کار خود را شروع کرده است.";

/* ---------- glyphs ---------- */

function Logo({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-label="زیور یاب" role="img">
      <rect x="4" y="4" width="56" height="56" fill="#fff" stroke="currentColor" strokeWidth="6" />
      <path
        d="M17 23c7-6 15 4 23-2 3-2 5-3 7-3M45 25 19 41M17 46c2 0 4-1 7-3 8-6 16 4 23-2"
        fill="none"
        stroke="currentColor"
        strokeWidth="5.5"
        strokeLinecap="square"
      />
    </svg>
  );
}

const icons = {
  rings: (
    <>
      <circle cx="9" cy="13" r="5.5" />
      <circle cx="15" cy="13" r="5.5" />
    </>
  ),
  gem: <path d="M6 4h12l4 5-10 12L2 9zM2 9h20M9 4 7 9l5 12 5-12-2-5" />,
  necklace: (
    <>
      <path d="M5 3c0 6 3 9 7 9s7-3 7-9" />
      <path d="M12 12v2" />
      <circle cx="12" cy="17" r="3" />
    </>
  ),
  watch: (
    <>
      <circle cx="12" cy="12" r="5.5" />
      <path d="M9 6.8 9.6 2h4.8l.6 4.8M9 17.2l.6 4.8h4.8l.6-4.8M12 9.5V12l1.8 1.2" />
    </>
  ),
  accessory: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1" />
    </>
  ),
  gift: (
    <>
      <path d="M3.5 8h17v4h-17zM5 12h14v9H5zM12 8v13" />
      <path d="M12 8C9 8 7 4.5 9 3.5S12 6 12 8c0-2 1-5.5 3-4.5s0 4.5-3 4.5" />
    </>
  ),
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="5.5" />
      <path d="m15 15 5 5" />
    </>
  ),
  compare: <path d="M4 8h14l-3-3M20 16H6l3 3" />,
  up: <path d="m6 15 6-6 6 6" />,
};

function Icon({ name, className }: { name: keyof typeof icons; className?: string }) {
  return (
    <svg className={className ?? s.icon} viewBox="0 0 24 24" aria-hidden="true">
      {icons[name]}
    </svg>
  );
}

const social = [
  {
    label: "facebook.com/zivaryab",
    glyph: <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21z" />,
  },
  {
    label: "pinterest.com/zivaryab",
    glyph: <path d="M12 3a9 9 0 0 0-3.3 17.4c-.1-.8-.2-2 0-2.8l1.1-4.6s-.3-.6-.3-1.4c0-1.3.8-2.3 1.7-2.3.8 0 1.2.6 1.2 1.3 0 .8-.5 2-.8 3.1-.2.9.5 1.7 1.4 1.7 1.7 0 3-1.8 3-4.4 0-2.3-1.6-3.9-4-3.9-2.7 0-4.3 2-4.3 4.2 0 .8.3 1.7.7 2.2l.1.3-.3 1.1c0 .2-.2.2-.4.1-1.2-.6-2-2.3-2-3.7 0-3 2.2-5.8 6.3-5.8 3.3 0 5.9 2.4 5.9 5.5 0 3.3-2.1 5.9-4.9 5.9-1 0-1.9-.5-2.2-1.1l-.6 2.3c-.2.8-.8 1.9-1.2 2.6A9 9 0 1 0 12 3z" />,
  },
  {
    label: "instagram.com/zivaryab",
    glyph: (
      <>
        <rect x="4" y="4" width="16" height="16" rx="4.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="12" cy="12" r="3.6" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="16.8" cy="7.2" r="1.1" />
      </>
    ),
  },
  {
    label: "twitter.com/zivaryab",
    glyph: <path d="M21 6.5c-.7.3-1.4.5-2.1.6.8-.5 1.3-1.2 1.6-2-.7.4-1.5.7-2.3.9a3.7 3.7 0 0 0-6.3 3.4A10.5 10.5 0 0 1 4.3 5.5a3.7 3.7 0 0 0 1.1 4.9c-.6 0-1.2-.2-1.7-.5 0 1.8 1.3 3.3 3 3.6-.6.2-1.1.2-1.7.1.5 1.5 1.8 2.5 3.4 2.6A7.4 7.4 0 0 1 3 17.7 10.5 10.5 0 0 0 8.7 19.4c6.8 0 10.6-5.7 10.6-10.6v-.5c.7-.5 1.3-1.1 1.7-1.8z" />,
    accent: true,
  },
];

/* ---------- frame ---------- */

export function BrowserFrame({ url, label, children }: { url: string; label: string; children: ReactNode }) {
  return (
    <div className={s.frame} role="img" aria-label={label}>
      <div className={s.chrome} aria-hidden="true">
        <span />
        <span />
        <span />
        <div className={s.address}>{url}</div>
      </div>
      <div className={s.viewport}>
        <div className={s.stage}>
          <div className={s.site} dir="rtl" lang="fa" aria-hidden="true">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- header ---------- */

const topLinks = ["همکاری با زیوریاب", "مقالات", "درباره زیور یاب", "محبوب‌ترین کالاها", "جدیدترین کالاها"];

const menu: { label: string; icon: keyof typeof icons }[] = [
  { label: "نامزدی", icon: "rings" },
  { label: "طلا و جواهر", icon: "gem" },
  { label: "گردنبند", icon: "necklace" },
  { label: "ساعت", icon: "watch" },
  { label: "اکسسوری", icon: "accessory" },
  { label: "هدیه", icon: "gift" },
];

export function Header({ active = "طلا و جواهر" }: { active?: string }) {
  return (
    <header className={s.header}>
      <div className={s.topbar}>
        <ul className={s.toplinks}>
          {topLinks.map((label) => (
            <li key={label} className={label === "مقالات" ? s.on : undefined}>
              {label}
            </li>
          ))}
        </ul>
        <div className={s.tools}>
          <span>
            <Icon name="search" className={s.toolIcon} />
            جستجو
          </span>
          <span>
            <Icon name="compare" className={s.toolIcon} />
            مقایسه
          </span>
        </div>
        <div className={s.logoBox}>
          <Logo className={s.logo} />
        </div>
      </div>
      <nav className={s.menuBar}>
        <img className={`${s.floral} ${s.floralStart}`} src={`${media}/floral.webp`} alt="" />
        <img className={`${s.floral} ${s.floralEnd}`} src={`${media}/floral.webp`} alt="" />
        <ul className={s.menu}>
          {menu.map((item) => (
            <li key={item.label} className={item.label === active ? s.menuOn : undefined}>
              <Icon name={item.icon} className={s.menuIcon} />
              {item.label}
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

/* ---------- footer ---------- */

const posts = [
  { img: "studs", title: "راهنمای انتخاب گوشواره" },
  { img: "watch", title: "ساعت‌های کلاسیک ۲۰۱۶" },
  { img: "bands", title: "حلقه‌ی ازدواج؛ طلا یا پلاتین؟" },
];

const quick = ["مقالات", "محبوب‌ترین زیورآلات", "همکاری با زیور یاب", "جدیدترین کالاها", "سؤالات متداول", "تماس با ما"];

export function Footer() {
  return (
    <footer className={s.footer}>
      <div className={s.footerMain}>
        <div className={s.fcol}>
          <h4>زیور یاب</h4>
          <p>{about} زیور یاب همیشه از پیشنهادهای شما برای افزودن عنوان‌های تازه استقبال می‌کند.</p>
          <div className={s.contact}>
            <div className={s.contactMarks}>
              <span className={s.up}>
                <Icon name="up" className={s.upIcon} />
              </span>
              <Logo className={s.footLogo} />
            </div>
            <ul>
              <li>تلفن تماس: ۲۲۲۲۲۲۲۲ - ۰۲۱</li>
              <li>ایمیل: info@zivaryab.com</li>
              <li>نشانی: تهران، خیابان الف، کوی الف، شماره ۲۳، واحد ۷</li>
            </ul>
          </div>
        </div>
        <div className={s.fcol}>
          <h4>آخرین مقالات</h4>
          <ul className={s.posts}>
            {posts.map((post) => (
              <li key={post.title}>
                <img src={`${media}/${post.img}.webp`} alt="" loading="lazy" />
                <div>
                  <strong>{post.title}</strong>
                  <span>همچنین دست‌سازه‌های ایرانی چون نادونه کار خود را با زیور یاب شروع کرده‌اند.</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className={s.fcol}>
          <h4>دسترسی سریع</h4>
          <ul className={s.quick}>
            {quick.map((label, i) => (
              <li key={label} className={i === 2 ? s.on : undefined}>
                {label}
              </li>
            ))}
          </ul>
        </div>
        <div className={s.fcol}>
          <h4>شبکه‌های اجتماعی</h4>
          <ul className={s.social}>
            {social.map((item) => (
              <li key={item.label} className={item.accent ? s.on : undefined}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  {item.glyph}
                </svg>
                <span dir="ltr">{item.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className={s.footerBar}>
        <img className={`${s.floral} ${s.floralStart}`} src={`${media}/floral.webp`} alt="" />
        <img className={`${s.floral} ${s.floralEnd}`} src={`${media}/floral.webp`} alt="" />
        طراحی و توسعه سایت با ویسیما © ۲۰۱۶
      </div>
    </footer>
  );
}

/* ---------- homepage ---------- */

function Tile({ img, label, wide }: { img: string; label?: string; wide?: boolean }) {
  return (
    <figure className={wide ? `${s.tile} ${s.tileWide}` : s.tile}>
      <img src={`${media}/${img}.webp`} alt="" loading="lazy" />
      {label ? <figcaption>{label}</figcaption> : null}
    </figure>
  );
}

export function Home() {
  return (
    <>
      <Header />
      <section className={s.hero}>
        <img src={`${media}/hero.webp`} alt="انگشتر طلا با سنگ دودی" />
        <div className={s.heroText}>
          <h2>زیور یاب، دوست متخصص شما</h2>
          <p>{about}</p>
        </div>
        <div className={s.dots} aria-hidden="true">
          <span className={s.on} />
          <span />
          <span />
          <span />
        </div>
      </section>

      <div className={s.page}>
        <section className={s.aboutRow}>
          <figure className={s.framed}>
            <img src={`${media}/earrings.webp`} alt="گوشواره‌ی جواهرنشان" loading="lazy" />
          </figure>
          <div className={s.copy}>
            <h3>درباره زیور یاب</h3>
            <p>{about}</p>
            <span className={s.btnGold}>بیشتر بخوانید</span>
          </div>
          <img className={s.cutout} src={`${media}/pendant.webp`} alt="گردنبند طلا" loading="lazy" />
        </section>

        <section className={s.tiles}>
          <Tile img="ring-wood" label="حلقه" />
          <Tile img="watch" label="ساعت" />
          <Tile img="portrait" wide />
        </section>

        <section className={s.featureRow}>
          <div className={s.copy}>
            <img className={s.bands} src={`${media}/bands.webp`} alt="حلقه‌های ازدواج" loading="lazy" />
            <h3>معرفی برترین برندهای زیورآلات</h3>
            <span className={s.btnGold}>مشاهده کنید</span>
          </div>
          <figure className={s.framed}>
            <img src={`${media}/glitter.webp`} alt="" loading="lazy" />
          </figure>
        </section>

        <section className={s.tiles}>
          <Tile img="suit" wide />
          <Tile img="wrist" label="اکسسوری" />
          <Tile img="studs" label="گوشواره" />
        </section>
      </div>

      <section className={s.cta}>
        <img src={`${media}/quilt.webp`} alt="" loading="lazy" />
        <div className={s.ctaBody}>
          <Logo className={s.ctaLogo} />
          <div>
            <h3>زیور یاب آماده همکاری با شماست</h3>
            <p>{about} زیور یاب همیشه از پیشنهادهای شما برای افزودن عنوان‌های تازه استقبال می‌کند.</p>
            <span className={s.btnLine}>ثبت درخواست</span>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}

/* ---------- catalog ---------- */

const filters = [
  {
    title: "بر اساس دسته‌بندی",
    items: [
      ["همه", ""],
      ["نامزدی", "۲۳"],
      ["طلا و جواهر", "۱۵"],
      ["گردنبند", "۴۸"],
      ["ساعت", "۳۴"],
      ["اکسسوری", "۱۲"],
      ["هدیه", "۹"],
    ],
    on: 2,
  },
  {
    title: "بر اساس رنگ",
    items: [
      ["همه", ""],
      ["طلایی", "۲۱"],
      ["نقره‌ای", "۱۸"],
      ["رزگلد", "۹"],
      ["مشکی", "۴"],
    ],
    on: -1,
  },
  {
    title: "بر اساس کشور سازنده",
    items: [
      ["ساخت کشورمان", "۱۱۴"],
      ["سوئیس", "۲۶"],
      ["آمریکا", "۱۴"],
      ["ایتالیا", "۱۹"],
      ["فرانسه", "۸"],
    ],
    on: 0,
  },
] as const;

const products = [
  { img: "ring-pave", name: "انگشتر پاوه الماس", price: "۴۸٬۵۰۰٬۰۰۰" },
  { img: "ring-sapphire", name: "انگشتر یاقوت کبود", price: "۳۶٬۲۰۰٬۰۰۰", hover: true },
  { img: "ring-solitaire", name: "انگشتر تک‌نگین کلاسیک", price: "۲۹٬۹۰۰٬۰۰۰" },
  { img: "ring-twist", name: "انگشتر نگین شامپاینی", price: "۲۲٬۴۰۰٬۰۰۰" },
  { img: "bands", name: "حلقه‌ی ازدواج دوتایی", price: "۱۸٬۷۰۰٬۰۰۰" },
  { img: "ring-solitaire", name: "انگشتر تک‌نگین ظریف", price: "۱۹٬۸۰۰٬۰۰۰" },
];

const recentProducts = [
  { img: "ring-twist", name: "انگشتر نگین شامپاینی", price: "۲۲٬۴۰۰٬۰۰۰" },
  { img: "ring-sapphire", name: "انگشتر یاقوت کبود", price: "۳۶٬۲۰۰٬۰۰۰" },
  { img: "ring-pave", name: "انگشتر پاوه الماس", price: "۴۸٬۵۰۰٬۰۰۰" },
];

function Product({ img, name, price, hover }: { img: string; name: string; price: string; hover?: boolean }) {
  return (
    <li className={hover ? `${s.product} ${s.productOn}` : s.product}>
      <div className={s.productImg}>
        <img src={`${media}/${img}.webp`} alt={name} loading="lazy" />
        <div className={s.productActions}>
          <span>مقایسه</span>
          <span>مشاهده جزئیات</span>
        </div>
      </div>
      <div className={s.productName}>{name}</div>
      <div className={s.productPrice}>{price} تومان</div>
    </li>
  );
}

export function Catalog() {
  return (
    <>
      <Header />
      <div className={s.page}>
        <div className={s.crumbs}>خانه / طلا و جواهر</div>
        <div className={s.catalog}>
          <aside className={s.filters}>
            <div className={s.filterHead}>فیلترها</div>
            {filters.slice(0, 1).map((group) => (
              <FilterGroup key={group.title} group={group} />
            ))}
            <div className={s.filterGroup}>
              <h5>بر اساس قیمت</h5>
              <div className={s.range}>
                <span />
              </div>
              <div className={s.rangeLabels}>
                <span>۰ تومان</span>
                <span>۵۰٬۰۰۰٬۰۰۰ تومان</span>
              </div>
              <span className={s.btnRose}>اعمال</span>
            </div>
            {filters.slice(1).map((group) => (
              <FilterGroup key={group.title} group={group} />
            ))}
          </aside>
          <div className={s.results}>
            <div className={s.intro}>
              <h3>طلا و جواهر (۱۵)</h3>
              <p>{about}</p>
            </div>
            <div className={s.toolbar}>
              <span>
                مرتب‌سازی: <b>جدیدترین</b>
              </span>
              <span>
                نمایش: <b>۱۲</b>
              </span>
            </div>
            <ul className={s.grid}>
              {products.slice(0, 3).map((p) => (
                <Product key={p.name} {...p} />
              ))}
              <li className={s.promo}>
                <img src={`${media}/pendant.webp`} alt="" loading="lazy" />
                <div>
                  <span className={s.promoBrand}>OLIVER WEBER</span>
                  <strong>لوکس و دست‌یافتنی</strong>
                  <span className={s.btnRose}>خرید آنلاین</span>
                </div>
              </li>
              {products.slice(3).map((p) => (
                <Product key={p.name} {...p} />
              ))}
            </ul>
            <div className={s.pager} aria-hidden="true">
              <span>‹</span>
              <span className={s.on}>۱</span>
              <span>۲</span>
              <span>۳</span>
              <span>›</span>
            </div>
          </div>
        </div>
        <section className={s.recent}>
          <h4>آخرین مواردی که شما بازدید کردید</h4>
          <ul>
            {recentProducts.map((p) => (
              <Product key={p.name} {...p} />
            ))}
            <Product img="ring-solitaire" name="انگشتر تک‌نگین کلاسیک" price="۲۹٬۹۰۰٬۰۰۰" />
          </ul>
        </section>
      </div>
      <Footer />
    </>
  );
}

function FilterGroup({ group }: { group: (typeof filters)[number] }) {
  return (
    <div className={s.filterGroup}>
      <h5>{group.title}</h5>
      <ul>
        {group.items.map(([label, count], i) => (
          <li key={label} className={i === group.on ? s.on : undefined}>
            <span className={s.check} />
            {label}
            {count ? <em>({count})</em> : null}
          </li>
        ))}
      </ul>
    </div>
  );
}
