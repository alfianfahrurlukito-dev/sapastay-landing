"use client";

import Logo from "@/components/Logo";
import { useLang } from "@/components/I18n";
import { TRIAL_DEMO_URL } from "@/lib/site";

/** Placeholder until owner auth is wired up. */
export default function LoginPage() {
  const { t } = useLang();

  return (
    <main className="login-wrap">
      <div className="login-card">
        <Logo />
        <h1>{t.login.title}</h1>
        <p>{t.login.text}</p>
        <div className="login-actions">
          <a className="btn btn--primary" href={TRIAL_DEMO_URL} target="_blank" rel="noopener noreferrer">
            {t.login.cta}
          </a>
          <a className="btn btn--ghost" href="/">
            {t.login.back}
          </a>
        </div>
      </div>
    </main>
  );
}
