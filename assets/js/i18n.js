(function () {
	"use strict";

	var STORAGE_KEY = "portfolio_lang";

	var translations = {
		en: {
			"index.title": "Leonardo Siangas Revollo | Backend, Automation & Data Engineer",
			"about.title": "About Me | Leonardo Siangas Revollo",

			// Nav
			"nav.portfolio": "Portfolio",
			"nav.experience": "Experience",
			"nav.skills": "Skills",
			"nav.projects": "Projects",
			"nav.about": "About Me",

			// Intro
			"intro.h1": "Portfolio",
			"intro.role": "Software Engineer • Distributed Systems • Automation & Data",
			"intro.summary":
				"Building resilient microservices with <strong>REST</strong>, <strong>gRPC/Protobuf</strong>, <strong>Temporal</strong> workflows, and <strong>Saga</strong> compensations — plus <strong>Playwright</strong> happy-path automation, data pipelines, and daily AI-assisted development with full ownership of architecture and quality.",
			"intro.pill.role": "Open to Opportunities",
			"intro.continue": "Continue",

			// Experience section
			"exp.eyebrow": "Career Path",
			"exp.heading": "Professional Experience",
			"exp.subtitle": "From banking infrastructure and data engineering to distributed backend microservices.",

			"exp.1.title": "Software Developer – Backend",
			"exp.1.date": "06/2026 – Present",
			"exp.1.b1":
				"Build <strong>REST/gRPC</strong> microservices (TM Forum ODA) orchestrated with <strong>Temporal</strong> workflows and <strong>Saga</strong> rollbacks.",
			"exp.1.b2":
				"Ship with <strong>Quarkus</strong>, <strong>Kafka</strong>, <strong>Debezium</strong>, Outbox, PostgreSQL, Azure DevOps, and AI-assisted workflows.",

			"exp.2.title": "Software Engineer (DAX)",
			"exp.2.date": "01/2025 – 05/2026",
			"exp.2.b1":
				"Led scraping infrastructure for global e-commerce sites using <strong>Apify</strong>, <strong>Puppeteer</strong>, and <strong>Cheerio</strong>.",

			"exp.3.title": "Software Developer",
			"exp.3.date": "12/2023 – 04/2024",
			"exp.3.b1":
				"Migrated legacy banking APIs from <strong>SOAP/C# to REST</strong> (<strong>Python/FastAPI</strong>), integrated with Informix and 4GL.",

			"exp.4.title": "Software Developer",
			"exp.4.date": "05/2023 – 07/2024",
			"exp.4.b1":
				"Built inventory web apps (<strong>PHP, MySQL, JS</strong>) and data workflows with <strong>Python</strong> and <strong>Airflow</strong>.",

			"exp.5.title": "ATM Support Specialist",
			"exp.5.date": "11/2016 – 12/2023",
			"exp.5.b1":
				"7+ years supporting critical banking <strong>ATM infrastructure</strong> — diagnostics, incidents, and on-site coordination.",
			"exp.5.tag1": "Banking Infrastructure",
			"exp.5.tag2": "Incident Resolution",
			"exp.5.tag3": "Hardware & Software",

			// Skills section
			"skills.eyebrow": "Tech Stack",
			"skills.heading": "Technical Skills",
			"skills.subtitle": "Core technologies I use to design, build, automate, and ship reliable systems.",
			"skills.cat.backend": "Backend & Architecture",
			"skills.cat.langs": "Languages & Frameworks",
			"skills.cat.automation": "Automation & Data",
			"skills.cat.devops": "DevOps & Tools",
			"skills.cat.ai": "AI Development Tools",

			// Projects section
			"proj.eyebrow": "Showcase",
			"proj.heading": "Selected Projects & Case Studies",
			"proj.subtitle": "Backend architecture, E2E automation, web scraping, and ELT pipelines.",
			"proj.cta.details": "View Experience",

			"proj.b1.date": "Backend • Distributed",
			"proj.b1.title": "Saga Orchestration & gRPC Microservices",
			"proj.b1.desc":
				"Cross-service workflows on TM Forum ODA using Temporal workers, Protobuf contracts, Saga compensations, Debezium, and Outbox pattern.",

			"proj.b2.date": "QA • Automation",
			"proj.b2.title": "Playwright Happy-Path E2E Automation",
			"proj.b2.desc":
				"Automated end-to-end test flows validating critical user journeys, API contracts, and regression checks integrated into CI/CD pipelines.",

			"proj.b3.date": "Backend • Migration",
			"proj.b3.title": "Banking SOAP → REST API Migration",
			"proj.b3.desc":
				"Modernized legacy SOAP/C# banking services into REST APIs with Python/FastAPI, integrated with Informix databases and 4GL programs.",

			"proj.1.date": "Web Scraping",
			"proj.1.title": "Apify E-commerce Scraper",
			"proj.1.short":
				"Crawler with dynamic pagination, LD+JSON parsing, keyword filtering, proxy rotation, retry logic, and normalized output schema.",
			"proj.1.cta": "View Live Scraper",

			"proj.2.date": "Data Cleaning",
			"proj.2.title": "Movies Data Cleaning (Pandas)",
			"proj.2.desc":
				"Standardizes movie rating datasets, handles missing values, and prepares coherent analysis-ready data in Deepnote.",
			"proj.2.cta": "View Project",

			"proj.3.date": "ELT • Extract",
			"proj.3.title": "Exchange Rates Extraction",
			"proj.3.desc":
				"Extracts financial exchange rates from the Central Bank of Bolivia and automates cleaning and loading for ELT.",
			"proj.3.cta": "View Project",

			"proj.4.date": "ELT • Transform",
			"proj.4.title": "Exchange Rates Transform (dbt)",
			"proj.4.desc":
				"Builds structured SQL/dbt view models to restructure and normalize exchange-rate datasets for analytics.",
			"proj.4.cta": "View Project",

			"proj.5.date": "BI • Visualization",
			"proj.5.title": "Exchange Rates Dashboard",
			"proj.5.desc":
				"Interactive Power BI dashboard visualizing trends, stability patterns, and volatility across exchange rates.",
			"proj.5.cta": "View Project",

			// Certifications
			"cert.heading": "Certifications",
			"cert.subtitle": "Continuous learning across backend, cloud, data engineering, and AI.",

			// About page
			"about.eyebrow": "Profile",
			"about.heading": "Software Engineer",
			"about.subtitle": "Distributed Systems • Automation • Data Engineering",
			"about.p1":
				"I build resilient backend systems and microservices (<strong>REST, gRPC, Quarkus, Temporal, Saga, Kafka</strong>), automate critical happy paths with <strong>Playwright</strong>, and turn messy data into reliable pipelines.",
			"about.p2":
				"Before backend, I led a large-scale web scraping team, migrated legacy banking APIs to <strong>Python/FastAPI</strong>, and spent 7+ years supporting critical ATM infrastructure. Today I combine that engineering foundation with AI-assisted workflows (<strong>Cursor, Antigravity, Kiro, Claude Code</strong>) to ship faster without compromising quality.",
			"about.edu.heading": "Education & Languages",
			"about.edu.1.title": "Systems Engineering",
			"about.edu.3.title": "Languages",
			"about.edu.3.desc": "Spanish (Native) • English (B1) • Portuguese (A1)",
			"about.tech.heading": "Technical Summary",
			"about.tech.langs": "Languages & Data",
			"about.tech.devops": "Automation, DevOps & AI",
			"about.atm.heading": "Banking & Operations Background",
			"about.atm.p":
				"Before focusing on backend and data engineering, I spent over seven years in the banking sector supporting <strong>ATM infrastructure</strong> across financial institutions — handling fault diagnosis, incident resolution, hardware maintenance, and direct coordination with banking teams. That foundation shaped my strong sense of ownership, calm troubleshooting under pressure, and structured engineering mindset.",
			"about.hobbies.heading": "Beyond Code",
			"about.hobbies.p":
				"When I am away from the keyboard, I enjoy playing soccer, watching movies and series, following Formula 1, grilling, and spending time with my family.",
			"about.hobbies.f1": "Formula 1",
			"about.hobbies.soccer": "Soccer",
			"about.hobbies.grill": "Grill",
			"about.hobbies.movies": "Movies",

			// Footer & Counter
			"footer.location": "Location",
			"footer.phone": "Phone",
			"footer.email": "Email",
			"footer.social": "Social",
			"footer.availability": "Availability",
			"footer.availability.text":
				"Ready to deliver impact from day one across backend systems, distributed architectures, E2E automation, and data engineering. Preferably remote or hybrid.",
			"footer.copyright.role": "Software Engineering • Distributed Systems • Automation & Data",
			"vc.label": "views",
			"vc.title": "Total portfolio views"
		},
		es: {
			"index.title": "Leonardo Siangas Revollo | Ingeniero de Software, Automatización y Datos",
			"about.title": "Sobre Mí | Leonardo Siangas Revollo",

			// Nav
			"nav.portfolio": "Portafolio",
			"nav.experience": "Experiencia",
			"nav.skills": "Habilidades",
			"nav.projects": "Proyectos",
			"nav.about": "Sobre Mí",

			// Intro
			"intro.h1": "Portafolio",
			"intro.role": "Ingeniero de Software • Sistemas Distribuidos • Automatización y Datos",
			"intro.summary":
				"Desarrollo microservicios resilientes con <strong>REST</strong>, <strong>gRPC/Protobuf</strong>, workflows de <strong>Temporal</strong> y compensaciones <strong>Saga</strong> — además de automatización E2E de <em>happy paths</em> con <strong>Playwright</strong>, pipelines de datos y desarrollo asistido por IA a diario manteniendo control total sobre arquitectura y calidad.",
			"intro.pill.role": "Abierto a Oportunidades",
			"intro.continue": "Continuar",

			// Experience section
			"exp.eyebrow": "Trayectoria",
			"exp.heading": "Experiencia Profesional",
			"exp.subtitle": "De infraestructura bancaria e ingeniería de datos a microservicios backend distribuidos.",

			"exp.1.title": "Desarrollador de Software – Backend",
			"exp.1.date": "06/2026 – Actualidad",
			"exp.1.b1":
				"Desarrollo microservicios <strong>REST/gRPC</strong> (TM Forum ODA) orquestados con <strong>Temporal</strong> y rollbacks <strong>Saga</strong>.",
			"exp.1.b2":
				"Entrego con <strong>Quarkus</strong>, <strong>Kafka</strong>, <strong>Debezium</strong>, Outbox, PostgreSQL, Azure DevOps y flujos asistidos por IA.",

			"exp.2.title": "Ingeniero de Software (DAX)",
			"exp.2.date": "01/2025 – 05/2026",
			"exp.2.b1":
				"Lideré infraestructura de scraping para e-commerce global con <strong>Apify</strong>, <strong>Puppeteer</strong> y <strong>Cheerio</strong>.",

			"exp.3.title": "Desarrollador de Software",
			"exp.3.date": "12/2023 – 04/2024",
			"exp.3.b1":
				"Migré APIs bancarias de <strong>SOAP/C# a REST</strong> (<strong>Python/FastAPI</strong>), integradas con Informix y 4GL.",

			"exp.4.title": "Desarrollador de Software",
			"exp.4.date": "05/2023 – 07/2024",
			"exp.4.b1":
				"Desarrollé apps web de inventario (<strong>PHP, MySQL, JS</strong>) y análisis de datos con <strong>Python</strong> y <strong>Airflow</strong>.",

			"exp.5.title": "Especialista de Soporte ATM",
			"exp.5.date": "11/2016 – 12/2023",
			"exp.5.b1":
				"Más de 7 años dando soporte a <strong>infraestructura ATM</strong> bancaria: diagnóstico, incidentes y coordinación en sitio.",
			"exp.5.tag1": "Infraestructura Bancaria",
			"exp.5.tag2": "Resolución de Incidentes",
			"exp.5.tag3": "Hardware y Software",

			// Skills section
			"skills.eyebrow": "Stack Tecnológico",
			"skills.heading": "Habilidades Técnicas",
			"skills.subtitle": "Tecnologías principales con las que diseño, construyo, automatizo y despliego sistemas confiables.",
			"skills.cat.backend": "Backend y Arquitectura",
			"skills.cat.langs": "Lenguajes y Frameworks",
			"skills.cat.automation": "Automatización y Datos",
			"skills.cat.devops": "DevOps y Herramientas",
			"skills.cat.ai": "Desarrollo con IA",

			// Projects section
			"proj.eyebrow": "Proyectos Destacados",
			"proj.heading": "Proyectos y Casos de Estudio",
			"proj.subtitle": "Arquitectura backend, automatización E2E, web scraping y pipelines ELT.",
			"proj.cta.details": "Ver Experiencia",

			"proj.b1.date": "Backend • Distribuido",
			"proj.b1.title": "Orquestación Saga y Microservicios gRPC",
			"proj.b1.desc":
				"Flujos entre servicios sobre TM Forum ODA con workers de Temporal, contratos Protobuf, compensaciones Saga, Debezium y patrón Outbox.",

			"proj.b2.date": "QA • Automatización",
			"proj.b2.title": "Automatización E2E de Happy Paths con Playwright",
			"proj.b2.desc":
				"Flujos automatizados end-to-end para validar recorridos críticos de usuario, contratos de API y regresiones integradas en CI/CD.",

			"proj.b3.date": "Backend • Migración",
			"proj.b3.title": "Migración Bancaria SOAP → REST",
			"proj.b3.desc":
				"Modernización de servicios bancarios legados SOAP/C# a APIs REST con Python/FastAPI, integrados con Informix y programas 4GL.",

			"proj.1.date": "Web Scraping",
			"proj.1.title": "Apify E-commerce Scraper",
			"proj.1.short":
				"Crawler con paginación dinámica, parseo LD+JSON, filtrado por palabras clave, rotación de proxies, reintentos y esquema normalizado.",
			"proj.1.cta": "Ver Scraper en Vivo",

			"proj.2.date": "Limpieza de Datos",
			"proj.2.title": "Limpieza de Datos de Películas (Pandas)",
			"proj.2.desc":
				"Estandariza datasets de calificaciones, maneja valores nulos y prepara datos listos para análisis en Deepnote.",
			"proj.2.cta": "Ver Proyecto",

			"proj.3.date": "ELT • Extracción",
			"proj.3.title": "Extracción de Tipos de Cambio",
			"proj.3.desc":
				"Extrae tipos de cambio del Banco Central de Bolivia y automatiza limpieza y carga como primera etapa de un pipeline ELT.",
			"proj.3.cta": "Ver Proyecto",

			"proj.4.date": "ELT • Transformación",
			"proj.4.title": "Transformación de Tipos de Cambio (dbt)",
			"proj.4.desc":
				"Crea modelos de vistas SQL/dbt para reestructurar y normalizar datos de tipo de cambio listos para análisis.",
			"proj.4.cta": "Ver Proyecto",

			"proj.5.date": "BI • Visualización",
			"proj.5.title": "Dashboard de Tipos de Cambio",
			"proj.5.desc":
				"Dashboard interactivo en Power BI para visualizar tendencias, estabilidad y volatilidad en tipos de cambio.",
			"proj.5.cta": "Ver Proyecto",

			// Certifications
			"cert.heading": "Certificaciones",
			"cert.subtitle": "Aprendizaje continuo en backend, cloud, ingeniería de datos e IA.",

			// About page
			"about.eyebrow": "Perfil",
			"about.heading": "Ingeniero de Software",
			"about.subtitle": "Sistemas Distribuidos • Automatización • Ingeniería de Datos",
			"about.p1":
				"Construyo sistemas backend y microservicios resilientes (<strong>REST, gRPC, Quarkus, Temporal, Saga, Kafka</strong>), automatizo <em>happy paths</em> críticos con <strong>Playwright</strong> y convierto datos complejos en pipelines confiables.",
			"about.p2":
				"Antes de backend, lideré un equipo de web scraping a gran escala, migré APIs bancarias legadas a <strong>Python/FastAPI</strong> y di soporte por más de 7 años a infraestructura ATM crítica. Hoy combino esa base con flujos asistidos por IA (<strong>Cursor, Antigravity, Kiro, Claude Code</strong>) para entregar más rápido sin sacrificar calidad.",
			"about.edu.heading": "Educación e Idiomas",
			"about.edu.1.title": "Ingeniería de Sistemas",
			"about.edu.3.title": "Idiomas",
			"about.edu.3.desc": "Español (Nativo) • Inglés (B1) • Portugués (A1)",
			"about.tech.heading": "Resumen Técnico",
			"about.tech.langs": "Lenguajes y Datos",
			"about.tech.devops": "Automatización, DevOps e IA",
			"about.atm.heading": "Experiencia en Banca y Operaciones",
			"about.atm.p":
				"Antes de enfocarme en backend e ingeniería de datos, trabajé más de siete años en el sector bancario dando soporte a <strong>infraestructura ATM</strong> en instituciones financieras: diagnóstico de fallas, resolución de incidentes, mantenimiento de hardware y coordinación con equipos bancarios. Esa etapa fortaleció mi autonomía, capacidad de diagnóstico bajo presión y enfoque estructurado.",
			"about.hobbies.heading": "Más Allá del Código",
			"about.hobbies.p":
				"Cuando no estoy programando, disfruto jugar fútbol, ver películas y series, seguir la Fórmula 1, hacer parrilladas y pasar tiempo con mi familia.",
			"about.hobbies.f1": "Fórmula 1",
			"about.hobbies.soccer": "Fútbol",
			"about.hobbies.grill": "Parrilla",
			"about.hobbies.movies": "Películas",

			// Footer & Counter
			"footer.location": "Ubicación",
			"footer.phone": "Teléfono",
			"footer.email": "Correo",
			"footer.social": "Redes",
			"footer.availability": "Disponibilidad",
			"footer.availability.text":
				"Listo para aportar impacto desde el primer día en sistemas backend, arquitecturas distribuidas, automatización E2E e ingeniería de datos. De preferencia remoto o híbrido.",
			"footer.copyright.role": "Ingeniería de Software • Sistemas Distribuidos • Automatización y Datos",
			"vc.label": "visitas",
			"vc.title": "Visitas totales del portafolio"
		}
	};

	function detectInitialLang() {
		try {
			var saved = localStorage.getItem(STORAGE_KEY);
			if (saved === "es" || saved === "en") return saved;
		} catch (e) {
			// ignore
		}
		var navLang = (navigator.language || navigator.userLanguage || "en").toLowerCase();
		return navLang.indexOf("es") === 0 ? "es" : "en";
	}

	function applyLanguage(lang) {
		var dict = translations[lang] || translations.en;
		document.documentElement.lang = lang;

		var titleKey = document.body.getAttribute("data-page-title");
		if (titleKey && dict[titleKey]) {
			document.title = dict[titleKey];
		}

		var textNodes = document.querySelectorAll("[data-i18n]");
		for (var i = 0; i < textNodes.length; i++) {
			var el = textNodes[i];
			var key = el.getAttribute("data-i18n");
			if (dict[key] !== undefined) {
				el.textContent = dict[key];
			}
		}

		var htmlNodes = document.querySelectorAll("[data-i18n-html]");
		for (var j = 0; j < htmlNodes.length; j++) {
			var htmlEl = htmlNodes[j];
			var htmlKey = htmlEl.getAttribute("data-i18n-html");
			if (dict[htmlKey] !== undefined) {
				htmlEl.innerHTML = dict[htmlKey];
			}
		}

		var titleNodes = document.querySelectorAll("[data-i18n-title]");
		for (var k = 0; k < titleNodes.length; k++) {
			var tEl = titleNodes[k];
			var tKey = tEl.getAttribute("data-i18n-title");
			if (dict[tKey] !== undefined) {
				tEl.setAttribute("title", dict[tKey]);
			}
		}

		var buttons = document.querySelectorAll(".lang-btn");
		for (var b = 0; b < buttons.length; b++) {
			var btn = buttons[b];
			var isActive = btn.getAttribute("data-lang") === lang;
			btn.classList.toggle("is-active", isActive);
			btn.setAttribute("aria-pressed", isActive ? "true" : "false");
		}

		try {
			localStorage.setItem(STORAGE_KEY, lang);
		} catch (e) {
			// ignore
		}
	}

	function initI18n() {
		var buttons = document.querySelectorAll(".lang-btn");
		for (var i = 0; i < buttons.length; i++) {
			buttons[i].addEventListener("click", function () {
				var targetLang = this.getAttribute("data-lang");
				if (targetLang === "es" || targetLang === "en") {
					applyLanguage(targetLang);
				}
			});
		}
		applyLanguage(detectInitialLang());
	}

	if (document.readyState === "loading") {
		document.addEventListener("DOMContentLoaded", initI18n);
	} else {
		initI18n();
	}
})();
