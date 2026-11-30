"use client";
// Переключение языка RU/EN. Контекст хранит текущий язык (с сохранением в
// localStorage) и отдаёт хелперы. Каждая секция держит свои двуязычные строки
// и выбирает нужные через useLang().lang — так проще поддерживать перевод.
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type Lang = "ru" | "en";

type Ctx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  toggle: () => void;
};

const LangContext = createContext<Ctx | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("ru");

  // Восстанавливаем выбор языка на клиенте
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("alis-lang");
      if (saved === "ru" || saved === "en") setLangState(saved);
    } catch {
      // При запрете доступа к хранилищу используем русский язык по умолчанию.
    }
  }, []);

  useEffect(() => {
    if (typeof document !== "undefined") document.documentElement.lang = lang;
  }, [lang]);

  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      window.localStorage.setItem("alis-lang", l);
    } catch {}
  };

  const toggle = () => setLang(lang === "ru" ? "en" : "ru");

  return (
    <LangContext.Provider value={{ lang, setLang, toggle }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) {
    // Фолбэк вне провайдера — русский, без переключения
    return { lang: "ru" as Lang, setLang: () => {}, toggle: () => {} };
  }
  return ctx;
}

// Утилита выбора строки по языку: pick(lang, ru, en)
export function pick<T>(lang: Lang, ru: T, en: T): T {
  return lang === "en" ? en : ru;
}

// Маленький тумблер RU/EN — используется в шапке
export function LangToggle({ className = "" }: { className?: string }) {
  const { lang, setLang } = useLang();
  return (
    <div
      className={`flex items-center gap-1 rounded-full border border-[#17191a]/15 p-1 text-[13px] ${className}`}
    >
      {(["ru", "en"] as Lang[]).map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={`cursor-pointer rounded-full px-4 py-2 uppercase leading-none tracking-wide transition-colors ${
            lang === l
              ? "bg-[#17191a] text-[#f4efe6]"
              : "text-[#17191a]/55 hover:bg-[#17191a]/5 hover:text-[#17191a]"
          }`}
        >
          {l}
        </button>
      ))}
    </div>
  );
}
