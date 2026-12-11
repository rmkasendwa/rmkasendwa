'use client';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { contact, selectedWork, technologies, openSourceTools } from '@/content/profile';

const resume = 'https://drive.google.com/file/d/1cLoltLQBoGfKqyHL9CoLE6y1Hg8_jTJZ/view?usp=sharing';

const experience = [
  { role: 'Frontend Engineer', company: 'Rumble / Locals', period: '2026', description: 'Built payment experiences and frontend features for a creator platform, including work on a unified checkout flow.' },
  { role: 'Full-Stack Engineer', company: 'Formula Monks / TheoremOne', period: 'Previously', description: 'Developed full-stack product and enterprise software, contributing to application interfaces, services and integrations.' },
  { role: 'Software Engineer', company: 'PayWay', period: '2025', description: 'Worked on payment platform integrations, backend automation, authorization flows and merchant-facing product features.' },
  { role: 'Full-Stack Engineering Contracts', company: 'Independent and client projects', period: 'Ongoing', description: 'Design and delivery across AI-assisted platforms, developer tools, data applications and infrastructure.' },
];

const milestones = [
  { year: '2016+', title: 'Building a career in software', copy: 'Developing production applications and broadening experience across frontend, backend and cloud engineering.' },
  { year: '2024', title: 'Enterprise and product engineering', copy: 'Experience across cross-functional software teams and complex product delivery.' },
  { year: '2025', title: 'Payments and independent products', copy: 'Worked on payments and continued expanding personal open-source and product work.' },
  { year: '2026', title: 'Building across multiple domains', copy: 'Exploring AI-assisted products, transcription systems, real-time data tools and international engineering opportunities.' },
];

const extraProjects = [
  { name: 'Market Intel', detail: 'Market data and trading intelligence experiments.', href: 'https://github.com/rmkasendwa/market-intel' },
  { name: 'TickScope', detail: 'Real-time market tick capture and streaming.', href: 'https://github.com/rmkasendwa/tickscope' },
  { name: 'GlobeShift', detail: 'Trading-session visualization.', href: 'https://github.com/rmkasendwa/globeshift' },
  { name: 'Passmint', detail: 'Independent software product.', href: 'https://github.com/rmkasendwa/passmint' },
];

