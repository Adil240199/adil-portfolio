/**
 * Site copy in English (default) and Russian.
 * Structural data (URLs, images, tones, icons) stays in app/page.tsx;
 * everything user-visible lives here, keyed by language.
 */

export type Lang = "en" | "ru";

export interface ServiceText {
  title: string;
  text: string;
  points: string[];
}

export interface ProjectText {
  tag: string;
  desc: string;
  tech: string[];
  demoLabel: string;
  demoNote: string | null;
  imageAlt: string;
  /** Alt texts for the crossfading screenshots, aligned with the base image list. */
  imageAlts: string[] | null;
}

export interface Strings {
  skipToProjects: string;
  navAria: string;
  nav: string[];
  available: string;
  letsTalk: string;
  openMenu: string;
  closeMenu: string;
  languageAria: string;
  heroEyebrowIndex: string;
  heroEyebrow: string;
  heroHeadline: string;
  heroHighlight: string;
  heroSub: string;
  exploreProjects: string;
  workTogether: string;
  heroThumbAlts: string[];
  heroCaptionTitle: string;
  heroCaptionText: string;
  selectedWork: string;
  scroll: string;
  marquee: string[];
  heroVisual: {
    ariaLabel: string;
    screenWords: string[];
    screenClass: string;
    chips: { title: string; text: string }[];
  };
  servicesMeta: [string, string];
  servicesEyebrow: string;
  servicesHeadline: string;
  servicesHighlight: string;
  services: ServiceText[];
  auditWatermark: string;
  auditLabel: string;
  auditTitle: string;
  auditText: string;
  auditButton: string;
  projectsMeta: [string, string];
  projectsEyebrow: string;
  projectsHeadline: string;
  projectsHighlight: string;
  projectsIntro: string;
  projectPreview: (tag: string) => string;
  technologiesAria: string;
  liveLinkSoon: string;
  projects: ProjectText[];
  ctaWatermark: string;
  ctaLabel: string;
  ctaHeadlinePre: string;
  ctaHeadlineHi: string;
  processMeta: [string, string];
  processEyebrow: string;
  processHeadline: string;
  processHighlight: string;
  processSub: string;
  steps: { title: string; text: string }[];
  stepOf: (current: number, total: number) => string;
  techMeta: [string, string];
  techEyebrow: string;
  techHeadline: string;
  techHighlight: string;
  techGroups: string[];
  techGroupAria: (group: string) => string;
  aboutMeta: [string, string];
  aboutEyebrow: string;
  aboutImgAlt: string;
  aboutFigCaption: string;
  aboutP1Pre: string;
  aboutP1Hi: string;
  aboutP1Post: string;
  aboutP2: string;
  aboutQuote: string;
  contactMeta: [string, string];
  contactHeadline: string;
  contactHighlight: string;
  contactSub: string;
  emailButton: string;
  footerLine: string;
  backToTop: string;
}

