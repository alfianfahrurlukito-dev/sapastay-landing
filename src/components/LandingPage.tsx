"use client";

import Logo from "@/components/Logo";
import Reveal from "@/components/Reveal";
import HeroPhone from "@/components/HeroPhone";
import DemoPhone from "@/components/DemoPhone";
import Faq from "@/components/Faq";
import { LanguageSwitch, useLang } from "@/components/I18n";
import { TRIAL_DEMO_URL, SIGNUP_URL, PORTAL_LOGIN_URL } from "@/lib/site";
import { PUBLIC_EMAIL, buildJsonLd } from "@/lib/seo";

/** Fill the {number} slot in copy templates with the visible trial number. */
function withDemoNumber(template: string, number: string) {
  return template.replace("{number}", number);
}

/* ---------- small inline icons (stroke, round caps) ---------- */
function IconChat() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );
}
function IconBook() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
    </svg>
  );
}
function IconHand() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}
function IconPin() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}
function IconCalendar() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="4" width="18" height="18" rx="4" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </svg>
  );
}
function IconShield() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}
function IconWhatsApp() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2.5a9.54 9.54 0 0 0-8.2 14.43L2.5 21.5l4.7-1.3a9.53 9.53 0 1 0 4.84-17.7Zm0 1.75a7.78 7.78 0 0 1 0 15.56 7.75 7.75 0 0 1-3.96-1.08l-.36-.21-2.78.77.75-2.7-.23-.37a7.78 7.78 0 0 1 6.58-11.97Zm-3.2 3.9c-.17 0-.45.06-.68.31-.24.25-.9.88-.9 2.15 0 1.26.92 2.48 1.05 2.65.13.17 1.8 2.86 4.42 3.9 2.17.86 2.61.69 3.08.64.47-.04 1.52-.62 1.74-1.22.22-.6.22-1.12.15-1.22-.06-.1-.24-.17-.5-.3-.27-.13-1.57-.78-1.81-.86-.24-.09-.42-.13-.6.13-.17.25-.68.86-.84 1.04-.15.17-.3.2-.56.06-.27-.13-1.12-.41-2.13-1.31-.79-.7-1.32-1.57-1.47-1.83-.16-.26-.02-.4.11-.52.12-.12.27-.31.4-.47.14-.15.18-.26.27-.43.09-.17.04-.32-.02-.45-.07-.13-.6-1.43-.81-1.96-.22-.52-.44-.45-.6-.45Z" />
    </svg>
  );
}
function IconInstagram() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.2 6.8h.01" />
    </svg>
  );
}
function IconMessenger() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2.5C6.2 2.5 1.8 6.7 1.8 12c0 2.8 1.2 5.3 3.1 7l.1 3.4 3.2-1.8c1.2.3 2.5.5 3.8.5 5.8 0 10.2-4.2 10.2-9.5S17.8 2.5 12 2.5Zm1 12.7-2.6-2.8-5 2.8 5.5-5.8 2.7 2.8 4.9-2.8-5.5 5.8Z" />
    </svg>
  );
}
function IconTelegram() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M21.7 3.3c.3-.1.6.2.5.5l-3 14.2c-.1.4-.5.5-.8.3l-4.4-3.2-2.3 2.2c-.3.3-.7.1-.7-.2l-.1-4.6 8.3-7.5c.2-.2-.1-.4-.3-.3l-10 6.2-4.3-1.4c-.5-.2-.5-.8.1-1l16-5.2Z" />
    </svg>
  );
}
function IconGlobe() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.6 3.8 5.7 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3z" />
    </svg>
  );
}
function IconUsers() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" />
    </svg>
  );
}
function IconCheck() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="check-icon">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}
function IconArrowDown() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 5v14M6 13l6 6 6-6" />
    </svg>
  );
}
function IconArrowRight() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

