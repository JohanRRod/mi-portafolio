import { useState } from "react";
import { motion } from "motion/react";
import AnimatedSection from "./components/AnimatedSection";
import Hero from "./components/Hero";
import { Mail, ExternalLink, Code2, Database, Server, Menu, X, Languages } from "lucide-react";

const content = {
  en: {
    nav: ["Home", "About", "Tech stack", "Projects", "Contact"],
    aboutEyebrow: "A little about me", aboutTitle: "About me",
    about: [
      "I'm a Systems Engineering candidate at Universidad Mesoamericana. I have completed my coursework and am currently working on my final degree project.",
      "I've built projects with React, Java, Spring Boot, REST APIs, and PostgreSQL. In FitPass, I integrated the Google Gemini API with a RAG workflow, embeddings, and semantic search using pgvector.",
      "I'm looking for my first professional software development opportunity, where I can contribute to real products, collaborate with a team, and continue growing in AI-powered applications."
    ],
    techEyebrow: "Technical toolkit", techTitle: "Technologies",
    skills: [
      { name: "Frontend", items: ["React", "JavaScript", "TypeScript", "HTML", "CSS", "Tailwind CSS"] },
      { name: "Backend & AI", items: ["Java", "Spring Boot", "REST APIs", "Python", "Gemini API", "RAG"] },
      { name: "Databases", items: ["PostgreSQL", "pgvector", "MySQL", "SQLite", "SQL"] }
    ],
    work: "Selected work", projectsTitle: "Featured projects", projectsIntro: "Academic and collaborative projects where I've applied software development and problem-solving skills.",
    contactEyebrow: "Let's connect", contactTitle: "Have a project in mind?", contactText: "I'm open to junior software development opportunities and collaborative projects.", email: "Send an email", linkedin: "View LinkedIn", code: "View source code",
    footer: "Built with React and Tailwind CSS."
  },
  es: {
    nav: ["Inicio", "Sobre mí", "Tecnologías", "Proyectos", "Contacto"],
    aboutEyebrow: "Conóceme", aboutTitle: "Sobre mí",
    about: [
      "Soy estudiante de Ingeniería en Sistemas de la Universidad Mesoamericana. Tengo cierre de cursos y actualmente trabajo en mi proyecto final de graduación.",
      "He desarrollado proyectos con React, Java, Spring Boot, APIs REST y PostgreSQL. En FitPass integré Google Gemini API con un flujo RAG, embeddings y búsqueda semántica mediante pgvector.",
      "Busco mi primera oportunidad profesional en desarrollo de software, donde pueda contribuir a productos reales, colaborar con un equipo y seguir creciendo en aplicaciones impulsadas por IA."
    ],
    techEyebrow: "Herramientas técnicas", techTitle: "Tecnologías",
    skills: [
      { name: "Frontend", items: ["React", "JavaScript", "TypeScript", "HTML", "CSS", "Tailwind CSS"] },
      { name: "Backend e IA", items: ["Java", "Spring Boot", "REST APIs", "Python", "Gemini API", "RAG"] },
      { name: "Bases de datos", items: ["PostgreSQL", "pgvector", "MySQL", "SQLite", "SQL"] }
    ],
    work: "Mi trabajo", projectsTitle: "Proyectos destacados", projectsIntro: "Proyectos académicos y colaborativos donde he aplicado habilidades de desarrollo y resolución de problemas.",
    contactEyebrow: "Conectemos", contactTitle: "¿Tienes un proyecto en mente?", contactText: "Estoy abierto a oportunidades junior de desarrollo de software y proyectos colaborativos.", email: "Enviar correo", linkedin: "Ver mi LinkedIn", code: "Ver código",
    footer: "Desarrollado con React y Tailwind CSS."
  }
};

const projects = [
  {
    title: "FitPass",
    subtitle: { es: "Plataforma de gestión de gimnasios", en: "Gym management platform" },
    description: {
      es: "Plataforma full stack para administrar clientes, planes, sucursales y membresías. Desarrollé funcionalidades backend y APIs REST, e integré un asistente con Gemini API y RAG: embeddings, recuperación semántica con PostgreSQL/pgvector y contexto actualizado del catálogo público.",
      en: "Full-stack platform for managing customers, plans, branches, and memberships. Developed backend features and REST APIs, and integrated a Gemini-powered assistant using RAG, embeddings, semantic retrieval with PostgreSQL/pgvector, and live public catalog context."
    },
    technologies: ["Java", "Spring Boot", "PostgreSQL", "React", "REST API", "Gemini API", "RAG", "pgvector"],
    image: "/projects/fitpass.png", github: "https://github.com/JohanRRod/Proyecto-PrograC", category: "Full Stack"
  },
  {
    title: "PascalLab",
    subtitle: { es: "Analizador educativo de código Pascal", en: "Educational Pascal code analyzer" },
    description: {
      es: "Aplicación web para procesar código Pascal y visualizar resultados de análisis, incluyendo tokens, errores y estructuras sintácticas.",
      en: "Web application that processes Pascal code and displays analysis results, including tokens, errors, and syntactic structures."
    },
    technologies: ["React", "JavaScript", "Pascal", "Lexical analysis"],
    image: "/projects/pascallab.png", github: "", category: "Web development"
  },
  {
    title: "Caja Segura",
    subtitle: { es: "Aplicación de gestión financiera", en: "Personal finance management app" },
    description: {
      es: "Aplicación móvil colaborativa para administrar movimientos financieros, categorías e historial, con almacenamiento local e interfaz intuitiva.",
      en: "Collaborative mobile app for managing financial transactions, categories, and history with local storage and an intuitive interface."
    },
    technologies: ["Flutter", "Dart", "SQLite", "Riverpod"],
    image: "/projects/caja-segura.png", github: "https://github.com/JosueVasque/pdm2026e-equipo-3-cajasegura", category: "Mobile development"
  }
];

