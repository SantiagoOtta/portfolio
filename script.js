/* === PORTFOLIO SCRIPT === */

// --- Translations ---
const i18n = {
  es: {
    "nav.about": "Sobre mí",
    "nav.education": "Formación",
    "nav.skills": "Skills",
    "nav.projects": "Proyectos",
    "nav.experience": "Experiencia",
    "nav.contact": "Contacto",
    "hero.summary":
      "Backend developer · Java, Python y SQL. Automatizo flujos de datos y administro bases de datos PostgreSQL en la Universidad de Buenos Aires (UBA). Estudiante de 3er año de la Tecnicatura en Desarrollo de Software (UADE).",
    "hero.btn.projects": "Ver proyectos",
    "hero.btn.contact": "Contactame",
    "hero.btn.cv": "Descargar CV",
    "about.tag": "01 // about",
    "about.title": "Sobre mí",
    "about.lead":
      "Soy un desarrollador backend que actualmente trabaja principalmente en automatización de procesos y búsqueda de soluciones a problemas técnicos.",
    "about.body":
      "Estudio la Tecnicatura en Desarrollo de Software en UADE, donde estoy construyendo las bases formales que complementan mi experiencia práctica. Este año cursé Programación 2 y Paradigma Orientado a Objetos en Java, y como trabajo final desarrollamos en equipo El Limbo, un juego de rol con interfaz gráfica en Swing.",
    "about.interests.label": "Intereses tech",
    "about.interest.1": "Automatización de procesos",
    "about.interest.2": "Backend development",
    "about.interest.3": "Bases de datos relacionales",
    "about.interest.4": "Linux & scripting",
    "about.interest.5": "OOP & diseño de software",
    "about.interest.6": "Open source",
    "about.strengths.label": "Fortalezas",
    "about.strength.1": "Trabajo en equipo con Git: ramas y pull requests",
    "about.strength.2": "Comunicación con áreas no técnicas",
    "about.strength.3": "Programas en producción usados por distintas áreas",
    "about.strength.4": "Testing y control de calidad",
    "edu.tag": "02 // educación",
    "edu.title": "Formación",
    "edu.period": "2023 — presente",
    "edu.degree": "Tecnicatura en Desarrollo de Software",
    "edu.institution": "UADE — Universidad Argentina de la Empresa",
    "edu.desc":
      "Formación en programación, bases de datos y diseño de software. Cursadas destacadas: Programación 1 (Python), Programación 2 y Paradigma Orientado a Objetos (Java). Egreso previsto: fines de 2027.",
    "edu.status": "En cursada",
    "skills.tool.networks": "Redes de datos",
    "cert.status": "Certificación",
    "cert.b2.title": "B2 First (FCE)",
    "cert.b2.issuer": "Cambridge English",
    "cert.b2.desc": "Certificación internacional de inglés, nivel B2.",
    "cert.ccna.title": "CCNA: Introduction to Networks",
    "cert.ccna.issuer": "Cisco Networking Academy",
    "cert.ccna.desc":
      "Fundamentos de redes: modelos OSI y TCP/IP, direccionamiento IP, switching y routing básicos.",
    "skills.tag": "03 // skills",
    "skills.title": "Habilidades",
    "skills.group.languages": "Lenguajes",
    "skills.group.tools": "Tecnologías & Herramientas",
    "skills.group.soft": "Soft Skills",
    "skills.group.spoken": "Idiomas",
    "skills.soft.comm.title": "Comunicación con áreas no técnicas",
    "skills.soft.comm.desc":
      "Coordino con perfiles técnicos y no técnicos: desde QA en Shoppear hasta los departamentos del Rectorado en la UBA.",
    "skills.soft.improve.title": "Trabajo en equipo con Git",
    "skills.soft.improve.desc":
      "Desarrollo en equipo con ramas y pull requests: El Limbo, Gestión de Estacionamiento y los TDAs de Programación 2.",
    "skills.lang.es": "Español",
    "skills.lang.esLevel": "Nativo",
    "skills.lang.en": "Inglés",
    "skills.lang.enLevel": "B2 (First Certificate)",
    "skills.lang.pt": "Portugués",
    "skills.lang.ptLevel": "Básico",
    "projects.tag": "04 // proyectos",
    "projects.title": "Proyectos destacados",
    "projects.parking.type": "Sistema de gestión · UADE",
    "projects.parking.title": "Sistema de Gestión de Estacionamiento",
    "projects.parking.desc":
      "Aplicación en Python desarrollada en equipo para la UADE que automatiza la administración de un estacionamiento: control de ocupación en tiempo real, registro de ingresos/egresos, cálculo dinámico de tarifas por tipo de vehículo, reservas con validación de disponibilidad y roles diferenciados de administrador y cliente.",
    "projects.parking.learning": "→ Aprendizaje clave:",
    "projects.parking.learningText":
      "Diseño modular con persistencia, roles de usuario y testing automatizado en equipo.",
    "projects.limbo.type": "Juego · Java",
    "projects.limbo.title": "El Limbo",
    "projects.limbo.desc":
      "Juego de rol por turnos desarrollado en equipo como trabajo final de Paradigma Orientado a Objetos (UADE). Interfaz gráfica en Swing, combate con debilidades elementales, bosques generados con recursión, guardado de partidas y la lógica del juego corriendo en un hilo aparte de la interfaz.",
    "projects.limbo.learning": "→ Aprendizaje clave:",
    "projects.limbo.learningText":
      "Diseño orientado a objetos en equipo: jerarquías de clases, patrón Composite y concurrencia entre la lógica y la interfaz.",
    "exp.tag": "05 // experiencia",
    "exp.title": "Experiencia",
    "exp.uba.title": "Desarrollador y Automatización de Datos",
    "exp.uba.company": "Universidad de Buenos Aires (UBA)",
    "exp.uba.period": "Feb 2025 — Presente",
    "exp.uba.desc":
      "Automatización de flujos de datos con Python y PostgreSQL en entornos Linux, reemplazando procesos manuales repetitivos. Desarrollo y mantenimiento de aplicaciones en producción para distintos departamentos del Rectorado. Integrante del equipo de gestión de bases de datos de la universidad. Colaboración en proyectos de modernización institucional.",
    "exp.uba.tag.auto": "Automatización",
    "exp.shoppear.title": "Asistente de QA y Proyectos Digitales",
    "exp.shoppear.company": "Shoppear S.A.",
    "exp.shoppear.period": "Mar 2022 — Dic 2022",
    "exp.shoppear.desc":
      "Testing funcional de aplicaciones web y mobile, con registro y seguimiento de bugs. Coordinación entre perfiles técnicos y no técnicos para el desarrollo de proyectos digitales.",
    "exp.shoppear.tag.testing": "Testing funcional",
    "exp.shoppear.tag.bugs": "Gestión de bugs",
    "exp.shoppear.tag.sdlc": "SDLC",
    "exp.shoppear.tag.projects": "Gestión de proyectos",
    "exp.shoppear.tag.comm": "Comunicación",
    "contact.tag": "06 // contacto",
    "contact.title": "Hablemos!",
    "contact.intro":
      "Estoy abierto a oportunidades de trabajo, prácticas y colaboración en proyectos. Si hay algo en lo que pueda sumar, escribime.",
    "contact.portfolio.label": "Portfolio web",
  },
  en: {
    "nav.about": "About",
    "nav.education": "Education",
    "nav.skills": "Skills",
    "nav.projects": "Projects",
    "nav.experience": "Experience",
    "nav.contact": "Contact",
    "hero.summary":
      "Backend developer · Java, Python and SQL. I automate data workflows and manage PostgreSQL databases at the University of Buenos Aires (UBA). Third-year Software Development student at UADE.",
    "hero.btn.projects": "View projects",
    "hero.btn.contact": "Contact me",
    "hero.btn.cv": "Download CV",
    "about.tag": "01 // about",
    "about.title": "About me",
    "about.lead":
      "I'm a backend developer currently focused on process automation and finding solutions to technical problems.",
    "about.body":
      "I study Software Development at UADE, building the formal foundations that complement my practical experience. This year I took Programming 2 and Object-Oriented Programming in Java, and as our final team project we built El Limbo, a turn-based RPG with a Swing GUI.",
    "about.interests.label": "Tech interests",
    "about.interest.1": "Process automation",
    "about.interest.2": "Backend development",
    "about.interest.3": "Relational databases",
    "about.interest.4": "Linux & scripting",
    "about.interest.5": "OOP & software design",
    "about.interest.6": "Open source",
    "about.strengths.label": "Strengths",
    "about.strength.1": "Teamwork with Git: branches and pull requests",
    "about.strength.2": "Communication with non-technical areas",
    "about.strength.3": "Production software used by several departments",
    "about.strength.4": "Testing and quality assurance",
    "edu.tag": "02 // education",
    "edu.title": "Education",
    "edu.period": "2023 — present",
    "edu.degree": "Software Development Technician Degree",
    "edu.institution": "UADE — Universidad Argentina de la Empresa",
    "edu.desc":
      "Training in programming, databases and software design. Key courses: Programming 1 (Python), Programming 2 and Object-Oriented Programming (Java). Expected graduation: end of 2027.",
    "edu.status": "In progress",
    "skills.tool.networks": "Data networks",
    "cert.status": "Certification",
    "cert.b2.title": "B2 First (FCE)",
    "cert.b2.issuer": "Cambridge English",
    "cert.b2.desc": "International English certification, B2 level.",
    "cert.ccna.title": "CCNA: Introduction to Networks",
    "cert.ccna.issuer": "Cisco Networking Academy",
    "cert.ccna.desc":
      "Networking fundamentals: OSI and TCP/IP models, IP addressing, basic switching and routing.",
    "skills.tag": "03 // skills",
    "skills.title": "Skills",
    "skills.group.languages": "Languages",
    "skills.group.tools": "Technologies & Tools",
    "skills.group.soft": "Soft Skills",
    "skills.group.spoken": "Spoken Languages",
    "skills.soft.comm.title": "Communication with non-technical areas",
    "skills.soft.comm.desc":
      "I work with technical and non-technical people: from QA at Shoppear to the Rectorate departments at UBA.",
    "skills.soft.improve.title": "Teamwork with Git",
    "skills.soft.improve.desc":
      "Team development with branches and pull requests: El Limbo, the parking management system and the Programming 2 data structures.",
    "skills.lang.es": "Spanish",
    "skills.lang.esLevel": "Native",
    "skills.lang.en": "English",
    "skills.lang.enLevel": "B2 (First Certificate)",
    "skills.lang.pt": "Portuguese",
    "skills.lang.ptLevel": "Basic",
    "projects.tag": "04 // projects",
    "projects.title": "Featured projects",
    "projects.parking.type": "Management system · UADE",
    "projects.parking.title": "Parking Management System",
    "projects.parking.desc":
      "Python application developed as a team for UADE that automates parking administration: real-time occupancy control, entry/exit logging, dynamic fare calculation by vehicle type, reservations with availability validation, and differentiated admin and client roles.",
    "projects.parking.learning": "→ Key learning:",
    "projects.parking.learningText":
      "Modular design with persistence, user roles, and automated team testing.",
    "projects.limbo.type": "Game · Java",
    "projects.limbo.title": "El Limbo",
    "projects.limbo.desc":
      "Turn-based RPG built as a team for the Object-Oriented Programming final project at UADE. Swing GUI, elemental-weakness combat, recursively generated forests, save slots, and game logic running on a separate thread from the UI.",
    "projects.limbo.learning": "→ Key learning:",
    "projects.limbo.learningText":
      "Team object-oriented design: class hierarchies, the Composite pattern and concurrency between game logic and UI.",
    "exp.tag": "05 // experience",
    "exp.title": "Experience",
    "exp.uba.title": "Data Automation Developer",
    "exp.uba.company": "Universidad de Buenos Aires (UBA)",
    "exp.uba.period": "Feb 2025 — Present",
    "exp.uba.desc":
      "Automation of data workflows with Python and PostgreSQL on Linux, replacing repetitive manual processes. Development and maintenance of production applications for several Rectorate departments. Member of the university's database management team. Collaboration on institutional modernization projects.",
    "exp.uba.tag.auto": "Automation",
    "exp.shoppear.title": "QA & Digital Projects Assistant",
    "exp.shoppear.company": "Shoppear S.A.",
    "exp.shoppear.period": "Mar 2022 — Dec 2022",
    "exp.shoppear.desc":
      "Functional testing of web and mobile applications, with bug logging and tracking. Coordination between technical and non-technical people to develop digital projects.",
    "exp.shoppear.tag.testing": "Functional testing",
    "exp.shoppear.tag.bugs": "Bug management",
    "exp.shoppear.tag.sdlc": "SDLC",
    "exp.shoppear.tag.projects": "Project management",
    "exp.shoppear.tag.comm": "Communication",
    "contact.tag": "06 // contact",
    "contact.title": "Let's talk!",
    "contact.intro":
      "I'm open to job opportunities, internships, and project collaborations. If there's anything I can contribute, reach out.",
    "contact.portfolio.label": "Portfolio",
  },
};