const STEP_ICONS = [IconChat, IconBook, IconHand];
const CHANNEL_ICONS = [IconWhatsApp, IconInstagram, IconMessenger, IconTelegram, IconGlobe, IconUsers];
const INTEGRATION_LOGOS = [
  { name: "WhatsApp", Icon: IconWhatsApp },
  { name: "Instagram", Icon: IconInstagram },
  { name: "Messenger", Icon: IconMessenger },
  { name: "Telegram", Icon: IconTelegram },
  { name: "Webchat", Icon: IconGlobe },
  { name: "Google Maps", Icon: IconPin },
];

export default function Home() {
  const { t, lang } = useLang();
  const year = new Date().getFullYear();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd(lang)) }}
      />
      {/* ---------------- NAV ---------------- */}
      <header className="site-nav">
        <div className="wrap nav-inner">
          <a href="#top" aria-label="sapastay home">
            <Logo />
          </a>
          <nav className="nav-links" aria-label="Primary">
            <a href="#how">{t.nav.how}</a>
            <a href="#demo">{t.nav.demo}</a>
            <a href="#features">{t.nav.features}</a>
            <a href="#pricing">{t.nav.pricing}</a>
            <a href="#faq">{t.nav.faq}</a>
          </nav>
          <div className="nav-actions">
            <LanguageSwitch />
            <a className="btn btn--ghost btn--signin" href={PORTAL_LOGIN_URL}>
              {t.nav.signIn}
            </a>
            <a
              className="btn btn--coral btn--nav btn--try"
              href={TRIAL_DEMO_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.nav.tryNow} <IconArrowRight />
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        {/* ---------------- HERO ---------------- */}
        <section className="hero">
          <div className="hero-arches" aria-hidden="true">
            <span className="arch-ring arch-ring--one" />
            <span className="arch-ring arch-ring--two" />
            <span className="hero-sun" />
          </div>
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <p className="hero-rise" style={{ animationDelay: ".05s" }}>
                <span className="live-dot" aria-hidden="true" />
                {t.hero.eyebrow}
              </p>
              <h1 className="hero-rise" style={{ animationDelay: ".15s" }}>
                {t.hero.titleA}
                <br />
                <em>{t.hero.titleEm}</em>
              </h1>
              <p className="hero-sub hero-rise" style={{ animationDelay: ".25s" }}>
                {t.hero.sub}
              </p>
              <div className="hero-ctas hero-rise" style={{ animationDelay: ".35s" }}>
                <a className="btn btn--coral btn--try" href={TRIAL_DEMO_URL} target="_blank" rel="noopener noreferrer">
                  {t.hero.ctaTry} <IconArrowRight />
                </a>
                <a className="btn btn--quiet" href="#how">
                  {t.hero.ctaHow} <IconArrowDown />
                </a>
              </div>
              <p className="hero-trial hero-rise" style={{ animationDelay: ".4s" }}>
                {t.hero.trialNote}{" "}
                <a href={SIGNUP_URL}>{t.nav.signUp}</a>
              </p>
              <div className="hero-try hero-rise" style={{ animationDelay: ".42s" }}>
                <span className="hero-try-label">{t.hero.trialNumberLabel}</span>
                <a
                  className="hero-try-number"
                  href={TRIAL_DEMO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t.hero.trialNumber}
                </a>
                <p className="hero-try-note">{t.hero.trialNumberNote}</p>
              </div>
              <ul className="hero-points hero-rise" style={{ animationDelay: ".45s" }}>
                {t.hero.points.map((point) => (
                  <li key={point}><IconCheck /> {point}</li>
                ))}
              </ul>
            </div>

            <div className="hero-visual hero-rise" style={{ animationDelay: ".3s" }}>
              <div className="float-card float-card--top" aria-hidden="true">
                <span className="float-icon"><IconCheck /></span>
                <span>{t.hero.floatTop}</span>
              </div>
              <HeroPhone />
              <div className="float-card float-card--bottom" aria-hidden="true">
                <span className="float-icon float-icon--coral"><IconHand /></span>
                <span>{t.hero.floatBottom}</span>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- MARQUEE ---------------- */}
        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {[0, 1].map((dup) => (
              <span className="marquee-group" key={dup}>
                {t.marquee.map((item) => (
                  <span className="marquee-item" key={`${dup}-${item}`}>
                    {item}
                    <i className="marquee-dot" />
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>

        {/* ---------------- HOW IT WORKS ---------------- */}
        <section className="section" id="how">
          <div className="wrap">
            <Reveal>
              <h2 className="section-title">
                {t.how.titleA} <em>{t.how.titleEm}</em>
              </h2>
              <p className="section-lede">{t.how.lede}</p>
            </Reveal>
            <div className="steps">
              {t.how.steps.map((step, i) => {
                const Icon = STEP_ICONS[i];
                return (
                  <Reveal delay={i * 100} key={step.title}>
                    <article className="step">
                      <div className="step-head">
                        <span className="step-icon"><Icon /></span>
                        <span className="step-num">0{i + 1}</span>
                      </div>
                      <h3>{step.title}</h3>
                      <p>{step.text}</p>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* ---------------- INTERACTIVE DEMO ---------------- */}
        <section className="section section--sand" id="demo">
          <div className="wrap">
            <Reveal>
              <h2 className="section-title">
                {t.demo.titleA} <em>{t.demo.titleEm}</em>
              </h2>
              <p className="section-lede">{t.demo.lede}</p>
            </Reveal>
            <Reveal delay={120}>
              <DemoPhone />
            </Reveal>
          </div>
        </section>

        {/* ---------------- FEATURES ---------------- */}
        <section className="section" id="features">
          <div className="wrap">
            <Reveal>
              <p className="section-eyebrow">{t.features.eyebrow}</p>
              <h2 className="section-title">
                {t.features.titleA} <em>{t.features.titleEm}</em>
              </h2>
              <p className="section-lede">{t.features.lede}</p>
            </Reveal>

            <div className="bento">
              <Reveal className="bento-big">
                <article className="feature feature--forest">
                  <span className="feature-icon"><IconBook /></span>
                  <h3>{t.features.big.title}</h3>
                  <p>{t.features.big.text}</p>
                  <ul className="feature-ticks">
                    {t.features.big.ticks.map((tick) => (
                      <li key={tick}><IconCheck /> {tick}</li>
                    ))}
                  </ul>
                  <div className="feature-snippet" aria-hidden="true">
                    <span className="bubble in">{t.features.big.snippetIn}</span>
                    <span className="bubble out">
                      <span className="who">sapastay</span>
                      {t.features.big.snippetOut}
                    </span>
                  </div>
                </article>
              </Reveal>

              <Reveal delay={100} className="area-mist">
                <article className="feature feature--mist">
                  <span className="feature-icon"><IconPin /></span>
                  <h3>{t.features.mist.title}</h3>
                  <p>{t.features.mist.text}</p>
                </article>
              </Reveal>

              <Reveal delay={180} className="area-sand">
                <article className="feature feature--sand">
                  <span className="feature-icon"><IconCalendar /></span>
                  <h3>{t.features.sand.title}</h3>
                  <p>{t.features.sand.text}</p>
                </article>
              </Reveal>

              <Reveal delay={120} className="area-cream">
                <article className="feature feature--cream">
                  <span className="feature-icon"><IconHand /></span>
                  <h3>{t.features.cream.title}</h3>
                  <p>{t.features.cream.text}</p>
                </article>
              </Reveal>

              <Reveal delay={200} className="bento-wide">
                <article className="feature feature--coral">
                  <div className="feature-band-head">
                    <span className="feature-icon"><IconShield /></span>
                    <h3>{t.features.coral.title}</h3>
                  </div>
                  <p>{t.features.coral.text}</p>
                </article>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ---------------- FOR OWNERS ---------------- */}
        <section className="section" id="owners" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <Reveal>
              <div className="owners-panel">
                <div className="owners-copy">
                  <h2>
                    {t.owners.titleA} <em>{t.owners.titleEm}</em>
                  </h2>
                  <p>{t.owners.text}</p>
                  <ul className="owners-list">
                    {t.owners.bullets.map((bullet) => (
                      <li key={bullet}><IconCheck /> {bullet}</li>
                    ))}
                  </ul>
                </div>
                <div className="inbox" aria-label={t.owners.aria}>
                  <div className="inbox-head">
                    <span>{t.owners.inboxTitle}</span>
                    <span className="inbox-sub">{t.owners.inboxSub}</span>
                  </div>
                  {t.owners.rows.map((row) => (
                    <div className="inbox-row" key={row.q}>
                      <p>{row.q}</p>
                      <span className={`status status--${row.kind}`}>{row.status}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ---------------- PRICING ---------------- */}
        <section className="section" id="pricing" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <Reveal>
              <h2 className="section-title">
                {t.pricing.titleA} <em>{t.pricing.titleEm}</em>
              </h2>
              <p className="section-lede">{t.pricing.lede}</p>
            </Reveal>
            <Reveal>
              <div className="pricing-trial">
                <div>
                  <h3>{t.pricing.trialTitle}</h3>
                  <p>{t.pricing.trialText}</p>
                </div>
                <a className="btn btn--primary" href={SIGNUP_URL}>
                  {t.pricing.trialCta}
                </a>
              </div>
            </Reveal>
            <div className="pricing-grid">
              <Reveal>
                <article className="pricing-card">
                  <h3>{t.pricing.essential.name}</h3>
                  <p className="pricing-blurb">{t.pricing.essential.blurb}</p>
                  <p className="pricing-price">
                    <span className="pricing-amount">{t.pricing.essential.price}</span>
                    <span className="pricing-per">{t.pricing.essential.per}</span>
                  </p>
                  <ul className="pricing-features">
                    {t.pricing.essential.features.map((feature) => (
                      <li key={feature}><IconCheck /> {feature}</li>
                    ))}
                  </ul>
                  <p className="pricing-card-foot">{t.pricing.essential.excluded}</p>
                  <a className="btn btn--primary pricing-cta" href={SIGNUP_URL}>
                    {t.pricing.essential.cta}
                  </a>
                </article>
              </Reveal>
              <Reveal delay={120}>
                <article className="pricing-card pricing-card--featured">
                  <span className="pricing-badge">{t.pricing.complete.badge}</span>
                  <h3>{t.pricing.complete.name}</h3>
                  <p className="pricing-blurb">{t.pricing.complete.blurb}</p>
                  <p className="pricing-price">
                    <span className="pricing-amount">{t.pricing.complete.price}</span>
                    <span className="pricing-per">{t.pricing.complete.per}</span>
                  </p>
                  <ul className="pricing-features">
                    {t.pricing.complete.features.map((feature) => (
                      <li key={feature}><IconCheck /> {feature}</li>
                    ))}
                  </ul>
                  <p className="pricing-card-foot">{t.pricing.complete.foot}</p>
                  <a className="btn btn--coral pricing-cta" href={SIGNUP_URL}>
                    {t.pricing.complete.cta}
                  </a>
                </article>
              </Reveal>
            </div>
            <Reveal delay={160}>
              <ul className="pricing-notes">
                {t.pricing.notes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={200}>
              <div className="pricing-prepaid">
                <div className="pricing-prepaid-head">
                  <h3>{t.pricing.prepaid.title}</h3>
                  <p>{t.pricing.prepaid.text}</p>
                </div>
                <ul className="pricing-prepaid-terms">
                  {t.pricing.prepaid.terms.map((term) => (
                    <li key={term.months}>
                      <span className="pricing-prepaid-months">{term.months}</span>
                      <span className="pricing-prepaid-save">{term.save}</span>
                      <span className="pricing-prepaid-detail">
                        {term.detail.split(" · ").map((line) => (
                          <span key={line}>{line}</span>
                        ))}
                      </span>
                      <span className="pricing-prepaid-essential">{term.essential}</span>
                    </li>
                  ))}
                </ul>
                <p className="pricing-prepaid-footnote">{t.pricing.prepaid.footnote}</p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ---------------- CHANNELS ---------------- */}
        <section className="section" id="channels" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <Reveal>
              <h2 className="section-title">
                {t.channels.titleA} <em>{t.channels.titleEm}</em>
              </h2>
              <p className="section-lede">{t.channels.lede}</p>
            </Reveal>
            <Reveal delay={80}>
              <div className="integration-strip">
                <span className="integration-label">{t.channels.logosLabel}</span>
                <ul className="integration-logos">
                  {INTEGRATION_LOGOS.map(({ name, Icon }) => (
                    <li key={name}>
                      <Icon /> {name}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <div className="channels-grid">
              {t.channels.items.map((item, i) => {
                const Icon = CHANNEL_ICONS[i];
                return (
                  <Reveal key={item.name} delay={i * 70}>
                    <article className="channel">
                      <span className="channel-icon"><Icon /></span>
                      <div>
                        <h3>{item.name}</h3>
                        <p>{item.text}</p>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* ---------------- FAQ ---------------- */}
        <section className="section section--mist" id="faq">
          <div className="wrap faq-grid">
            <Reveal>
              <div className="faq-side">
                <h2 className="section-title">
                  {t.faq.titleA} <em>{t.faq.titleEm}</em>
                </h2>
                <p className="section-lede">{t.faq.lede}</p>
                <div className="faq-side-card">
                  <IconChat />
                  <p>
                    <strong>{t.faq.sideTitle}</strong>
                    <br />
                    {withDemoNumber(t.faq.sideText, t.hero.trialNumber)}
                  </p>
                  <a className="btn btn--primary" href={TRIAL_DEMO_URL} target="_blank" rel="noopener noreferrer">{t.nav.tryDemo}</a>
                </div>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <Faq />
            </Reveal>
          </div>
        </section>

        {/* ---------------- FINAL CTA ---------------- */}
        <section className="section final-cta-section">
          <div className="wrap">
            <Reveal>
              <div className="final-cta">
                <span className="final-sun" aria-hidden="true" />
                <Logo tone="light" />
                <h2>
                  {t.cta.titleA} <em>{t.cta.titleEm}</em>
                </h2>
                <p>{t.cta.text}</p>
                <div className="final-ctas">
                  <a className="btn btn--coral btn--try" href={TRIAL_DEMO_URL} target="_blank" rel="noopener noreferrer">
                    {t.cta.primary} <IconArrowRight />
                  </a>
                  <a className="btn btn--ghost-light" href={SIGNUP_URL}>{t.cta.secondary}</a>
                </div>
                <p className="final-try">
                  {t.hero.trialNumberLabel}{" "}
                  <a
                    className="final-try-number"
                    href={TRIAL_DEMO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t.hero.trialNumber}
                  </a>
                </p>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* ---------------- FOOTER ---------------- */}
      <footer className="site-footer">
        <div className="wrap footer-inner">
          <div className="footer-brand">
            <Logo />
            <p>
              {t.hero.titleA} {t.hero.titleEm}
            </p>
            <p>
              <a href={`mailto:${PUBLIC_EMAIL}`}>{PUBLIC_EMAIL}</a>
            </p>
            <p className="footer-trial">
              {t.footer.trialLabel}{" "}
              <a
                href={TRIAL_DEMO_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t.hero.trialNumber}
              </a>
            </p>
          </div>
          <nav className="footer-links" aria-label="Footer">
            <a href="#how">{t.nav.how}</a>
            <a href="#demo">{t.nav.demo}</a>
            <a href="#features">{t.nav.features}</a>
            <a href="#pricing">{t.nav.pricing}</a>
            <a href="#faq">{t.nav.faq}</a>
          </nav>
          <p className="footer-fine">
            © {year} {t.footer.fine}
          </p>
        </div>
      </footer>
    </>
  );
}
