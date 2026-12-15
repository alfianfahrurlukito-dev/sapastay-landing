"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type MouseEvent,
  type ReactNode,
} from "react";
import { dict, type Dict, type Lang } from "@/lib/i18n";

type LangContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: Dict;
};

const LangContext = createContext<LangContextValue | null>(null);

const STORAGE_KEY = "sapastay-lang";

export function LangProvider({
  children,
  initialLang,
}: {
  children: ReactNode;
  /** Route locale ("/" = id, "/en" = en). When set, the URL wins over stored preference. */
  initialLang?: Lang;
}) {
  const [lang, setLangState] = useState<Lang>(initialLang ?? "en");

  useEffect(() => {
    if (initialLang) return;
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "id" || stored === "en") {
      setLangState(stored);
    } else if (window.navigator.language?.toLowerCase().startsWith("id")) {
      setLangState("id");
    }
  }, [initialLang]);

  useEffect(() => {
    document.documentElement.lang = lang === "id" ? "id" : "en";
  }, [lang]);

  const setLang = (next: Lang) => {
    setLangState(next);
    window.localStorage.setItem(STORAGE_KEY, next);
  };

  return (
    <LangContext.Provider value={{ lang, setLang, t: dict[lang] }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang(): LangContextValue {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used within LangProvider");
  return ctx;
}

export function LanguageSwitch() {
  const { lang, setLang } = useLang();

  // Locale is URL-driven: "/" (id, primary) and "/en" (en) are separate indexable
  // pages, so switching navigates (full load) and keeps the current #anchor.
  const go = (path: string) => (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setLang(path === "/en" ? "en" : "id");
    window.location.href = path + window.location.hash;
  };

  return (
    <div className="lang-switch" role="group" aria-label="Language / Bahasa">
      <a
        href="/en"
        aria-label="English"
        aria-current={lang === "en" ? "true" : undefined}
        className={lang === "en" ? "is-active" : ""}
        onClick={go("/en")}
      >
        EN
      </a>
      <a
        href="/"
        aria-label="Bahasa Indonesia"
        aria-current={lang === "id" ? "true" : undefined}
        className={lang === "id" ? "is-active" : ""}
        onClick={go("/")}
      >
        ID
      </a>
    </div>
  );
}
