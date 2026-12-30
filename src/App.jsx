import { createElement, useEffect, useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { ArrowUpRight, ArrowRight, Github, Linkedin, Mail, Menu, X, Code2, Database, Layers3, ShieldCheck, ChevronDown } from 'lucide-react';
import projects from './data/projects';
import experiences from './data/experiences';
import caseStudies from './data/caseStudies';
import Campfire from './Campfire';
import ThemeToggle from './ThemeToggle';
import './index.css';
import './dark.css';
import './polish.css';
import './redesign.css';

const groups = [
  { icon: Code2, label: '01 / Programming languages', description: 'The foundations I use across interfaces, services, and data.', items: ['JavaScript', 'Python', 'TypeScript', 'PHP', 'HTML5', 'CSS3', 'SQL'] },
  { icon: Layers3, label: '02 / Frontend development', description: 'Interfaces built for clarity, speed, and different screen sizes.', items: ['React.js', 'Next.js', 'Tailwind CSS', 'Redux', 'TanStack Query', 'Vite', 'Responsive Design'], exploring: ['Vue.js'] },
  { icon: Code2, label: '03 / Backend development', description: 'Services, APIs, and real-time application behavior.', items: ['Node.js', 'Express.js', 'NestJS', 'Django', 'Flask', 'Laravel', 'REST APIs', 'JWT Authentication', 'Socket.IO'] },
  { icon: Database, label: '04 / Databases & storage', description: 'Data models, persistence, and reliable access patterns.', items: ['MongoDB', 'MySQL', 'PostgreSQL', 'Redis', 'Firebase', 'Mongoose', 'Database Design'], exploring: ['MariaDB'] },
  { icon: Layers3, label: '05 / Cloud & DevOps', description: 'Tools for building, shipping, and operating software.', items: ['Docker (basics)', 'AWS EC2', 'AWS S3', 'AWS Lambda', 'Git', 'GitHub', 'GitHub Actions', 'Linux', 'CI/CD'] },
  { icon: Code2, label: '06 / AI & integrations', description: 'Connecting products with media and external services.', items: ['Cloudinary', 'Third-party API Integration'], exploring: ['LLM API Integration', 'OpenAI API', 'AI-powered Features', 'n8n'] },
  { icon: Database, label: '07 / Software engineering', description: 'Practices that keep systems understandable as they grow.', items: ['System Architecture', 'MVC Architecture', 'OOP', 'Data Structures & Algorithms', 'Authentication & Authorization', 'API Design', 'Real-time Applications'], exploring: ['Multi-tenant Systems'] },
];
const capabilities = [
  ['Business systems', 'ERP and CRM applications for operational work.', Layers3],
  ['API engineering', 'REST APIs, integrations, and backend services.', Code2],
  ['Application security', 'Authentication, authorization, and access control.', ShieldCheck],
  ['Data management', 'Database relationships, query design, and performance.', Database],
];
const nav = [['Work', '#work'], ['About', '#about'], ['Experience', '#experience'], ['Contact', '#contact']];
function App() {
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState('All');
  const [preview, setPreview] = useState(null);
  const [activeSection, setActiveSection] = useState('');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [spotlight, setSpotlight] = useState(null);
  const visibleProjects = filter === 'All' ? projects : projects.filter((project) => project.type === filter);
  const filters = ['All', ...new Set(projects.map((project) => project.type))];
  function surpriseMe() {
    const choices = projects.filter((project) => project.id !== spotlight);
    const project = choices[Math.floor(Math.random() * choices.length)] || projects[0];
    if (!project) return;
    setFilter('All');
    setSpotlight(project.id);
    window.setTimeout(() => document.getElementById(`project-${project.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 0);
  }
  useEffect(() => {
    const updateProgress = () => {
      const available = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(available > 0 ? Math.min(100, window.scrollY / available * 100) : 0);
      const sections = ['work', 'about', 'experience', 'contact'];
      const current = sections.filter((id) => document.getElementById(id)?.getBoundingClientRect().top <= 180).at(-1);
      setActiveSection(current ? `#${current}` : '');
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
    return () => { window.removeEventListener('scroll', updateProgress); window.removeEventListener('resize', updateProgress); };
  }, []);
  useEffect(() => {
    if (!preview) return;
    const closeOnEscape = (event) => { if (event.key === 'Escape') setPreview(null); };
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [preview]);
  const [formStatus, setFormStatus] = useState('');
  const [sending, setSending] = useState(false);
  const formRef = useRef(null);
  async function sendMessage(event) {
    event.preventDefault();
    setSending(true);
    setFormStatus('');
    try {
      await emailjs.sendForm(import.meta.env.VITE_EMAILJS_SERVICE_ID, import.meta.env.VITE_EMAILJS_TEMPLATE_ID, formRef.current, import.meta.env.VITE_EMAILJS_PUBLIC_KEY);
      formRef.current.reset();
      setFormStatus('Message sent. Thanks for reaching out!');
    } catch {
      setFormStatus('The message could not be sent. Please email me directly.');
    } finally { setSending(false); }
  }
  return <>
    <header className="site-header"><div className="reading-progress" style={{ width: `${scrollProgress}%` }} aria-hidden="true"/><div className="container header-inner"><a className="wordmark" href="#top">Bekkas<span>.</span></a><button className="menu-button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button><nav className={open ? 'nav open' : 'nav'} aria-label="Main navigation">{nav.map(([name, href]) => <a key={href} className={activeSection === href ? 'nav-current' : undefined} aria-current={activeSection === href ? 'location' : undefined} href={href} onClick={() => setOpen(false)}>{name}</a>)}</nav><span className="header-meta">Software engineer <span>/</span> Ethiopia</span><ThemeToggle/></div></header>
    <main id="top"><section className="hero container"><div className="hero-copy"><h1>Full-stack software engineer in Ethiopia building <em>web apps and Telegram bots.</em></h1><p>I’m Bekkas. I build React interfaces and backend systems, including Debtor Bot, an Amharic-first credit tool for Ethiopian shops.</p><div className="actions"><a className="button primary" href="#work">View selected work <ArrowRight size={18}/></a><a className="button secondary" href="#contact">Get in touch</a><a className="button secondary" href="/Bereket_Melese_CV.pdf" download>Download CV</a></div></div><div className="hero-stage"><Campfire/></div></section>
    <div className="container index-strip" aria-label="Portfolio index"><span><b>01</b><span>Selected work</span><strong>{String(projects.length).padStart(2, "0")} projects</strong></span><span><b>02</b><span>Experience</span><strong>{String(experiences.length).padStart(2, "0")} roles</strong></span><span><b>03</b><span>Toolkit</span><strong>React / Node / Python</strong></span></div>
    <section id="work" className="section container"><div className="section-heading"><div><span className="eyebrow">01 / Work</span><h2>Selected work</h2></div><p>{String(projects.length).padStart(2, "0")} projects / selected work</p></div><div className="filter-bar" aria-label="Filter projects"><span>Browse by type</span><div>{filters.map((item) => <button key={item} type="button" className={filter === item ? "filter active" : "filter"} aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>)}</div><button className="surprise-button" type="button" onClick={surpriseMe}>Surprise me <ArrowRight size={14}/></button><small>{String(visibleProjects.length).padStart(2, "0")} shown</small></div><div className={`project-grid project-count-${visibleProjects.length}`}>{visibleProjects.map((p, index) => <article id={`project-${p.id}`} className={`project${p.title === 'Debtor Bot' ? ' project-featured' : ''}${spotlight === p.id ? ' project-spotlight' : ''}`} key={p.id}><span className="project-number">{String(index + 1).padStart(2, "0")}</span><div className="project-image">{p.image ? <button type="button" className="preview-trigger" onClick={() => setPreview(p)} aria-label={`Open ${p.title} screenshot`}><img src={p.image} alt={`${p.title} preview`} loading="lazy"/><span>View image ↗</span></button> : <div className="project-placeholder" aria-hidden="true"><Code2 size={42}/><span>Preview unavailable</span></div>}</div><div className="project-body"><div className="project-title"><span className="project-type">{p.type}</span><h3>{p.title}</h3><ArrowUpRight size={20} aria-hidden="true"/></div><p>{p.description}</p><div className="tags">{p.technologies.map(t => <span key={t}>{t}</span>)}</div><div className="project-links"><a href={`/field-notes/${caseStudies.find((study) => study.title === p.title)?.slug}/`}>Field note <ArrowUpRight size={15}/></a><a href={p.source} target="_blank" rel="noreferrer">Source <ArrowUpRight size={15}/></a>{p.title === "Debtor Bot" && <a href={p.image} target="_blank" rel="noreferrer">View screenshot <ArrowUpRight size={15}/></a>}{p.live && <a href={p.live} target="_blank" rel="noreferrer">Live site <ArrowUpRight size={15}/></a>}</div></div></article>)}</div></section>
    <section id="about" className="about-band"><div className="container about-grid"><div><span className="eyebrow">02 / About</span><h2>Engineering with the user in mind.</h2></div><div><p>I work across the stack, from responsive interfaces to the services behind them. My focus is on readable code, useful features, and products that are easy to use and maintain.</p><p>My work spans financial tools, social platforms, ecommerce, and mobile experiences.</p></div></div></section>
    <section id="experience" className="section container experience-grid"><div><span className="eyebrow">03 / Experience</span><h2>Where I’ve worked</h2><div className="timeline">{experiences.map((e, index) => <details className="timeline-entry" key={e.id} open={index === 0}><summary><span className="timeline-marker" aria-hidden="true"/><span className="company-monogram" aria-hidden="true">{e.company.split(' ').map((word) => word[0]).join('').slice(0, 3)}</span><span className="experience-summary"><span className="experience-date">{e.years}</span><h3>{e.title}</h3><span className="experience-company">{e.company}</span></span><ChevronDown className="experience-toggle" size={18} aria-hidden="true"/></summary><div className="experience-expanded">{e.details && <p>{e.details}</p>}{e.links && <div className="experience-links">{e.links.map((link) => <a href={link.href} key={link.label} target="_blank" rel="noreferrer">{link.label} <ArrowUpRight size={13}/></a>)}</div>}</div></details>)}</div></div><div><span className="eyebrow">04 / Skills</span><h2>Technical toolkit</h2><div className="skill-list">{groups.map(g => <div className="skill-row" key={g.label}><g.icon size={22}/><div><h3>{g.label}</h3><p className="skill-description">{g.description}</p><div className="tags">{g.items.map(i => <span key={i}>{i}</span>)}</div>{g.exploring && <p className="learning-list"><b>Currently exploring:</b> {g.exploring.join(" · ")}</p>}</div></div>)}</div></div></section>
    <section className="capabilities-section container" aria-labelledby="capabilities-title"><div className="section-heading"><div><span className="eyebrow">05 / Beyond the code</span><h2 id="capabilities-title">Things I build and solve.</h2></div><p>Engineering capabilities</p></div><div className="capability-grid">{capabilities.map(([title, description, Icon], index) => <article key={title}>{createElement(Icon, { className: 'capability-icon', size: 27, strokeWidth: 1.5, 'aria-hidden': true })}<div><span>{String(index + 1).padStart(2, '0')}</span><h3>{title}</h3><p>{description}</p></div></article>)}</div></section>
    <section id="contact" className="contact-section"><div className="container contact-grid"><div><span className="eyebrow">06 / Contact</span><h2>Let’s build something useful.</h2><p>Have a project, a role, or an idea to discuss? I’d be glad to hear from you.</p><div className="contact-links"><a href="mailto:bereketmeles00@gmail.com"><Mail size={20}/> Email</a><a href="https://github.com/BereketMelese" target="_blank" rel="noreferrer"><Github size={20}/> GitHub <ArrowUpRight size={16}/></a><a href="https://www.linkedin.com/in/bereket-melese-a82091372/" target="_blank" rel="noreferrer"><Linkedin size={20}/> LinkedIn <ArrowUpRight size={16}/></a></div></div><div className="contact-side"><form className="contact-form" ref={formRef} onSubmit={sendMessage}><label>Name<input name="name" required autoComplete="name" /></label><label>Email<input name="email" type="email" required autoComplete="email" /></label><label>Message<textarea name="message" required rows="4" /></label><button className="button primary" disabled={sending}>{sending ? 'Sending…' : 'Send message'}</button><p role="status" aria-live="polite">{formStatus}</p></form></div></div></section></main>
    {preview && <div className="preview-overlay" role="presentation" onClick={() => setPreview(null)}><div className="preview-dialog" role="dialog" aria-modal="true" aria-label={`${preview.title} screenshot`} onClick={(event) => event.stopPropagation()}><div className="preview-header"><div><span>Project image / {preview.type}</span><h2>{preview.title}</h2></div><button type="button" onClick={() => setPreview(null)} aria-label="Close image"><X size={22}/></button></div><img src={preview.image} alt={`${preview.title} full preview`}/><a href={preview.source} target="_blank" rel="noreferrer">Visit source <ArrowUpRight size={16}/></a></div></div>}
    <footer className="container footer"><a className="wordmark" href="#top">Bekkas<span>.</span></a><span>Software engineer · {new Date().getFullYear()}</span></footer>
  </>;
}
export default App;