// --- Language state ---
let currentLang = "es";

const titlesByLang = {
  es: [
    "Backend Developer",
    "Java · Python · SQL",
    "Automatización de datos",
    "Estudiante @ UADE",
  ],
  en: [
    "Backend Developer",
    "Java · Python · SQL",
    "Data automation",
    "Student @ UADE",
  ],
};

let titles = titlesByLang[currentLang];

function setLang(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  titles = titlesByLang[lang];

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    const text = i18n[lang][key];
    if (text !== undefined) el.textContent = text;
  });

  document.querySelectorAll(".lang-opt").forEach((opt) => {
    opt.classList.toggle("active", opt.dataset.lang === lang);
  });

  localStorage.setItem("lang", lang);
}

// --- Typed title effect ---
let titleIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typedEl = document.getElementById("typedTitle");
const TYPING_SPEED = 80;
const DELETE_SPEED = 40;
const PAUSE_BEFORE_DELETE = 2200;
const PAUSE_BEFORE_TYPE = 400;

function typeTitle() {
  if (!typedEl) return;
  const current = titles[titleIndex];

  if (!isDeleting) {
    typedEl.textContent = current.slice(0, charIndex + 1);
    charIndex++;
    if (charIndex === current.length) {
      isDeleting = true;
      setTimeout(typeTitle, PAUSE_BEFORE_DELETE);
      return;
    }
  } else {
    typedEl.textContent = current.slice(0, charIndex - 1);
    charIndex--;
    if (charIndex === 0) {
      isDeleting = false;
      titleIndex = (titleIndex + 1) % titles.length;
      setTimeout(typeTitle, PAUSE_BEFORE_TYPE);
      return;
    }
  }
  setTimeout(typeTitle, isDeleting ? DELETE_SPEED : TYPING_SPEED);
}