const skillIcons = [Code2, Server, Database];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [language, setLanguage] = useState("es");
  const t = content[language];
  const nav = t.nav.map((label, i) => ({ label, href: ["#inicio", "#sobre-mi", "#tecnologias", "#proyectos", "#contacto"][i] }));

  return (
    <div className="min-h-screen bg-[#080b14] text-slate-100">
      <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-[#080b14]/90 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <a href="#inicio" className="text-xl font-bold tracking-tight">JR<span className="text-violet-400">.</span></a>
          <div className="hidden items-center gap-7 md:flex">
            {nav.map(item => <a key={item.href} href={item.href} className="text-sm text-slate-400 transition hover:text-white">{item.label}</a>)}
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => setLanguage(language === "es" ? "en" : "es")} className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs font-semibold text-slate-300 hover:bg-white/10" aria-label="Change language">
              <Languages size={16} />{language === "es" ? "EN" : "ES"}
            </button>
            <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"}>{menuOpen ? <X /> : <Menu />}</button>
          </div>
        </nav>
        {menuOpen && <div className="border-t border-white/10 bg-[#080b14] px-6 py-4 md:hidden">{nav.map(item => <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)} className="block py-3 text-slate-300">{item.label}</a>)}</div>}
      </header>
      <main>
        <Hero language={language} />
        <section id="sobre-mi" className="border-t border-white/10 py-24">
          <div className="mx-auto max-w-6xl px-6">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-violet-400">{t.aboutEyebrow}</p>
            <h2 className="mb-8 text-4xl font-bold">{t.aboutTitle}</h2>
            <div className="max-w-3xl space-y-5 text-lg leading-relaxed text-slate-400">{t.about.map(p => <p key={p}>{p}</p>)}</div>
          </div>
        </section>
        <AnimatedSection id="tecnologias" className="bg-white/[0.025] py-24">
          <div className="mx-auto max-w-6xl px-6">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-violet-400">{t.techEyebrow}</p>
            <h2 className="mb-10 text-4xl font-bold">{t.techTitle}</h2>
            <div className="grid gap-6 md:grid-cols-3">
              {t.skills.map((skill, i) => { const Icon = skillIcons[i]; return <div key={skill.name} className="rounded-2xl border border-white/10 bg-[#101522] p-7"><Icon className="mb-6 text-violet-400" size={32} /><h3 className="mb-5 text-xl font-semibold">{skill.name}</h3><div className="flex flex-wrap gap-2">{skill.items.map(item => <span key={item} className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-300">{item}</span>)}</div></div>; })}
            </div>
          </div>
        </AnimatedSection>
        <section id="proyectos" className="py-24">
          <div className="mx-auto max-w-6xl px-6">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-violet-400">{t.work}</p>
            <h2 className="mb-4 text-4xl font-bold">{t.projectsTitle}</h2>
            <p className="mb-12 max-w-2xl text-slate-400">{t.projectsIntro}</p>
            <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
              {projects.map(project => <motion.article key={project.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} whileHover={{ y: -8 }} viewport={{ once: true }} transition={{ duration: 0.4 }} className="flex flex-col rounded-2xl border border-white/10 bg-[#101522] p-7 transition-colors hover:border-violet-500/50">
                <div className="group relative mb-6 flex h-64 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#080b14] p-3">
                  <img src={project.image} alt={project.title} loading="lazy" className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105" onError={e => { e.currentTarget.style.display = "none"; }} />
                </div>
                <span className="mb-5 w-fit rounded-full bg-violet-500/10 px-3 py-1 text-xs font-medium text-violet-300">{project.category}</span>
                <h3 className="text-2xl font-bold">{project.title}</h3>
                <p className="mt-1 text-sm text-violet-300">{project.subtitle[language]}</p>
                <p className="mt-5 flex-1 leading-relaxed text-slate-400">{project.description[language]}</p>
                <div className="mt-7 flex flex-wrap gap-2">{project.technologies.map(technology => <span key={technology} className="rounded-md bg-white/5 px-2.5 py-1.5 text-xs text-slate-300">{technology}</span>)}</div>
                {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-violet-400 hover:text-violet-300">{t.code}<ExternalLink size={16} /></a>}
              </motion.article>)}
            </div>
          </div>
        </section>
        <section id="contacto" className="border-t border-white/10 py-24">
          <div className="mx-auto max-w-6xl px-6 text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-violet-400">{t.contactEyebrow}</p>
            <h2 className="text-4xl font-bold sm:text-5xl">{t.contactTitle}</h2>
            <p className="mx-auto mt-6 max-w-xl text-lg text-slate-400">{t.contactText}</p>
            <a href="mailto:jrod242006@gmail.com" className="mt-9 inline-flex items-center gap-3 rounded-xl bg-violet-600 px-7 py-4 font-medium transition hover:bg-violet-500"><Mail size={20} />{t.email}</a>
            <a href="https://www.linkedin.com/in/johan-m%C3%A9ndez-90602a235/" target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center justify-center gap-2 rounded-xl border border-cyan-500/40 px-7 py-4 font-medium text-cyan-300 transition hover:bg-cyan-500/10 sm:ml-4">{t.linkedin}<ExternalLink size={18} /></a>
          </div>
        </section>
      </main>
      <footer className="border-t border-white/10 py-8 text-center text-sm text-slate-500">© {new Date().getFullYear()} Johan Ricardo Méndez Rodríguez. {t.footer}</footer>
    </div>
  );
}
