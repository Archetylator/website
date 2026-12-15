import type { Lang } from "./i18n";

interface Job {
  company: string;
  period: string;
  role: string;
  summary: string;
  points?: string[];
  stack?: string;
}

interface Cv {
  title: string;
  description: string;
  role: string;
  location: string;
  intro: string;
  labels: { experience: string; skills: string; languages: string };
  jobs: Job[];
  skills: string;
  languages: string[];
}

const SKILLS = "Ruby, Ruby on Rails, RSpec, Python, React, SvelteKit, HTML, CSS, MySQL, PostgreSQL, Sidekiq, AWS, Docker, Git, Linux";
const CRANK_STACK = "Ruby · Rails · Hotwire · Stimulus · AI";
const EMP_STACK = "Ruby · Rails · AWS · MySQL · Sidekiq";

export const cv: Record<Lang, Cv> = {
  pl: {
    title: "CV",
    description: "CV — Marcin Syngajewski, Senior Software Engineer.",
    role: "Senior Software Engineer",
    location: "Dimitrovgrad, Bułgaria",
    intro: "Od ponad 10 lat tworzę aplikacje webowe, najczęściej w Ruby on Rails. Pracuję elastycznie, od szybkiego eksperymentowania po dokładnie zaplanowane wdrożenia, zależnie od potrzeb projektu. Dobrze odnajduję się zarówno w małych, jak i większych zespołach, od lat pracuję zdalnie. W komunikacji stawiam na konkret i życzliwość.",
    labels: { experience: "Doświadczenie", skills: "Umiejętności", languages: "Języki" },
    jobs: [
      {
        company: "emerchantpay",
        period: "06.2026 — obecnie",
        role: "Senior Software Engineer",
        summary: "Rozwijam bramkę płatniczą emerchantpay — globalną platformę do przyjmowania płatności online, mobilnych, stacjonarnych i telefonicznych.",
        points: [
          "Dostosowuję system do wymagań organizacji kartowych.",
          "Rozwijam integracje z partnerami płatniczymi — rozliczenia i dane o oszustwach.",
          "Dbam o to, żeby system działał stabilnie i był łatwy w utrzymaniu.",
        ],
        stack: EMP_STACK,
      },
      {
        company: "CrankApps",
        period: "11.2020 — 03.2026",
        role: "Full-Stack Developer",
        summary: "Tworzyłem aplikacje webowe od zera — od pierwszego pomysłu aż po działający produkt.",
        points: [
          "Zbudowałem narzędzie, w którym użytkownicy sami układają scenariusze rozmów dla asystentów AI — na czacie i głosowo.",
          "Pracowałem nad platformą do ćwiczeń z zarządzania kryzysowego: wideorozmowy, prowadzący oparty na AI, wirtualni uczestnicy i wspólna praca na żywo.",
          "Rozwijałem aplikację, która pomaga firmom przygotowywać raporty ESG.",
        ],
        stack: CRANK_STACK,
      },
    ],
    skills: SKILLS,
    languages: ["Polski — ojczysty", "Angielski", "Bułgarski"],
  },
  en: {
    title: "CV",
    description: "CV — Marcin Syngajewski, Senior Software Engineer.",
    role: "Senior Software Engineer",
    location: "Dimitrovgrad, Bulgaria",
    intro: "I've been building web applications for over 10 years, mostly with Ruby on Rails. I work flexibly, from quick experimentation to carefully planned rollouts, depending on what the project needs. I do well in both small and larger teams, and I've been working remotely for years. In communication, I focus on being concrete and kind.",
    labels: { experience: "Experience", skills: "Skills", languages: "Languages" },
    jobs: [
      {
        company: "emerchantpay",
        period: "06.2026 — present",
        role: "Senior Software Engineer",
        summary: "I develop the emerchantpay payment gateway — a global platform for accepting online, mobile, in-store and phone payments.",
        points: [
          "Adapting the system to card scheme requirements.",
          "Developing integrations with payment partners — settlements and fraud data.",
          "Making sure the system runs reliably and stays easy to maintain.",
        ],
        stack: EMP_STACK,
      },
      {
        company: "CrankApps",
        period: "11.2020 — 03.2026",
        role: "Full-Stack Developer",
        summary: "I built web applications from scratch — from the first idea to a working product.",
        points: [
          "Built a tool where users design conversation scenarios for AI assistants — in chat and by voice.",
          "Worked on a platform for crisis management exercises: video calls, an AI facilitator, virtual participants and live collaboration.",
          "Developed an app that helps companies prepare ESG reports.",
        ],
        stack: CRANK_STACK,
      },
    ],
    skills: SKILLS,
    languages: ["Polish — native", "English", "Bulgarian"],
  },
  bg: {
    title: "CV",
    description: "CV — Марчин Сингаевски, Senior Software Engineer.",
    role: "Senior Software Engineer",
    location: "Димитровград, България",
    intro: "Повече от 10 години създавам уеб приложения, най-често с Ruby on Rails. Работя гъвкаво — от бързо експериментиране до грижливо планирани внедрявания, според нуждите на проекта. Справям се добре както в малки, така и в по-големи екипи, от години работя дистанционно. В комуникацията залагам на конкретика и любезност.",
    labels: { experience: "Опит", skills: "Умения", languages: "Езици" },
    jobs: [
      {
        company: "emerchantpay",
        period: "06.2026 — сега",
        role: "Senior Software Engineer",
        summary: "Разработвам платежния шлюз на emerchantpay — глобална платформа за приемане на онлайн, мобилни, физически и телефонни плащания.",
        points: [
          "Адаптирам системата към изискванията на картовите организации.",
          "Разработвам интеграции с платежни партньори — сетълмент и данни за измами.",
          "Грижа се системата да работи стабилно и да е лесна за поддръжка.",
        ],
        stack: EMP_STACK,
      },
      {
        company: "CrankApps",
        period: "11.2020 — 03.2026",
        role: "Full-Stack Developer",
        summary: "Създавах уеб приложения от нулата — от първата идея до работещ продукт.",
        points: [
          "Създадох инструмент, в който потребителите сами изграждат сценарии за разговори с AI асистенти — в чат и с глас.",
          "Работих по платформа за упражнения по управление при кризи: видеоразговори, AI водещ, виртуални участници и съвместна работа на живо.",
          "Разработвах приложение, което помага на компаниите да изготвят ESG отчети.",
        ],
        stack: CRANK_STACK,
      },
    ],
    skills: SKILLS,
    languages: ["Полски — роден", "Английски", "Български"],
  },
};
