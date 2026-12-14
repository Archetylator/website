export type Lang = "pl" | "en" | "bg";

export const LANGS: Lang[] = ["pl", "en", "bg"];

export const SITE_URL = "https://syngajewski.com";
export const EMAIL = "marcin@syngajewski.com";
export const GITHUB_URL = "https://github.com/Archetylator";
export const LINKEDIN_URL = "https://linkedin.com/in/marcin-syngajewski";

/** Path prefix for a language: "" for pl, "/en", "/bg". */
export const prefix = (lang: Lang) => (lang === "pl" ? "" : `/${lang}`);

/** Link to a page in a language, without a trailing slash: localePath("en", "/cv") → "/en/cv". */
export const localePath = (lang: Lang, path = "") => `${prefix(lang)}${path}` || "/";

export const formatDate = (date: Date) => date.toISOString().slice(0, 10);

export const t = {
  pl: {
    name: "Marcin Syngajewski",
    langNav: "Język",
    home: "Główna",
    homeTitle: "Senior Software Engineer",
    homeDescription: "Senior Software Engineer. Ruby on Rails, JavaScript.",
    headline: "Senior Software Engineer.",
    subline: "Ruby on Rails, JavaScript.",
    interest: "Ponad 10 lat doświadczenia w tworzeniu aplikacji webowych.",
    cvLink: "CV →",
    allPosts: "Wszystkie wpisy →",
    note: "Pochodzę z Polski, a od wielu lat mieszkam w Bułgarii. Jestem wiatroczłapem — lubię chodzić, najlepiej w stronę gór.",
    blog: "Blog",
    blogIntro: "Trochę o tym, trochę o tamtym.",
    breadcrumb: "Ścieżka",
    cv: "CV",
    downloadPdf: "Pobierz PDF ↓",
  },
  en: {
    name: "Marcin Syngajewski",
    langNav: "Language",
    home: "Home",
    homeTitle: "Senior Software Engineer",
    homeDescription: "Senior Software Engineer. Ruby on Rails, JavaScript.",
    headline: "Senior Software Engineer.",
    subline: "Ruby on Rails, JavaScript.",
    interest: "Over 10 years of experience building web applications.",
    cvLink: "CV →",
    allPosts: "All posts →",
    note: "I'm from Poland, and I've been living in Bulgaria for many years. I'm an outdoor person — I love hiking, especially in the mountains.",
    blog: "Blog",
    blogIntro: "A bit about this, a bit about that.",
    breadcrumb: "Breadcrumb",
    cv: "CV",
    downloadPdf: "Download PDF ↓",
  },
  bg: {
    name: "Марчин Сингаевски",
    langNav: "Език",
    home: "Начало",
    homeTitle: "Senior Software Engineer",
    homeDescription: "Senior Software Engineer. Ruby on Rails, JavaScript.",
    headline: "Senior Software Engineer.",
    subline: "Ruby on Rails, JavaScript.",
    interest: "Над 10 години опит в изграждането на уеб приложения.",
    cvLink: "CV →",
    allPosts: "Всички публикации →",
    note: "Произхождам от Полша, а от много години живея в България. Обичам да ходя пеша — най-добре към планините.",
    blog: "Блог",
    blogIntro: "Малко за едното, малко за другото.",
    breadcrumb: "Навигация",
    cv: "CV",
    downloadPdf: "Изтегли PDF ↓",
  },
} satisfies Record<Lang, Record<string, string>>;
