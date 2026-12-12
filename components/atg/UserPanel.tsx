import s from "./user-panel.module.css";

export function UserPanel() {
  return (
    <div className={s.frame} role="img" aria-label="Prototype of the ATG member panel at atgiran.ir/profile">
      <div className={s.chrome} aria-hidden="true">
        <span />
        <span />
        <span />
        <div className={s.address}>atgiran.ir/profile</div>
      </div>
      <div className={s.viewport}>
        <div className={s.stage}>
          <div className={s.page} dir="rtl" lang="fa" aria-hidden="true" inert>
            <header className={s.top}>
              <div className={s.mark}>
                ATG
                <small>پروفایل کاربری</small>
              </div>
              <div className={s.tier}>
                <span>سطح عضویت</span>
                <strong>فعال</strong>
              </div>
              <button type="button">درخواست ارتقا</button>
            </header>

            <section className={s.identity}>
              <div className={s.avatar} aria-hidden="true" />
              <div className={s.who}>
                <h3>نام و نام خانوادگی</h3>
              </div>
              <button type="button">تغییر عکس</button>
            </section>

            <div className={s.columns}>
              <div className={s.stack}>
                <section className={s.card}>
                  <h3>هویت و اطلاعات تماس</h3>
                  <div className={s.fields}>
                    <Field label="نام کاربری" locked hint="پس از ثبت قابل تغییر نیست" ltr />
                    <Field label="ایمیل" locked ltr />
                    <Field label="نام و نام خانوادگی به فارسی" />
                    <Field label="نام و نام خانوادگی به انگلیسی" ltr />
                    <Field label="نام هنری" />
                    <Field label="شماره تلفن" ltr />
                    <Field label="شهر" />
                    <Field label="تاریخ تولد" wide />
                  </div>
                  <p className={s.hint}>تاریخ شمسی ثبت می‌شود و در نسخهٔ انگلیسی به‌صورت میلادی دیده می‌شود.</p>
                  <div className={s.skills}>
                    <span className={s.label}>مهارت‌ها</span>
                  </div>
                </section>

                <section className={s.card}>
                  <h3>پیشینه</h3>
                  <ul className={s.rows}>
                    <li>
                      <strong>مدرک</strong>
                      <span>موسسه · سال</span>
                    </li>
                    <li>
                      <strong>نقش</strong>
                      <span>شرکت · مکان</span>
                    </li>
                  </ul>
                </section>
              </div>

              <div className={s.stack}>
                <section className={s.card}>
                  <h3>
                    رویدادهای من
                    <span>۲ ثبت‌نام</span>
                  </h3>
                  <ul className={s.events}>
                    <li>
                      <div>
                        <strong>هفته جامعه پروسسینگ تهران ۱۴۰۵</strong>
                        <span>شرکت‌کننده</span>
                      </div>
                      <em>در پیش رو</em>
                    </li>
                    <li>
                      <div>
                        <strong>سیگنال تا نور</strong>
                        <span>ارائه‌دهنده / فراخوان</span>
                      </div>
                      <em className={s.past}>برگزار شده</em>
                    </li>
                  </ul>
                </section>

                <section className={s.card}>
                  <h3>نمونه کار</h3>
                  <div className={s.file}>
                    <strong>رزومه</strong>
                    <span>PDF</span>
                  </div>
                  <p className={s.hint}>PDF، PNG و JPG تا ۱۰ مگابایت</p>
                </section>

                <section className={s.card}>
                  <h3>لینک‌ها و مراجع</h3>
                  <div className={s.link} dir="ltr">
                    https://
                  </div>
                </section>

                <section className={s.card}>
                  <h3>فروم من</h3>
                  <dl className={s.counts}>
                    <div>
                      <dt>موضوع</dt>
                      <dd>—</dd>
                    </div>
                    <div>
                      <dt>پاسخ</dt>
                      <dd>—</dd>
                    </div>
                  </dl>
                </section>

                <section className={s.switches}>
                  <div>
                    <span>خبرنامه</span>
                    <i data-on="true" />
                  </div>
                  <div>
                    <span>همکاری داوطلبانه</span>
                    <i data-on="true" />
                  </div>
                </section>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  locked,
  hint,
  ltr,
  wide,
}: {
  label: string;
  value?: string;
  locked?: boolean;
  hint?: string;
  ltr?: boolean;
  wide?: boolean;
}) {
  return (
    <label className={wide ? s.wide : undefined}>
      <span>
        {label}
        {locked ? <em>قفل</em> : null}
      </span>
      <b dir={ltr ? "ltr" : undefined}>{value}</b>
      {hint ? <small>{hint}</small> : null}
    </label>
  );
}
