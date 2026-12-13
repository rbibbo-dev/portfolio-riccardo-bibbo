/* ==========================================================================
   DATI DEL PORTFOLIO — modifica SOLO questo file per aggiornare il sito.
   ========================================================================== */

const SITE = {
  nome: "Riccardo Bibbò",
  // Contatti spezzati: i robot che raccolgono email dalle pagine non li trovano scritti per intero
  email: ["riccardobibbo5", "gmail.com"].join("@"),
  telefono: ["+39", "351", "550", "8567"].join(" "),
  whatsapp: ["39", "3515508567"].join(""),
  luogo: "Castelvetere in Val Fortore (BN)",
  github: "https://github.com/rbibbo-dev",    // es. "https://github.com/tuo-utente"
  linkedin: "https://www.linkedin.com/in/riccardo-bibb%C3%B2-264ba925a/",  // es. "https://www.linkedin.com/in/tuo-profilo"
  cv: "assets/CV_Riccardo_Bibbo.pdf",
  inizioFormazione: 2023,
  oreCorsiWeb: 260   // 130h Frontend + 130h Backend (Musa Formazione)
};

/* Frasi che ruotano sotto il nome */
const RUOLI = [
  "Full-Stack Software Developer",
  "Java · Spring Boot",
  "React · Next.js",
  "PHP · Laravel",
  "API REST · MySQL · MongoDB",
  "Docker · CI/CD"
];

/* Gruppi dello stack */
const GRUPPI = {
  lang: { it: "Linguaggi", en: "Languages" },
  fw:   { it: "Framework", en: "Frameworks" },
  lib:  { it: "Librerie", en: "Libraries" },
  db:   { it: "Database", en: "Databases" },
  arch: { it: "Architetture & API", en: "Architecture & APIs" },
  devops: { it: "DevOps & Cloud", en: "DevOps & Cloud" },
  ai:   { it: "AI", en: "AI" },
  sec:  { it: "Sicurezza & Test", en: "Security & Testing" }
};

/* s: 1 = competenza consolidata (dal CV: Hard Skill)  |  0 = in studio nel percorso ITS 2025–2027 */
const STACK = [
  { n: "HTML", g: "lang", s: 1 }, { n: "CSS", g: "lang", s: 1 }, { n: "JavaScript", g: "lang", s: 1 }, { n: "PHP", g: "lang", s: 1 },
  { n: "Java 21", g: "lang", s: 0 }, { n: "TypeScript", g: "lang", s: 0 }, { n: "SQL", g: "lang", s: 0 },

  { n: "Laravel", g: "fw", s: 1 }, { n: "Bootstrap", g: "fw", s: 1 }, { n: "Angular", g: "fw", s: 1 },
  { n: "Spring Boot", g: "fw", s: 0 }, { n: "Jakarta EE", g: "fw", s: 0 }, { n: "Next.js", g: "fw", s: 0 },

  { n: "React", g: "lib", s: 1 }, { n: "Redux", g: "lib", s: 1 }, { n: "Sass", g: "lib", s: 1 }, { n: "Gulp", g: "lib", s: 1 },

  { n: "MySQL", g: "db", s: 1 }, { n: "MongoDB", g: "db", s: 1 },
  { n: "JPA / Hibernate", g: "db", s: 0 },

  { n: "UML", g: "arch", s: 1 }, { n: "Linux", g: "arch", s: 1 },
  { n: "REST + OpenAPI", g: "arch", s: 0 }, { n: "Microservizi", g: "arch", s: 0 }, { n: "Domain-Driven Design", g: "arch", s: 0 }, { n: "Apache Kafka", g: "arch", s: 0 },

  { n: "Docker", g: "devops", s: 0 }, { n: "Kubernetes", g: "devops", s: 0 }, { n: "GitHub Actions", g: "devops", s: 0 },
  { n: "Terraform", g: "devops", s: 0 }, { n: "Prometheus", g: "devops", s: 0 }, { n: "Grafana", g: "devops", s: 0 },

  { n: "Prompt Engineering", g: "ai", s: 0 }, { n: "RAG", g: "ai", s: 0 }, { n: "Spring AI", g: "ai", s: 0 }, { n: "LangChain4j", g: "ai", s: 0 },

  { n: "OWASP Top 10", g: "sec", s: 0 }, { n: "JWT / OAuth2", g: "sec", s: 0 }, { n: "JUnit 5", g: "sec", s: 0 }, { n: "Mockito", g: "sec", s: 0 }
];