// --- Nav scroll effect ---
const nav = document.getElementById("nav");
function handleNavScroll() {
  if (window.scrollY > 20) {
    nav.classList.add("scrolled");
  } else {
    nav.classList.remove("scrolled");
  }
}

// --- Mobile nav toggle ---
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

navToggle?.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

navLinks?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
  });
});

// --- Lang toggle ---
const langToggle = document.getElementById("langToggle");
langToggle?.addEventListener("click", () => {
  setLang(currentLang === "es" ? "en" : "es");
});

// --- Intersection Observer for fade-up animations ---
const fadeUpEls = document.querySelectorAll(".fade-up");
const fadeObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add("visible"), 0);
        fadeObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
);

fadeUpEls.forEach((el) => fadeObserver.observe(el));

// --- Skill bars animation ---
const skillFills = document.querySelectorAll(".skill-fill");
const skillObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("animated");
        skillObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.3 },
);
skillFills.forEach((el) => skillObserver.observe(el));

// --- Add fade-up to section children ---
function addFadeUps() {
  const selectorGroups = [
    ".about-main > *",
    ".about-sidebar > *",
    ".edu-item",
    ".skill-group",
    ".project-card",
    ".timeline-item",
    ".contact-card",
  ];

  selectorGroups.forEach((selector) => {
    document.querySelectorAll(selector).forEach((el, i) => {
      el.classList.add("fade-up");
      el.style.transitionDelay = `${i * 0.07}s`;
    });
  });
}

// --- Active nav link on scroll ---
const sections = document.querySelectorAll("section[id]");
const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

function updateActiveNav() {
  const scrollY = window.scrollY + 100;
  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      navAnchors.forEach((a) => a.classList.remove("active"));
      const match = document.querySelector(
        `.nav-links a[href="#${section.id}"]`,
      );
      if (match) match.classList.add("active");
    }
  });
}

// --- Init ---
document.addEventListener("DOMContentLoaded", () => {
  const savedLang = localStorage.getItem("lang") || "es";
  setLang(savedLang);

  addFadeUps();

  document.querySelectorAll(".fade-up").forEach((el) => {
    fadeObserver.observe(el);
  });

  setTimeout(typeTitle, 800);

  const style = document.createElement("style");
  style.textContent = `.nav-links a.active { color: var(--accent) !important; }`;
  document.head.appendChild(style);
});

window.addEventListener(
  "scroll",
  () => {
    handleNavScroll();
    updateActiveNav();
  },
  { passive: true },
);

handleNavScroll();
