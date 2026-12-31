import { motion } from "motion/react";
import { ArrowRight, Code2, Mail, Server, Database, Download, FileText } from "lucide-react";

const linkedinUrl = "https://www.linkedin.com/in/johan-m%C3%A9ndez-90602a235/";
const githubUrl = "https://github.com/JohanRRod";
const cvUrl = "/documents/CV_Johan_Ricardo_Full_Stack_Junior.pdf";

export default function Hero({ language = "es" }) {
  const en = language === "en";
  const t = en ? {
    available: "Open to junior opportunities", hello: "Hi! I'm Johan Ricardo",
    title1: "Full Stack", title2: "Developer & AI.",
    intro: "I build web applications and APIs with React, Java, Spring Boot, and PostgreSQL. I also integrate generative AI with Gemini, embeddings, and RAG to create useful, context-aware experiences.",
    projects: "View projects", contact: "Contact me", viewCv: "View resume", downloadCv: "Download resume",
    stack: "My tech stack", tools: "Tools I work with", frontend: "Frontend", backend: "Backend", databases: "Databases",
    dbNote: "Academic and project-based experience"
  } : {
    available: "Disponible para oportunidades junior", hello: "¡Hola! Soy Johan Ricardo",
    title1: "Desarrollador", title2: "Full Stack & AI.",
    intro: "Construyo aplicaciones web y APIs con React, Java, Spring Boot y PostgreSQL. También integro IA generativa mediante Gemini, embeddings y RAG para crear experiencias útiles y basadas en contexto.",
    projects: "Ver proyectos", contact: "Contáctame", viewCv: "Ver CV", downloadCv: "Descargar CV",
    stack: "Mi stack tecnológico", tools: "Herramientas que utilizo", frontend: "Frontend", backend: "Backend", databases: "Bases de datos",
    dbNote: "Experiencia académica y en proyectos"
  };
  return (
    <section id="inicio" className="relative flex min-h-screen w-full items-center overflow-hidden pt-24">
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-violet-600/20 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />
      <div className="relative z-10 mx-auto grid w-full min-w-0 max-w-6xl grid-cols-1 items-center gap-14 px-5 py-12 sm:px-6 sm:py-20 lg:grid-cols-2">
        <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }} className="min-w-0 w-full">
          <div className="mb-7 inline-flex max-w-full items-center gap-2 rounded-full border border-green-500/20 bg-green-500/10 px-4 py-2 text-xs text-green-400 sm:text-sm">
            <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-green-400" />{t.available}
          </div>
          <p className="mb-4 text-base font-medium text-violet-400 sm:text-lg">{t.hello}</p>
          <h1 className="text-[clamp(2rem,8.5vw,3.75rem)] font-extrabold leading-tight tracking-tight">
            {t.title1}<br /><span className="bg-gradient-to-r from-violet-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">{t.title2}</span>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">{t.intro}</p>
          <div className="mt-9 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:gap-4">
            <a href="#proyectos" className="inline-flex min-w-0 items-center justify-center gap-2 rounded-xl bg-violet-600 px-3 py-3 text-center text-sm font-medium transition hover:bg-violet-500 sm:px-6 sm:text-base">{t.projects}<ArrowRight size={17} /></a>
            <a href="#contacto" className="inline-flex min-w-0 items-center justify-center rounded-xl border border-white/15 px-3 py-3 text-center text-sm font-medium transition hover:bg-white/10 sm:px-6 sm:text-base">{t.contact}</a>
            <a href={cvUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-w-0 items-center justify-center gap-2 rounded-xl border border-cyan-500/40 px-3 py-3 text-center text-sm font-medium text-cyan-300 transition hover:bg-cyan-500/10 sm:px-6 sm:text-base"><FileText size={17} />{t.viewCv}</a>
            <a href={cvUrl} download="Johan_Ricardo_Mendez_CV.pdf" className="inline-flex min-w-0 items-center justify-center gap-2 rounded-xl border border-violet-500/40 px-3 py-3 text-center text-sm font-medium text-violet-300 transition hover:bg-violet-500/10 sm:px-6 sm:text-base"><Download size={17} />{t.downloadCv}</a>
          </div>
          <div className="mt-9 flex items-center gap-6">
            <a href={githubUrl} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-slate-400 transition hover:text-violet-400"><Code2 size={25} /></a>
            <a href="mailto:jrod242006@gmail.com" aria-label="Email" className="text-slate-400 transition hover:text-violet-400"><Mail size={25} /></a>
            <a href={linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-slate-400 transition hover:text-cyan-400"><span className="text-lg font-bold">in</span></a>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="relative min-w-0 w-full">
          <div className="rounded-3xl border border-white/10 bg-[#101522]/90 p-5 shadow-2xl shadow-violet-950/20 backdrop-blur-xl sm:p-7">
            <div className="mb-7 flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/10 text-violet-400"><Code2 size={22} /></div>
              <div><h3 className="font-semibold">{t.stack}</h3><p className="text-sm text-slate-500">{t.tools}</p></div>
            </div>
            <div className="space-y-4">
              <div className="rounded-xl border border-white/5 bg-white/5 p-4"><div className="mb-3 flex items-center gap-2 text-violet-300"><Code2 size={18} /><span className="font-medium">{t.frontend}</span></div><p className="text-sm leading-relaxed text-slate-400">React · JavaScript · TypeScript · Tailwind CSS</p></div>
              <div className="rounded-xl border border-white/5 bg-white/5 p-4"><div className="mb-3 flex items-center gap-2 text-cyan-300"><Server size={18} /><span className="font-medium">{t.backend}</span></div><p className="text-sm leading-relaxed text-slate-400">Java · Spring Boot · REST APIs · Python · Gemini API · RAG</p></div>
              <div className="rounded-xl border border-white/5 bg-white/5 p-4"><div className="mb-3 flex items-center gap-2 text-green-300"><Database size={18} /><span className="font-medium">{t.databases}</span></div><p className="text-sm leading-relaxed text-slate-400">PostgreSQL · pgvector · SQLite · MySQL</p><p className="mt-2 text-xs text-slate-500">{t.dbNote}</p></div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
