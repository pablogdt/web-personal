/* Single source of truth for the site's content. Every string that changes by language is {en, es}. */
window.CONTENT = {
  name: "Pablo Gómez del Torno",
  handle: "pablogdt",
  domain: "pablogomezdeltorno.es",
  location: "Oviedo, Asturias",
  role: { en: "Software Architect", es: "Arquitecto de software" },
  lede: {
    en: "I connect travel platforms to each other, design the systems that carry those connections, and bring AI into the way teams build software.",
    es: "Conecto plataformas de viajes entre sí, diseño los sistemas que sostienen esas conexiones y llevo la IA a la forma en que los equipos construyen software."
  },
  since: 2014,
  email: "pablogdt@gmail.com",
  links: {
    linkedin: "https://www.linkedin.com/in/pablogomezdeltorno/",
    github: "https://github.com/pablogdt"
  },

  lines: [
    { id: "dev", title: { en: "Developer", es: "Developer" },
      text: { en: "Java and Kotlin on the JVM for over ten years: high-transaction booking at Hotelbeds, the ancillaries platform at lastminute.com.",
              es: "Más de diez años con Java y Kotlin sobre la JVM: reservas de alto volumen en Hotelbeds y la plataforma de ancillaries de lastminute.com." } },
    { id: "arch", title: { en: "Architect", es: "Arquitecto" },
      text: { en: "Software architect at Diverger, working for Inditex. Before that, I defined third-party integration platforms at Amadeus and Eccocar and led the teams that built them.",
              es: "Arquitecto de software en Diverger, trabajando para Inditex. Antes definí plataformas de integración con terceros en Amadeus y en Eccocar, y lideré a los equipos que las construyeron." } },
    { id: "ai", title: { en: "AI engineering", es: "Ingeniería con IA" },
      text: { en: "Drove Claude Code adoption across lastminute.com engineering. In my own projects, an agent turns GitHub issues into branches and pull requests.",
              es: "Impulsé la adopción de Claude Code en la ingeniería de lastminute.com. En mis proyectos, un agente convierte issues de GitHub en ramas y pull requests." } }
  ],

  experience: [
    { id: "diverger", company: "Diverger", role: "Software Architect · Inditex", client: "Inditex",
      from: "2026-10", to: null, tags: ["dev", "arch"],
      domain: { en: "Software architecture for Inditex", es: "Arquitectura de software para Inditex" },
      bullets: {
        en: ["Software architect at Diverger, working for Inditex."],
        es: ["Arquitecto de software en Diverger, trabajando para Inditex."] } },
    { id: "lastminute", company: "lastminute.com", role: "Senior Software Engineer · Ancillaries",
      from: "2023-09", to: "2026-08", tags: ["dev", "ai"],
      domain: { en: "Ancillaries API", es: "API de ancillaries" },
      bullets: {
        en: ["Built the platform that lets API consumers add ancillaries to their trips.",
             "Java, Kotlin, AWS, MySQL, Redis and Kafka.",
             "Drove adoption of Claude Code as an AI enablement tool across the company."],
        es: ["Construí la plataforma que permite a los consumidores de la API añadir ancillaries a sus viajes.",
             "Java, Kotlin, AWS, MySQL, Redis y Kafka.",
             "Impulsé la adopción de Claude Code como herramienta de IA en toda la compañía."] } },
    { id: "eccocar", company: "Eccocar", role: "Senior Software Engineer · Architect · Tech Lead",
      from: "2022-01", to: "2023-08", tags: ["dev", "arch"],
      domain: { en: "Car rental suppliers", es: "Proveedores de alquiler de coches" },
      bullets: {
        en: ["Analysed and defined a new third-party integration platform for car rental.",
             "Technical leadership and mentoring for the engineering team."],
        es: ["Análisis y definición de una nueva plataforma de integración con terceros para alquiler de coches.",
             "Liderazgo técnico y mentoring del equipo de ingeniería."] } },
    { id: "atsistemas", company: { en: "knowmad mood (then atSistemas)", es: "knowmad mood (entonces atSistemas)" }, role: "Senior Software Engineer · Inditex", client: "Inditex",
      from: "2021-03", to: "2022-01", tags: ["dev"],
      domain: { en: "Real-time streams for Inditex", es: "Streams en tiempo real para Inditex" },
      bullets: {
        en: ["Real-time data stream processing for Inditex.", "A new alerting platform for Inditex."],
        es: ["Procesamiento de flujos de datos en tiempo real para Inditex.", "Nueva plataforma de alertas para Inditex."] } },
    { id: "amadeus", company: "Amadeus · Travel IMS", role: "Senior Software Engineer · Architect · Team Lead",
      from: "2017-04", to: "2021-03", tags: ["dev", "arch"],
      domain: { en: "Activities, hotels, flights, transfers", es: "Actividades, hoteles, vuelos, traslados" },
      bullets: {
        en: ["Analysed and defined a new third-party integration platform.",
             "Connected third-party suppliers across products: activities, hotels, flights and transfers.",
             "Team lead for a year: delivery, growing the team, coordination with other leads."],
        es: ["Análisis y definición de una nueva plataforma de integración con terceros.",
             "Conexión de proveedores externos en distintos productos: actividades, hoteles, vuelos y traslados.",
             "Team lead durante un año: entregas, crecimiento del equipo y coordinación con otros leads."] } },
    { id: "hotelbeds", company: "Hotelbeds", role: "Software Engineer",
      from: "2014-06", to: "2017-03", tags: ["dev"],
      domain: { en: "Hotel sales platform", es: "Plataforma de venta hotelera" },
      bullets: {
        en: ["New features for the online sales platform, in a high-transaction environment where performance mattered."],
        es: ["Nuevas funcionalidades para la plataforma de venta online, en un entorno de alto volumen de transacciones donde el rendimiento importaba."] } },
    { id: "early", company: { en: "Before 2014", es: "Antes de 2014" }, role: "",
      from: "2008-06", to: "2014-06", tags: ["dev"], early: true,
      domain: { en: "Early career", es: "Primeros años" },
      bullets: {
        en: ["AdMargin (advertising software, backend and frontend), Mecalux (software testing), research on home automation and robotics at the University of Oviedo, and data analysis at HC Energía."],
        es: ["AdMargin (software de publicidad, backend y frontend), Mecalux (testing de software), investigación en domótica y robótica en la Universidad de Oviedo y análisis de datos en HC Energía."] } }
  ],

  projects: [
    { id: "trailtag", tag: "dev", title: { en: "TrailTag", es: "TrailTag" },
      text: { en: "An Android app for the mountains, which I build and maintain in my own time.",
              es: "Una app Android para la montaña, que desarrollo y mantengo en mi tiempo libre." },
      link: "https://github.com/pablogdt/trailtag-android", linkText: { en: "View on GitHub", es: "Ver en GitHub" } },
    { id: "agent", tag: "ai", title: { en: "Issue-to-PR agent", es: "Agente de issue a PR" },
      text: { en: "Claude Code and PowerShell read issues labelled “todo”, create a branch, implement the change, push it and open the pull request for my review.",
              es: "Claude Code y PowerShell leen las issues etiquetadas «todo», crean una rama, implementan el cambio, lo suben y abren la pull request para que yo la revise." },
      link: "https://github.com/pablogdt/trailtag-android/pulls", linkText: { en: "See the pull requests", es: "Ver las pull requests" } },
    { id: "cv", tag: "arch", title: { en: "CV as code", es: "CV como código" },
      text: { en: "One shared data module renders my CV in five visual styles, so the content lives in one place.",
              es: "Un único módulo de datos genera mi CV en cinco estilos visuales, así el contenido vive en un solo sitio." },
      link: "https://github.com/pablogdt/cv", linkText: { en: "View on GitHub", es: "Ver en GitHub" } }
  ],

  tools: [
    { tag: "dev",  title: { en: "Languages and frameworks", es: "Lenguajes y frameworks" }, items: ["Java", "Kotlin", "Spring Boot", "JavaScript", "Android"] },
    { tag: "arch", title: { en: "Architecture and integration", es: "Arquitectura e integración" }, items: ["Microservices", "REST", "SOAP", "Kafka", "Redis", "Hazelcast"] },
    { tag: "arch", title: { en: "Cloud and DevOps", es: "Cloud y DevOps" }, items: ["AWS", "GCP", "Docker", "Kubernetes", "Jenkins", "GitHub Actions", "Maven"] },
    { tag: "dev",  title: { en: "Data", es: "Datos" }, items: ["MySQL", "PostgreSQL", "Oracle", "MongoDB", "JPA"] },
    { tag: "dev",  title: { en: "Quality and observability", es: "Calidad y observabilidad" }, items: ["JUnit", "Mockito", "Sonar", "Datadog"] },
    { tag: "ai",   title: { en: "AI", es: "IA" }, items: ["Claude Code", { en: "Custom Claude skills", es: "Skills propias de Claude" }, { en: "Agentic workflows", es: "Flujos agénticos" }, "GitHub Copilot"] }
  ],

  education: [
    { title: { en: "MSc in Web Engineering", es: "Máster en Ingeniería Web" }, where: { en: "University of Oviedo", es: "Universidad de Oviedo" }, years: "2009 – 2011" },
    { title: { en: "Computer Systems Engineering", es: "Ingeniería Técnica en Informática de Sistemas" }, where: { en: "University of Oviedo", es: "Universidad de Oviedo" }, years: "2003 – 2008" }
  ],
  languages: { en: "Spanish, native. English, C1 (Cambridge First Certificate).", es: "Español, nativo. Inglés, C1 (Cambridge First Certificate)." },

  contactPitch: {
    en: "Working on travel integrations, platform architecture or AI in your engineering team? Write to me.",
    es: "¿Integraciones de viajes, arquitectura de plataformas o IA en tu equipo de ingeniería? Escríbeme."
  }
};

