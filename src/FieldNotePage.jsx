import { useEffect, useState } from 'react';
import { ArrowUpRight, ArrowLeft, X } from 'lucide-react';
import caseStudies from './data/caseStudies';
import projects from './data/projects';
import ThemeToggle from './ThemeToggle';
import './index.css';
import './dark.css';
import './polish.css';

export default function FieldNotePage() {
  const slug = window.location.pathname.split('/').filter(Boolean).at(-1);
  const study = caseStudies.find((item) => item.slug === slug);
  const project = projects.find((item) => item.title === study?.title);
  const [previewOpen, setPreviewOpen] = useState(false);
  useEffect(() => {
    if (!previewOpen) return;
    const closeOnEscape = (event) => { if (event.key === 'Escape') setPreviewOpen(false); };
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [previewOpen]);
  if (!study || !project) return <main className="container note-missing"><h1>Field note not found.</h1><a href="/#work">Return to selected work</a></main>;
  const currentIndex = caseStudies.indexOf(study);
  const next = caseStudies[(currentIndex + 1) % caseStudies.length];
  return <>
    <header className="site-header"><div className="container header-inner note-page-header"><a className="wordmark" href="/">Bekkas<span>.</span></a><nav className="note-page-nav" aria-label="Field note navigation"><a href="/#work"><ArrowLeft size={16}/> All work</a><span>Field note {String(currentIndex + 1).padStart(2, '0')} / {String(caseStudies.length).padStart(2, '0')}</span></nav><ThemeToggle/></div></header>
    <main className="note-main"><section className={`case-study case-study-page ${study.slug === "debtor" ? "portrait-note" : "landscape-note"} container`} aria-labelledby="note-title">
      <div className="case-heading"><div><span className="eyebrow">Field note / {String(currentIndex + 1).padStart(2, '0')}</span><h1 id="note-title">{study.title}</h1><p>{study.intro}</p></div><a href={project.source} target="_blank" rel="noreferrer">View repository <ArrowUpRight size={16}/></a></div>
      <div className="case-facts">{study.facts.map(([label, value]) => <div key={label}><span>{label}</span><strong>{value}</strong></div>)}</div>
      <div className="case-grid"><div className="case-main">{study.blocks.map((block, blockIndex) => <div className="case-block" key={block.label}><span className="case-num">{String(blockIndex + 1).padStart(2, '0')} / {block.label}</span><h2>{block.title}</h2><p>{block.text}</p>{block.flow && <div className="flow-steps" aria-label={`${study.title} workflow`}>{block.flow.map((step, stepIndex) => <span className="flow-part" key={step}>{stepIndex > 0 && <b aria-hidden="true">→</b>}<span>{step}</span></span>)}</div>}</div>)}</div><figure className="case-figure"><button type="button" onClick={() => setPreviewOpen(true)} aria-label={`Open full ${study.title} screenshot`}><img src={project.image} alt={`${study.title} project interface`}/></button><figcaption>{study.caption}</figcaption></figure></div>
      <div className="case-footer"><span>{study.note}</span><a href={project.live || project.source} target="_blank" rel="noreferrer">{project.live ? 'Visit live site' : 'View source'} <ArrowUpRight size={16}/></a></div>
    </section><nav className="container note-next" aria-label="Next field note"><span>Continue reading</span><a href={`/field-notes/${next.slug}/`}>{next.title} <ArrowUpRight size={20}/></a></nav></main>
    <footer className="container footer"><a className="wordmark" href="/">Bekkas<span>.</span></a><a href="/#contact">Get in touch <ArrowUpRight size={14}/></a></footer>
    {previewOpen && <div className="preview-overlay" role="presentation" onClick={() => setPreviewOpen(false)}><div className="preview-dialog" role="dialog" aria-modal="true" aria-label={`${study.title} screenshot`} onClick={(event) => event.stopPropagation()}><div className="preview-header"><div><span>Project image / {project.type}</span><h2>{study.title}</h2></div><button type="button" onClick={() => setPreviewOpen(false)} aria-label="Close image"><X size={22}/></button></div><img src={project.image} alt={`${study.title} full preview`}/></div></div>}
  </>;
}