export default function Home() {
 const [theme,setTheme]=useState('dark'); const [locale,setLocale]=useState('en'); const [languageOpen,setLanguageOpen]=useState(false); const languages=[{id:'en',flag:'🇬🇧',name:'English'},{id:'fr',flag:'🇫🇷',name:'Français'},{id:'de',flag:'🇩🇪',name:'Deutsch'},{id:'es',flag:'🇪🇸',name:'Español'}];
 useEffect(()=>{const saved=localStorage.getItem('portfolio-theme');const initial=saved==='light'||saved==='dark'?saved:matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';setTheme(initial);document.documentElement.dataset.theme=initial;const lang=localStorage.getItem('portfolio-language');if(lang==='fr'||lang==='de'||lang==='es'){setLocale(lang);document.documentElement.lang=lang}},[]);
 const toggleTheme=()=>{const next=theme==='dark'?'light':'dark';setTheme(next);document.documentElement.dataset.theme=next;localStorage.setItem('portfolio-theme',next)};
 const changeLocale=(next:string)=>{setLocale(next);document.documentElement.lang=next;localStorage.setItem('portfolio-language',next)};
 const tr=(en:string,fr:string,de:string,es:string)=>({en,fr,de,es}[locale]||en);
 const [message,setMessage]=useState(''); const [status,setStatus]=useState(''); const [busy,setBusy]=useState(false); const [copied,setCopied]=useState(false);

  return (
    <>
      <a className="skip-link" href="#home">Skip to content</a>
      <header className="reference-header">
        <a className="reference-brand" href="#home">Ronald<span> Kasendwa.</span></a>
        <nav aria-label="Main navigation">
          {['Home', 'About', 'Experience', 'Education', 'Projects', 'Milestones', 'Contact'].map(item => (
            <a href={'#' + item.toLowerCase()} key={item}>{({Home:tr('Home','Accueil','Startseite','Inicio'),About:tr('About','À propos','Über mich','Acerca de'),Experience:tr('Experience','Expérience','Erfahrung','Experiencia'),Education:tr('Education','Formation','Ausbildung','Educación'),Projects:tr('Projects','Projets','Projekte','Proyectos'),Milestones:tr('Milestones','Parcours','Meilensteine','Hitos'),Contact:tr('Contact','Contact','Kontakt','Contacto')} as Record<string,string>)[item]}</a>
          ))}
        </nav>
        <div className="header-controls"><button type="button" className="theme-toggle" onClick={toggleTheme} aria-label={theme==='dark'?'Switch to light mode':'Switch to dark mode'}>{theme==='dark'?'☀':'☾'}</button><div className="language-picker" onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setLanguageOpen(false)}} onKeyDown={e=>{if(e.key==='Escape'){setLanguageOpen(false);e.currentTarget.querySelector('button')?.focus()}}}><button type="button" className="language-trigger" aria-label="Choose language" aria-expanded={languageOpen} onClick={()=>setLanguageOpen(!languageOpen)}><span aria-hidden="true">🌐</span><span>{languages.find(l=>l.id===locale)?.flag}</span><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{display:'block',flexShrink:0,transform:languageOpen?'rotate(180deg)':'rotate(0deg)',transition:'transform 180ms ease'}}><path d="m6 9 6 6 6-6"/></svg></button>{languageOpen&&<div className="language-options">{languages.map(l=><button type="button" key={l.id} aria-pressed={locale===l.id} onClick={()=>{changeLocale(l.id);setLanguageOpen(false)}}><span className="language-flag">{l.flag}</span><span>{l.name}</span><span className="language-check">{locale===l.id?'✓':''}</span></button>)}</div>}</div><a className="header-contact" href="#contact">{tr("Let's talk","Discutons","Kontakt","Hablemos")} ↗</a></div>
      </header>

      <main>
        <section className="reference-hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="reference-eyebrow"><span className="live-dot" /> {tr("Available for international opportunities","Disponible pour des opportunités internationales","Offen für internationale Möglichkeiten","Disponible para oportunidades internacionales")}</div>
            <p className="hello">{tr("Hi, it's me","Salut, c’est moi","Hallo, ich bin","Hola, soy yo")} <span aria-hidden="true">👋</span></p>
            <h1>Ronald M.<br /><strong>Kasendwa</strong><span className="title-dot">.</span></h1>
            <p className="hero-title">{tr("And I'm a","Et je suis","Und ich bin","Y soy")} <span>{tr("Senior Full-Stack & Product Engineer","Ingénieur senior full-stack et produit","Senior Full-Stack- und Produktingenieur","Ingeniero sénior full-stack y de producto")}</span></p>
            <p className="hero-summary">{tr("I build thoughtful digital products, reliable systems, and the infrastructure behind them. From the first user interaction to production operations.","Je crée des produits numériques réfléchis, des systèmes fiables et leur infrastructure, de la première interaction à la production.","Ich entwickle durchdachte digitale Produkte, zuverlässige Systeme und deren Infrastruktur – von der ersten Interaktion bis zum Betrieb.","Construyo productos digitales, sistemas fiables y su infraestructura, desde la primera interacción hasta la producción.")}</p>
            <div className="hero-actions">
              <a className="primary-button" href={resume} target="_blank" rel="noopener noreferrer">{tr("Show my resume","Voir mon CV","Lebenslauf ansehen","Ver mi CV")} <span>↗</span></a>
              <a className="outline-button" href="#projects">{tr("Explore projects","Découvrir les projets","Projekte entdecken","Explorar proyectos")} <span>↓</span></a>
            </div>
            <div className="hero-socials">
              <a href={contact.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
              <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
              <a href={contact.email}>Email ↗</a>
            </div>
          </div>
          <div className="portrait-wrap"><img src="https://avatars.githubusercontent.com/u/11789085?v=4" alt="Ronald Kasendwa — GitHub profile photo" width="400" height="400" /></div>
        </section>

        <section className="reference-section section-wrap" id="about">
          <div className="section-heading"><span>01 / INTRODUCTION</span><h2>About <em>me</em></h2></div>
          <div className="about-layout">
            <div className="about-copy"><p className="lead">{tr("I'm a software engineer based in Kampala, Uganda, with nearly a decade of experience turning ideas into dependable products.","Je suis ingénieur logiciel à Kampala, en Ouganda, avec près de dix ans d’expérience dans la création de produits fiables.","Ich bin Softwareentwickler in Kampala, Uganda, mit fast zehn Jahren Erfahrung in der Entwicklung zuverlässiger Produkte.","Soy ingeniero de software en Kampala, Uganda, con casi diez años de experiencia creando productos fiables.")}</p>
            <p>{tr("I work across interfaces, backend services, databases, cloud infrastructure and developer tooling. My experience spans payments, enterprise platforms, creator products and independent software ventures.","Je travaille sur les interfaces, services backend, bases de données, infrastructure cloud et outils de développement, notamment dans les paiements et les plateformes d’entreprise et de créateurs.","Ich arbeite an Oberflächen, Backend-Diensten, Datenbanken, Cloud-Infrastruktur und Entwicklerwerkzeugen, unter anderem für Zahlungs-, Unternehmens- und Creator-Plattformen.","Trabajo con interfaces, servicios backend, bases de datos, infraestructura cloud y herramientas de desarrollo, en pagos, plataformas empresariales y productos para creadores.")}</p>
            <p>{tr("I care about clear communication, maintainable systems and making useful things that survive beyond their first release.","Je privilégie la communication claire, les systèmes maintenables et les produits utiles et durables.","Mir sind klare Kommunikation, wartbare Systeme und langlebige, nützliche Produkte wichtig.","Valoro la comunicación clara, los sistemas mantenibles y los productos útiles y duraderos.")}</p>
            <div className="availability">{tr("Open to remote international roles and relocation to Canada or Europe.","Ouvert au télétravail international et à une mobilité vers le Canada ou l’Europe.","Offen für internationale Remote-Stellen und einen Umzug nach Kanada oder Europa.","Abierto a puestos remotos internacionales y a trasladarme a Canadá o Europa.")}</div></div>
            <div className="about-highlight"><span>{tr("MY TECH CORE","MON SOCLE TECHNIQUE","MEIN TECHNISCHER KERN","MI BASE TECNOLÓGICA")}</span><div className="tech-orb">TS<span> / </span>React<span> / </span>Node</div><p>{tr("From interface to infrastructure.","De l’interface à l’infrastructure.","Von der Oberfläche bis zur Infrastruktur.","De la interfaz a la infraestructura.")}</p></div>
          <div className="bento-extra"><h3>{tr("Passionate about building software","Passionné par le développement logiciel","Leidenschaft für Softwareentwicklung","Apasionado por crear software")}</h3><p>{tr("Product engineering, open source and reliable systems.","Ingénierie produit, open source et systèmes fiables.","Produktentwicklung, Open Source und zuverlässige Systeme.","Ingeniería de producto, código abierto y sistemas fiables.")}</p></div><div className="bento-extra"><h3>{tr("Have a project in mind?","Un projet en tête ?","Ein Projekt im Sinn?","¿Tienes un proyecto en mente?")}</h3><button className="outline-button copy-email" onClick={async()=>{try{await navigator.clipboard.writeText(contact.email.replace('mailto:',''));setCopied(true)}catch{setCopied(false)}}}>{copied?tr('Email copied','E-mail copié','E-Mail kopiert','Correo copiado'):tr('Copy my email address','Copier mon adresse e-mail','E-Mail-Adresse kopieren','Copiar mi correo electrónico')}</button></div></div>
          <h3 className="subheading">{tr("My tech skills","Mes compétences techniques","Meine technischen Fähigkeiten","Mis habilidades técnicas")}</h3>
          <div className="skills-grid">{technologies.map(group => <article key={group.category}><h4>{group.category}</h4><div className="skill-tags">{group.items.map(item => <span key={item}>{item}</span>)}</div></article>)}</div>
        </section>

        <section className="reference-section section-wrap" id="experience">
          <div className="section-heading"><span>02 / CAREER</span><h2>My work <em>experience</em></h2></div>
          <div className="experience-list">{experience.map(job => <article key={job.company} className="experience-entry"><span className="experience-period">{job.period}</span><div><h3>{job.role}</h3><h4>{job.company}</h4><p>{job.description}</p></div></article>)}</div>
        </section>

        <section className="reference-section section-wrap" id="education">
          <div className="section-heading"><span>03 / LEARNING</span><h2>My <em>education</em></h2></div>
          <article className="education-card"><div className="education-symbol">🎓</div><div><h3>{tr("Bachelor's degree in Computer Science","Licence en informatique","Bachelor in Informatik","Grado en informática")}</h3><p>{tr("Foundation in algorithms, software development, data structures, databases and computer systems.","Bases en algorithmique, développement logiciel, structures de données, bases de données et systèmes informatiques.","Grundlagen in Algorithmen, Softwareentwicklung, Datenstrukturen, Datenbanken und Computersystemen.","Fundamentos de algoritmos, desarrollo de software, estructuras de datos, bases de datos y sistemas informáticos.")}</p></div></article>
        </section>

        <section className="reference-section section-wrap" id="projects">
          <div className="section-heading"><span>04 / MY WORK</span><h2>Featured <em>projects</em></h2><p>{tr("Selected products, engineering contributions and experiments.","Produits, contributions techniques et expérimentations.","Ausgewählte Produkte, technische Beiträge und Experimente.","Productos, contribuciones técnicas y experimentos.")}</p></div>
          <div className="reference-project-grid">{selectedWork.slice(0,5).map((project, index) => <article className="reference-project" key={project.name}>
            <div className="project-preview">{project.image && !project.image.includes('placeholder') ? <Image src={project.image} alt={project.imageAlt || project.name} fill sizes="(max-width: 800px) 100vw, 50vw" /> : <div className="project-monogram"><span>{String(index+1).padStart(2,'0')}</span><strong>{project.name}</strong><small>{project.category}</small></div>}</div>
            <div className="project-details"><div className="project-category-line">{project.category}</div><h3>{project.name}</h3><p>{project.description}</p><ul>{project.technologies.slice(0,4).map(tag=><li key={tag}>{tag}</li>)}</ul>
            <Link className="project-action" href={project.href || `/projects/${project.name.toLowerCase().replace(/[^a-z0-9]+/g,"-")}`}>{tr("View details","Voir les détails","Details ansehen","Ver detalles")} ↗</Link></div>
          </article>)}</div>
          <h3 className="subheading">{tr("A small selection of recent projects","Une sélection de projets récents","Eine Auswahl aktueller Projekte","Una selección de proyectos recientes")}</h3>
          <div className="more-projects">{selectedWork.slice(5).map(p=><Link key={p.name} href={`/projects/${p.name.toLowerCase().replace(/[^a-z0-9]+/g,"-")}`}><strong>{p.name}</strong><span>{p.description}</span></Link>)}{extraProjects.map(project=><a href={project.href} key={project.name} target="_blank" rel="noopener noreferrer"><strong>{project.name}</strong><span>{project.detail}</span><b>↗</b></a>)}{openSourceTools.map(tool=><div key={tool.name}><strong>{tool.name}</strong><span>{tool.description}</span></div>)}</div>
        </section>

        <section className="reference-section section-wrap" id="milestones">
          <div className="section-heading"><span>05 / JOURNEY</span><h2>Milestones &amp; <em>activities</em></h2></div>
          <div className="milestone-list">{milestones.map((item,i)=><article key={item.title}><div className="milestone-marker"><span>{String(i+1).padStart(2,'0')}</span></div><div><span className="milestone-year">{item.year}</span><h3>{item.title}</h3><p>{item.copy}</p></div></article>)}</div>
        </section>

        <section className="reference-contact" id="contact"><div className="section-wrap contact-layout"><div className="contact-heading"><h2>{tr("Ready to take your digital presence to the next level?","Prêt à faire passer votre présence numérique au niveau supérieur ?","Bereit, Ihre digitale Präsenz auf die nächste Stufe zu bringen?","¿Listo para llevar tu presencia digital al siguiente nivel?")}</h2><p>{tr("Reach out to me today and let’s discuss how I can help you achieve your goals.","Contactez-moi et discutons de vos objectifs.","Kontaktieren Sie mich und lassen Sie uns über Ihre Ziele sprechen.","Contáctame y hablemos de cómo alcanzar tus objetivos.")}</p></div><form className="contact-panel" onSubmit={async e=>{e.preventDefault();setBusy(true);setStatus('');const data=Object.fromEntries(new FormData(e.currentTarget));try{const res=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});setStatus(res.ok?'Message sent. Thank you!':'Unable to send. Please email me directly.');if(res.ok)setMessage('')}catch{setStatus('Unable to send. Please email me directly.')}finally{setBusy(false)}}}><label>{tr("Your name","Votre nom","Ihr Name","Tu nombre")}<input name="name" required maxLength={120} placeholder="Your name"/></label><label>{tr("Your email","Votre e-mail","Ihre E-Mail","Tu correo")}<input name="email" type="email" required maxLength={254} placeholder="Your email address"/></label><label>{tr("Your message","Votre message","Ihre Nachricht","Tu mensaje")}<textarea name="message" required maxLength={5000} rows={6} placeholder={tr("What would you like to say?","Votre message","Ihre Nachricht","Tu mensaje")} value={message} onChange={e=>setMessage(e.target.value)}/></label><small className="message-count">{message.length}/5000</small><input name="website" tabIndex={-1} autoComplete="off" hidden/><button className="primary-button" disabled={busy}>{busy?tr("Sending…","Envoi…","Senden…","Enviando…"):tr("Let’s get in touch","Contactez-moi","Kontakt aufnehmen","Contactemos")} <span aria-hidden="true">➤</span></button>{status&&<p role="status">{status}</p>}</form><div className="contact-globe" aria-hidden="true"><div className="globe-sphere"><div className="globe-grid"/><div className="globe-land"/><div className="globe-shade"/></div><div className="globe-ribbons">{Array.from({length:8},(_,i)=><i key={i} style={{top: `${12+i*10}%`,transform:`rotate(${-22+i*5}deg)`}}/>)}</div></div></div></section>
      </main>
      <footer className="reference-footer"><span>© {new Date().getFullYear()} Ronald M. Kasendwa</span><span>Designed with intention. Built with code.</span><a href="#home">{tr("Back to top","Retour en haut","Nach oben","Volver arriba")} ↑</a></footer>
    </>
  );
}