/* Shared helpers: language + theme, persisted per visitor. */
window.SITE = (function () {
  var C = window.CONTENT, root = document.documentElement;
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  var lang = store("lang") || ((navigator.language || "").toLowerCase().indexOf("es") === 0 ? "es" : "en");
  var themeChoice = store("theme"); // null = follow system
  var mq = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  var listeners = [];
  function t(v) { return v && typeof v === "object" && !Array.isArray(v) && ("en" in v) ? v[lang] : v; }
  function theme() { return themeChoice || (mq && mq.matches ? "dark" : "light"); }
  function applyTheme() { root.setAttribute("data-theme", theme()); listeners.forEach(function (f) { f("theme"); }); }
  function setLang(l) { lang = l; store("lang", l); root.setAttribute("lang", l); listeners.forEach(function (f) { f("lang"); }); }
  function toggleTheme() { themeChoice = theme() === "dark" ? "light" : "dark"; store("theme", themeChoice); applyTheme(); }
  function fmt(ym) {
    if (!ym) return lang === "es" ? "actualidad" : "present";
    var p = ym.split("-"), m = +p[1] - 1;
    var en = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
    var es = ["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"];
    return (lang === "es" ? es : en)[m] + " " + p[0];
  }
  if (mq && mq.addEventListener) mq.addEventListener("change", function () { if (!themeChoice) applyTheme(); });
  root.setAttribute("lang", lang);
  applyTheme();
  return {
    C: C, t: t, fmt: fmt,
    get lang() { return lang; }, setLang: setLang,
    get theme() { return theme(); }, toggleTheme: toggleTheme,
    on: function (f) { listeners.push(f); },
    esc: function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  };
})();