export const STRINGS: Record<Lang, Strings> = {
  en: {
    skipToProjects: "Skip to projects",
    navAria: "Main navigation",
    nav: ["Home", "Projects", "Services", "Process", "About"],
    available: "Available for projects",
    letsTalk: "Let's Talk ↗",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    languageAria: "Language",
    heroEyebrowIndex: "Portfolio — 2026",
    heroEyebrow: "AI Automation & Full-Stack Development",
    heroHeadline: "Turning ideas into intelligent digital solutions.",
    heroHighlight: "intelligent",
    heroSub: "I build AI-powered automations, smart integrations and digital products that help businesses work smarter.",
    exploreProjects: "Explore Projects ↗",
    workTogether: "Let's Work Together",
    heroThumbAlts: ["AI Business Assistant demo", "School English LMS dashboard", "Kancelaria Hasso website"],
    heroCaptionTitle: "AI · CRM · LMS · Automation",
    heroCaptionText: "Real projects. Practical results.",
    selectedWork: "Selected work",
    scroll: "Scroll ↓",
    marquee: ["Business Automation", "AI Integrations", "Custom Web Apps", "CRM & LMS", "Process Optimization", "Digital Solutions"],
    heroVisual: {
      ariaLabel: "Laptop showing the words Build, Automate, Integrate, surrounded by AI Automation, Integrations and Web Development",
      screenWords: ["BUILD", "AUTOMATE", "INTEGRATE"],
      screenClass: "text-2xl sm:text-3xl",
      chips: [
        { title: "AI Automation", text: "Save time & reduce manual work" },
        { title: "Integrations", text: "Connect tools, processes and data" },
        { title: "Web Development", text: "Custom digital products" },
      ],
    },
    servicesMeta: ["What I do", "Services — 03"],
    servicesEyebrow: "What I Do",
    servicesHeadline: "Practical automation, not technology for its own sake.",
    servicesHighlight: "automation",
    services: [
      {
        title: "AI Business Automation",
        text: "Automating repetitive business processes and customer communication — so the work happens even when you are busy.",
        points: ["Customer questions, answered", "Bookings without manual work", "Routine tasks, handled"],
      },
      {
        title: "AI Integrations",
        text: "Connecting AI models, APIs, CRM systems, messaging platforms and the tools a business already uses.",
        points: ["AI models & APIs", "CRM & messaging platforms", "Existing tools, connected"],
      },
      {
        title: "Custom Web Development",
        text: "Building modern web applications, dashboards and digital platforms — practical products, not templates.",
        points: ["Web apps & dashboards", "Multilingual & SEO-ready", "Clean, maintainable code", "Built to grow with the business"],
      },
    ],
    auditWatermark: "audit",
    auditLabel: "Website Audit",
    auditTitle: "Is your website losing enquiries?",
    auditText: "I check speed, the mobile version and the path to an enquiry — find what stops people contacting you, and fix it.",
    auditButton: "Request an Audit",
    projectsMeta: ["Selected projects", "Work — 06"],
    projectsEyebrow: "Selected Projects",
    projectsHeadline: "Real products solving business tasks.",
    projectsHighlight: "business",
    projectsIntro: "No invented results or testimonials — each project is shown as it is, with a live link where one exists.",
    projectPreview: (tag) => `Preview — ${tag}. Open the live link to try it.`,
    technologiesAria: "Technologies",
    liveLinkSoon: "Live link — to be added",
    projects: [
      {
        tag: "AI Automation",
        desc: "An AI administrator for small and micro businesses — shown here with a barbershop example. It answers questions about services and prices, opening hours and location, books appointments, and takes everyday admin work off the team.",
        tech: ["AI assistant", "Booking flow", "Messaging channels"],
        demoLabel: "Live Demo",
        demoNote: "Demo runs on a free tier and may take a moment to wake up.",
        imageAlt: "AI Business Assistant demo in a browser frame: bookings while you work, chat with the barbershop front desk.",
        imageAlts: [
          "AI Business Assistant demo in a browser frame: bookings while you work, chat with the barbershop front desk.",
          "Chat close-up: the assistant greets the customer and offers booking, opening hours and price list.",
          "The same assistant in WhatsApp: one administrator for web, WhatsApp, Viber, Messenger and Instagram.",
        ],
      },
      {
        tag: "Sales Analytics",
        desc: "Every sales call is transcribed and checked against the sales script, with the reason for each refusal identified. In the evening the head of sales gets a short report: where deals were lost today, the weak script stages, and how each manager performed.",
        tech: ["Call transcripts", "Script checklist", "Evening report"],
        demoLabel: "Live Demo",
        demoNote: "Demo data is fictional — it shows the scenario, not real calls.",
        imageAlt: "Sales Call Review evening report: where deals were lost today, refusal reasons and manager scores.",
        imageAlts: [
          "Sales Call Review evening report: where deals were lost today, refusal reasons and manager scores.",
          "A single call opened: transcript with the script stages checked and scored.",
          "The sales script checklist: five mandatory stages each call is checked against.",
        ],
      },
      {
        tag: "Voice AI",
        desc: "A voice operator for a small delivery business: when the line is busy or the team has gone home, it answers the call, takes the order and passes it to the manager. Try the demo call yourself in the browser.",
        tech: ["Missed-call handling", "Order taking", "After-hours cover"],
        demoLabel: "Live Demo",
        demoNote: "Browser simulation with made-up data — no real phone line is connected.",
        imageAlt: "On the Line overview: missed calls over the last seven days and what the operator sent to the team.",
        imageAlts: [
          "On the Line overview: missed calls over the last seven days and what the operator sent to the team.",
          "Demo call in progress: the operator reads the order back and asks the caller to confirm it.",
          "Order collected and ready to send to the manager for a final check.",
        ],
      },
      {
        tag: "Document AI",
        desc: "A review workspace for primary accounting documents: invoices, acts and delivery notes sit next to their extracted fields, mismatched sums, VAT and details are flagged in plain words, and the accountant confirms each record before it is exported to CSV for Excel.",
        tech: ["Discrepancy checks", "Human in the loop", "CSV export"],
        demoLabel: "Live Demo",
        demoNote: "Training scenario — companies and figures are fictional; OCR is not connected in the demo.",
        imageAlt: "Primary Docs Review workspace: document queue, the original invoice and its fields side by side, with VAT mismatch flagged.",
        imageAlts: [
          "Primary Docs Review workspace: document queue, the original invoice and its fields side by side, with VAT mismatch flagged.",
          "Checking the fields against the original: the VAT amount is highlighted, confirmation stays locked until remarks are fixed, confirmed records export to CSV.",
          "Primary Docs Review landing: documents ready for review first, and only then for export.",
        ],
      },
      {
        tag: "Education / LMS",
        desc: "A learning management system for an online English school — lessons, scheduling and a personalised learning experience. It grew from a learning project into a working product.",
        tech: ["React.js", "Node.js", "MongoDB"],
        demoLabel: "Live Site",
        demoNote: null,
        imageAlt: "Adil School landing in a browser frame: launch your own online English school.",
        imageAlts: [
          "Adil School landing in a browser frame: launch your own online English school.",
          "Everything a teacher needs: courses, students, tests, certificates, payments and analytics.",
          "Launch in four steps: create your school, add a course, invite students, get paid.",
        ],
      },
      {
        tag: "Law firm website",
        desc: "Website for a law firm. My role: UI/UX, page structure and the visual part of the interface.",
        tech: ["UI/UX", "Page structure", "Visual design"],
        demoLabel: "Live Site",
        demoNote: null,
        imageAlt: "Case-study poster for the Kancelaria Hasso website: desktop and mobile screens, palette and services.",
        imageAlts: null,
      },
    ],
    ctaWatermark: "next?",
    ctaLabel: "Your project — (07)",
    ctaHeadlinePre: "Have a process worth ",
    ctaHeadlineHi: "automating?",
    processMeta: ["How I work", "Process — 04"],
    processEyebrow: "How I Work",
    processHeadline: "Four steps. No mystery.",
    processHighlight: "steps",
    processSub: "Scroll — the timeline fills as you go. Select any step to jump to it.",
    steps: [
      { title: "Understand", text: "Understand the business and its challenges." },
      { title: "Design", text: "Define the right digital solution." },
      { title: "Build", text: "Develop and integrate the system." },
      { title: "Launch", text: "Deploy, test and improve." },
    ],
    stepOf: (current, total) => `Step ${current} of ${total}`,
    techMeta: ["The stack", "Tools — 04"],
    techEyebrow: "The Stack",
    techHeadline: "The stack I build with.",
    techHighlight: "stack",
    techGroups: ["Frontend", "Backend", "Database", "Other"],
    techGroupAria: (group) => `${group} technologies`,
    aboutMeta: ["About", "The developer"],
    aboutEyebrow: "About",
    aboutImgAlt: "Adil at work: the School English LMS open on a laptop next to its code.",
    aboutFigCaption: "The LMS, open next to its code",
    aboutP1Pre: "I'm a developer focused on building ",
    aboutP1Hi: "practical",
    aboutP1Post: " digital products and AI-powered business solutions — automations and integrations that save time, answer customers and make everyday work simpler.",
    aboutP2: "I work directly with clients and build individual solutions — no template approaches. From design and frontend through backend to deployment, and after launch: technical support, bug fixes and further development. The cost is lower than at large outsourcing companies.",
    aboutQuote: "Less, but better: one clear solution, built well, instead of many half-finished features.",
    contactMeta: ["Contact", "Next step"],
    contactHeadline: "Have a process worth automating?",
    contactHighlight: "automating",
    contactSub: "Let's turn it into a smarter digital solution.",
    emailButton: "Email",
    footerLine: "© 2026 ADIL — AI Automation & Full-Stack Development",
    backToTop: "Back to top",
  },
  ru: {
    skipToProjects: "Перейти к проектам",
    navAria: "Основная навигация",
    nav: ["Главная", "Проекты", "Услуги", "Процесс", "Обо мне"],
    available: "Открыт для проектов",
    letsTalk: "Обсудить проект ↗",
    openMenu: "Открыть меню",
    closeMenu: "Закрыть меню",
    languageAria: "Язык",
    heroEyebrowIndex: "Портфолио — 2026",
    heroEyebrow: "AI-автоматизация и full-stack разработка",
    heroHeadline: "Превращаю идеи в умные цифровые решения.",
    heroHighlight: "умные",
    heroSub: "Создаю AI-автоматизации, умные интеграции и цифровые продукты, которые помогают бизнесу работать эффективнее.",
    exploreProjects: "Смотреть проекты ↗",
    workTogether: "Работать вместе",
    heroThumbAlts: ["Демо AI Business Assistant", "Дашборд School English LMS", "Сайт Kancelaria Hasso"],
    heroCaptionTitle: "AI · CRM · LMS · Автоматизация",
    heroCaptionText: "Реальные проекты. Практичный результат.",
    selectedWork: "Избранные работы",
    scroll: "Листайте ↓",
    marquee: ["Автоматизация бизнеса", "AI-интеграции", "Веб-приложения под ключ", "CRM и LMS", "Оптимизация процессов", "Цифровые решения"],
    heroVisual: {
      ariaLabel: "Ноутбук со словами «Создавать, автоматизировать, интегрировать» в окружении AI-автоматизации, интеграций и веб-разработки",
      screenWords: ["СОЗДАВАТЬ", "АВТОМАТИЗИРОВАТЬ", "ИНТЕГРИРОВАТЬ"],
      screenClass: "text-base sm:text-xl",
      chips: [
        { title: "AI-автоматизация", text: "Экономит время и убирает рутину" },
        { title: "Интеграции", text: "Связываю инструменты, процессы и данные" },
        { title: "Веб-разработка", text: "Цифровые продукты под задачу" },
      ],
    },
    servicesMeta: ["Что я делаю", "Услуги — 03"],
    servicesEyebrow: "Что я делаю",
    servicesHeadline: "Практичная автоматизация, а не технологии ради технологий.",
    servicesHighlight: "автоматизация",
    services: [
      {
        title: "AI-автоматизация бизнеса",
        text: "Автоматизирую рутинные бизнес-процессы и общение с клиентами — работа идёт, даже когда вы заняты.",
        points: ["Ответы на вопросы клиентов", "Записи без ручной работы", "Рутинные задачи — на автомате"],
      },
      {
        title: "AI-интеграции",
        text: "Связываю AI-модели, API, CRM-системы, мессенджеры и инструменты, которыми бизнес уже пользуется.",
        points: ["AI-модели и API", "CRM и мессенджеры", "Существующие инструменты — в одной связке"],
      },
      {
        title: "Веб-разработка под ключ",
        text: "Создаю современные веб-приложения, дашборды и цифровые платформы — практичные продукты, а не шаблоны.",
        points: ["Веб-приложения и дашборды", "Мультиязычность и SEO", "Чистый, поддерживаемый код", "Растёт вместе с бизнесом"],
      },
    ],
    auditWatermark: "аудит",
    auditLabel: "Аудит сайта",
    auditTitle: "Ваш сайт теряет заявки?",
    auditText: "Проверяю скорость, мобильную версию и путь к заявке — нахожу, что мешает людям связаться с вами, и исправляю это.",
    auditButton: "Заказать аудит",
    projectsMeta: ["Избранные проекты", "Работы — 06"],
    projectsEyebrow: "Избранные проекты",
    projectsHeadline: "Реальные продукты для задач бизнеса.",
    projectsHighlight: "бизнеса",
    projectsIntro: "Без выдуманных результатов и отзывов — каждый проект показан как есть, с живой ссылкой, где она есть.",
    projectPreview: (tag) => `Превью — ${tag}. Откройте живую ссылку, чтобы попробовать.`,
    technologiesAria: "Технологии",
    liveLinkSoon: "Живая ссылка — скоро",
    projects: [
      {
        tag: "AI-автоматизация",
        desc: "AI-администратор для малого и микробизнеса — здесь показан на примере барбершопа. Отвечает на вопросы об услугах и ценах, часах работы и адресе, записывает клиентов и снимает с команды повседневную административную работу.",
        tech: ["AI-ассистент", "Сценарий записи", "Каналы сообщений"],
        demoLabel: "Живое демо",
        demoNote: "Демо работает на бесплатном тарифе и может немного подождать при пробуждении.",
        imageAlt: "Демо AI Business Assistant в рамке браузера: записи, пока вы работаете, чат с ресепшн барбершопа.",
        imageAlts: [
          "Демо AI Business Assistant в рамке браузера: записи, пока вы работаете, чат с ресепшн барбершопа.",
          "Чат крупным планом: ассистент приветствует клиента и предлагает запись, часы работы и цены.",
          "Тот же ассистент в WhatsApp: один администратор для веба, WhatsApp, Viber, Messenger и Instagram.",
        ],
      },
      {
        tag: "Аналитика продаж",
        desc: "Каждый звонок отдела продаж расшифровывается и проверяется по скрипту продаж, с указанием причины каждого отказа. Вечером руководитель продаж получает короткий отчёт: где сегодня потеряли сделки, слабые этапы скрипта и как сработал каждый менеджер.",
        tech: ["Расшифровки звонков", "Чек-лист скрипта", "Вечерний отчёт"],
        demoLabel: "Живое демо",
        demoNote: "Данные в демо вымышленные — показан сценарий, а не реальные звонки.",
        imageAlt: "Вечерний отчёт Sales Call Review: где сегодня потеряли сделки, причины отказов и оценки менеджеров.",
        imageAlts: [
          "Вечерний отчёт Sales Call Review: где сегодня потеряли сделки, причины отказов и оценки менеджеров.",
          "Один звонок открыт: расшифровка с проверенными и оценёнными этапами скрипта.",
          "Чек-лист скрипта продаж: пять обязательных этапов, по которым проверяется каждый звонок.",
        ],
      },
      {
        tag: "Голосовой AI",
        desc: "Голосовой оператор для небольшого бизнеса доставки: когда линия занята или команда уже ушла домой, он отвечает на звонок, принимает заказ и передаёт его менеджеру. Попробуйте демо-звонок прямо в браузере.",
        tech: ["Пропущенные звонки", "Приём заказов", "Работа после закрытия"],
        demoLabel: "Живое демо",
        demoNote: "Симуляция в браузере с вымышленными данными — реальная телефонная линия не подключена.",
        imageAlt: "Обзор On the Line: пропущенные звонки за последние семь дней и что оператор передал команде.",
        imageAlts: [
          "Обзор On the Line: пропущенные звонки за последние семь дней и что оператор передал команде.",
          "Демо-звонок в процессе: оператор повторяет заказ и просит клиента подтвердить его.",
          "Заказ собран и готов к отправке менеджеру на финальную проверку.",
        ],
      },
      {
        tag: "AI для документов",
        desc: "Рабочее место для проверки первичных бухгалтерских документов: счета, акты и накладные лежат рядом с извлечёнными полями, расхождения в суммах, НДС и реквизитах подсвечиваются простыми словами, а бухгалтер подтверждает каждую запись перед экспортом в CSV для Excel.",
        tech: ["Проверка расхождений", "Человек в контуре", "Экспорт в CSV"],
        demoLabel: "Живое демо",
        demoNote: "Учебный сценарий — компании и цифры вымышленные; OCR в демо не подключён.",
        imageAlt: "Рабочее место Primary Docs Review: очередь документов, оригинал счёта и его поля рядом, расхождение по НДС подсвечено.",
        imageAlts: [
          "Рабочее место Primary Docs Review: очередь документов, оригинал счёта и его поля рядом, расхождение по НДС подсвечено.",
          "Проверка полей по оригиналу: сумма НДС подсвечена, подтверждение заблокировано, пока замечания не исправлены, подтверждённые записи экспортируются в CSV.",
          "Главная страница Primary Docs Review: документы сначала готовы к проверке, и только потом к экспорту.",
        ],
      },
      {
        tag: "Образование / LMS",
        desc: "Система управления обучением для онлайн-школы английского — уроки, расписание и персонализированный учебный процесс. Выросла из учебного проекта в рабочий продукт.",
        tech: ["React.js", "Node.js", "MongoDB"],
        demoLabel: "Живой сайт",
        demoNote: null,
        imageAlt: "Лендинг Adil School в рамке браузера: запустите свою онлайн-школу английского.",
        imageAlts: [
          "Лендинг Adil School в рамке браузера: запустите свою онлайн-школу английского.",
          "Всё, что нужно преподавателю: курсы, ученики, тесты, сертификаты, платежи и аналитика.",
          "Запуск в четыре шага: создать школу, добавить курс, пригласить учеников, принимать оплату.",
        ],
      },
      {
        tag: "Сайт юридической фирмы",
        desc: "Сайт для юридической фирмы. Моя роль: UI/UX, структура страниц и визуальная часть интерфейса.",
        tech: ["UI/UX", "Структура страниц", "Визуальный дизайн"],
        demoLabel: "Живой сайт",
        demoNote: null,
        imageAlt: "Кейс-постер сайта Kancelaria Hasso: экраны для компьютера и телефона, палитра и услуги.",
        imageAlts: null,
      },
    ],
    ctaWatermark: "дальше?",
    ctaLabel: "Ваш проект — (07)",
    ctaHeadlinePre: "Есть процесс, который стоит ",
    ctaHeadlineHi: "автоматизировать?",
    processMeta: ["Как я работаю", "Процесс — 04"],
    processEyebrow: "Как я работаю",
    processHeadline: "Четыре шага. Никакой магии.",
    processHighlight: "шага",
    processSub: "Листайте — линия заполняется по мере прокрутки. Нажмите на шаг, чтобы перейти к нему.",
    steps: [
      { title: "Понять", text: "Понять бизнес и его задачи." },
      { title: "Спроектировать", text: "Определить подходящее цифровое решение." },
      { title: "Разработать", text: "Разработать и интегрировать систему." },
      { title: "Запустить", text: "Развернуть, протестировать и улучшить." },
    ],
    stepOf: (current, total) => `Шаг ${current} из ${total}`,
    techMeta: ["Стек", "Инструменты — 04"],
    techEyebrow: "Стек технологий",
    techHeadline: "Стек, на котором я разрабатываю.",
    techHighlight: "Стек",
    techGroups: ["Фронтенд", "Бэкенд", "База данных", "Другое"],
    techGroupAria: (group) => `Технологии: ${group}`,
    aboutMeta: ["Обо мне", "Разработчик"],
    aboutEyebrow: "Обо мне",
    aboutImgAlt: "Адил за работой: School English LMS открыта на ноутбуке рядом со своим кодом.",
    aboutFigCaption: "LMS, открытая рядом со своим кодом",
    aboutP1Pre: "Я разработчик, который создаёт ",
    aboutP1Hi: "практичные",
    aboutP1Post: " цифровые продукты и AI-решения для бизнеса — автоматизации и интеграции, которые экономят время, отвечают клиентам и упрощают повседневную работу.",
    aboutP2: "Работаю с клиентами напрямую и создаю индивидуальные решения — без шаблонных подходов. От дизайна и фронтенда через бэкенд до деплоя, а после запуска — техническая поддержка, исправление ошибок и дальнейшее развитие. Стоимость ниже, чем у крупных аутсорсинговых компаний.",
    aboutQuote: "Меньше, но лучше: одно понятное решение, сделанное хорошо, вместо множества недоделанных функций.",
    contactMeta: ["Контакт", "Следующий шаг"],
    contactHeadline: "Есть процесс, который стоит автоматизировать?",
    contactHighlight: "автоматизировать",
    contactSub: "Превратим его в умное цифровое решение.",
    emailButton: "Почта",
    footerLine: "© 2026 ADIL — AI-автоматизация и full-stack разработка",
    backToTop: "Наверх",
  },
};