/* Percorso formativo (dal CV) */
const PERCORSO = [
  {
    anni: "2025 – 2027", stato: "now", luogo: "Roma",
    ente: "ITS Digital Lazio",
    titolo: { it: "Certificazione Full-Stack Software Developer", en: "Full-Stack Software Developer Certification" },
    moduli: [
      { t: { it: "Programmazione e Sviluppo Java", en: "Java Programming & Development" },
        d: { it: "Introduzione alla programmazione, Java Base e Avanzato (Java 21), OOP, SOLID Principles, Design Patterns e testing con JUnit 5 e Mockito.",
             en: "Programming fundamentals, core and advanced Java (Java 21), OOP, SOLID principles, design patterns and testing with JUnit 5 and Mockito." } },
      { t: { it: "Backend Enterprise", en: "Enterprise Backend" },
        d: { it: "Spring Boot 3/4 e Jakarta EE, sviluppo di API REST production-ready con OpenAPI, Spring Data JPA, transazioni e sicurezza (JWT, OAuth2).",
             en: "Spring Boot 3/4 and Jakarta EE, production-ready REST APIs with OpenAPI, Spring Data JPA, transactions and security (JWT, OAuth2)." } },
      { t: { it: "Database e Data Management", en: "Databases & Data Management" },
        d: { it: "SQL avanzato, modellazione ER, ORM con JPA/Hibernate, database NoSQL (MongoDB) e ottimizzazione delle performance.",
             en: "Advanced SQL, ER modelling, ORM with JPA/Hibernate, NoSQL databases (MongoDB) and performance tuning." } },
      { t: { it: "Frontend Moderno e Integrazione Full-Stack", en: "Modern Frontend & Full-Stack Integration" },
        d: { it: "HTML5, CSS3 avanzato, JavaScript ES2025, TypeScript, React 18+ e Next.js 15 con integrazione end-to-end al backend Java.",
             en: "HTML5, advanced CSS3, JavaScript ES2025, TypeScript, React 18+ and Next.js 15 with end-to-end integration with the Java backend." } },
      { t: { it: "Architetture Enterprise e Microservizi", en: "Enterprise Architecture & Microservices" },
        d: { it: "Domain-Driven Design, Event Storming, architetture a microservizi con Spring Cloud e event-driven con Apache Kafka.",
             en: "Domain-Driven Design, Event Storming, microservices with Spring Cloud and event-driven architectures with Apache Kafka." } },
      { t: { it: "Integrazione AI e Generative AI", en: "AI & Generative AI Integration" },
        d: { it: "Fondamenti di LLM, Prompt Engineering, integrazione con Spring AI e LangChain4j, RAG e sistemi multi-agente con tool calling.",
             en: "LLM fundamentals, prompt engineering, integration with Spring AI and LangChain4j, RAG and multi-agent systems with tool calling." } },
      { t: { it: "DevOps, CI/CD e Cloud", en: "DevOps, CI/CD & Cloud" },
        d: { it: "Containerizzazione con Docker e Kubernetes, pipeline CI/CD con GitHub Actions, Infrastructure as Code con Terraform e monitoring (Prometheus, Grafana).",
             en: "Containerisation with Docker and Kubernetes, CI/CD pipelines with GitHub Actions, Infrastructure as Code with Terraform and monitoring (Prometheus, Grafana)." } },
      { t: { it: "Sicurezza, Performance ed Etica", en: "Security, Performance & Ethics" },
        d: { it: "OWASP Top 10, hardening enterprise, performance tuning JVM, AI Act e protezione da attacchi specifici ai modelli GenAI.",
             en: "OWASP Top 10, enterprise hardening, JVM performance tuning, the AI Act and protection against attacks targeting GenAI models." } }
    ],
    righe: {
      it: ["Certificazione EIPASS (European Informatics Passport).", "Competente nell'amministrazione e operatività in sistemi Linux.", "Impiego le metodologie UML per la modellazione dei processi e l'architettura dei sistemi."],
      en: ["EIPASS certification (European Informatics Passport).", "Skilled in Linux system administration and operations.", "I use UML to model processes and system architecture."]
    }
  },
  {
    anni: "2024 – 2025", luogo: "Napoli",
    ente: "C.L.A.A.I. FORM",
    titolo: { it: "Certificato di qualifica professionale Analista Programmatore · EQF 5", en: "Professional qualification: Analyst Programmer · EQF 5" },
    righe: {
      it: ["Programmazione: logica di programmazione, strutture di controllo e dati.",
           "Database: funzioni e linguaggi dei database relazionali.",
           "Sviluppo software: linguaggi convenzionali e OOP, strumenti CASE.",
           "Inglese tecnico: padronanza della terminologia specifica."],
      en: ["Programming: programming logic, control and data structures.",
           "Databases: functions and languages of relational databases.",
           "Software development: conventional languages and OOP, CASE tools.",
           "Technical English: command of specialist terminology."]
    }
  },
  {
    anni: "2023 – 2024", luogo: "Roma",
    ente: "Musa Formazione",
    titolo: { it: "Corso Full-Stack Web Developer", en: "Full-Stack Web Developer Course" },
    righe: {
      it: ["Certificazioni: IC-PHP, ITS JavaScript, HTML & CSS.", "Frontend Developer · 130 ore", "Backend Developer · 130 ore"],
      en: ["Certifications: IC-PHP, ITS JavaScript, HTML & CSS.", "Frontend Developer · 130 hours", "Backend Developer · 130 hours"]
    }
  },
  {
    anni: "2018 – 2019", luogo: "Vinchiaturo (CB)",
    ente: "IISS Bojano · IPSEOA",
    titolo: { it: "Diploma di scuola secondaria di II grado", en: "Upper secondary school diploma" }
  }
];

/* PROGETTI — aggiungi qui i tuoi lavori: la sezione compare da sola quando l'elenco non è vuoto.
   Esempio (copia, togli i commenti e compila):

   {
     nome: "Nome progetto",
     descrizione: { it: "Cosa fa e quale problema risolve.", en: "What it does and which problem it solves." },
     tecnologie: ["Laravel", "MySQL", "Bootstrap"],
     codice: "https://github.com/...",   // opzionale
     demo: "https://...",                // opzionale
     immagine: "assets/progetto1.jpg"    // opzionale (consigliato 1200x750)
   }
*/
const PROGETTI = [];

/* Testi dell'interfaccia */
const I18N = {
  it: {
    skip: "Vai al contenuto",
    "nav.stack": "Stack", "nav.percorso": "Percorso", "nav.profilo": "Profilo", "nav.progetti": "Progetti", "nav.contatti": "Contatti",
    "ui.menu": "Menu", "ui.theme": "Cambia tema", "ui.lang": "Switch to English", "ui.langShort": "EN",
    "hero.kicker": "Portfolio",
    "hero.lead": "Sviluppo siti e applicazioni web dinamiche con HTML, CSS, JavaScript e Laravel, e sto costruendo competenze full-stack enterprise con Java, Spring Boot, React e DevOps. Mi muovo tra problem solving e creatività.",
    "hero.cv": "Scarica il CV", "hero.contact": "Parliamone", "hero.hint": "Prova il terminale →",
    "stat.anni": "anni di formazione continua", "stat.ore": "ore di corsi full-stack web", "stat.moduli": "moduli nel percorso ITS", "stat.tech": "tecnologie nello stack",
    "stack.title": "Stack tecnologico", "stack.sub": "Filtra per categoria o per livello. Il puntino pieno indica una competenza consolidata, quello tratteggiato una tecnologia che sto studiando nel percorso ITS.",
    "stack.all": "Tutto", "stack.done": "Consolidato", "stack.now": "In studio", "stack.any": "Tutti i livelli", "stack.count": "tecnologie",
    "path.title": "Percorso formativo", "path.now": "In corso", "path.modules": "Moduli del percorso",
    "prof.title": "Come lavoro",
    "soft1.t": "Comunicazione & Problem Solving", "soft1.d": "Efficace nel comunicare e risolvere problemi con un approccio collaborativo e proattivo.",
    "soft2.t": "Gestione & Affidabilità", "soft2.d": "Abile nella gestione del tempo e delle priorità, con forte propensione all'apprendimento continuo.",
    "lang.title": "Lingue", "lang.en": "Inglese", "lang.lvl": "Livello B1",
    "proj.title": "Progetti", "proj.code": "Codice", "proj.demo": "Demo",
    "contact.title": "Costruiamo qualcosa insieme?", "contact.sub": "Scrivimi o chiamami: rispondo appena posso.",
    "contact.copy": "Copia email", "contact.copied": "Copiata!", "contact.call": "Chiama", "contact.wa": "WhatsApp", "contact.where": "Dove sono",
    "foot.note": "Tutti i diritti riservati. Nessun cookie, nessun tracciamento.", "foot.top": "Torna su ↑",
    "pal.ph": "Cerca una sezione o un comando…", "pal.empty": "Nessun risultato", "pal.nav": "Vai a", "pal.act": "Azioni",
    "pal.theme": "Cambia tema chiaro/scuro", "pal.lang": "Passa all'inglese", "pal.cv": "Scarica il CV", "pal.mail": "Copia l'email", "pal.hint": "↑↓ naviga · Invio seleziona · Esc chiude",
    "term.title": "terminale — scrivi un comando",
    "term.welcome": "Ciao, sono Riccardo. Scrivi 'help' per vedere i comandi, oppure tocca un suggerimento qui sotto.",
    "term.help": ["Comandi disponibili:", "  about      chi sono", "  skills     lo stack, per categoria", "  edu        il mio percorso", "  projects   i progetti", "  contact    come raggiungermi", "  cv         scarica il CV", "  theme      cambia tema (dark/light)", "  lang       cambia lingua (it/en)", "  clear      pulisce lo schermo"],
    "term.unknown": "comando non trovato. Scrivi 'help'.",
    "term.noProj": "I progetti arriveranno presto. Intanto guarda lo stack con 'skills'.",
    "term.cv": "Sto scaricando il CV…", "term.sudo": "Bel tentativo. Qui non servono permessi da root 😉",
    "term.ph": "scrivi un comando…", "term.theme": "Tema impostato:", "term.lang": "Lingua impostata:",
    "palette.open": "Apri la ricerca rapida"
  },
  en: {
    skip: "Skip to content",
    "nav.stack": "Stack", "nav.percorso": "Path", "nav.profilo": "Profile", "nav.progetti": "Projects", "nav.contatti": "Contact",
    "ui.menu": "Menu", "ui.theme": "Toggle theme", "ui.lang": "Passa all'italiano", "ui.langShort": "IT",
    "hero.kicker": "Portfolio",
    "hero.lead": "I build dynamic websites and web apps with HTML, CSS, JavaScript and Laravel, and I'm growing my enterprise full-stack skills with Java, Spring Boot, React and DevOps. I sit between problem solving and creativity.",
    "hero.cv": "Download CV", "hero.contact": "Let's talk", "hero.hint": "Try the terminal →",
    "stat.anni": "years of continuous training", "stat.ore": "hours of full-stack web courses", "stat.moduli": "modules in the ITS programme", "stat.tech": "technologies in the stack",
    "stack.title": "Tech stack", "stack.sub": "Filter by category or level. A solid dot is a consolidated skill, a dashed one is a technology I'm currently studying in the ITS programme.",
    "stack.all": "All", "stack.done": "Consolidated", "stack.now": "Studying", "stack.any": "All levels", "stack.count": "technologies",
    "path.title": "Education path", "path.now": "Ongoing", "path.modules": "Programme modules",
    "prof.title": "How I work",
    "soft1.t": "Communication & Problem Solving", "soft1.d": "Effective at communicating and solving problems with a collaborative, proactive approach.",
    "soft2.t": "Management & Reliability", "soft2.d": "Good at managing time and priorities, with a strong drive for continuous learning.",
    "lang.title": "Languages", "lang.en": "English", "lang.lvl": "Level B1",
    "proj.title": "Projects", "proj.code": "Code", "proj.demo": "Demo",
    "contact.title": "Shall we build something together?", "contact.sub": "Write or call me: I'll reply as soon as I can.",
    "contact.copy": "Copy email", "contact.copied": "Copied!", "contact.call": "Call", "contact.wa": "WhatsApp", "contact.where": "Based in",
    "foot.note": "All rights reserved. No cookies, no tracking.", "foot.top": "Back to top ↑",
    "pal.ph": "Search a section or command…", "pal.empty": "No results", "pal.nav": "Go to", "pal.act": "Actions",
    "pal.theme": "Toggle light/dark theme", "pal.lang": "Switch to Italian", "pal.cv": "Download CV", "pal.mail": "Copy email", "pal.hint": "↑↓ move · Enter select · Esc close",
    "term.title": "terminal — type a command",
    "term.welcome": "Hi, I'm Riccardo. Type 'help' to see the commands, or tap a suggestion below.",
    "term.help": ["Available commands:", "  about      who I am", "  skills     the stack, by category", "  edu        my education path", "  projects   projects", "  contact    how to reach me", "  cv         download my CV", "  theme      switch theme (dark/light)", "  lang       switch language (it/en)", "  clear      clear the screen"],
    "term.unknown": "command not found. Type 'help'.",
    "term.noProj": "Projects are coming soon. Meanwhile, check the stack with 'skills'.",
    "term.cv": "Downloading the CV…", "term.sudo": "Nice try. No root permissions needed here 😉",
    "term.ph": "type a command…", "term.theme": "Theme set:", "term.lang": "Language set:",
    "palette.open": "Open quick search"
  }
};
