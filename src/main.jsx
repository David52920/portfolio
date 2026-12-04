import React from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'

const projects = [
  {
    number: '01',
    category: 'FULL-STACK / MANUFACTURING',
    title: 'Product configurator',
    description: 'Took a product configurator, gave it a redesign, and brought it to the web with React.',
    tags: ['React', 'Web UI', 'ERP'],
    icon: '◇',
  },
  {
    number: '02',
    category: 'AUTOMATION',
    title: 'Quote parsing service',
    description: 'Built a C# service that reads quote JSON and sends it into the ERP. It processes 300+ quotes a day with 99% accuracy.',
    tags: ['C#', 'JSON', 'ERP'],
    icon: '{ }',
  },
  {
    number: '03',
    category: 'DATA ENGINEERING',
    title: 'Workday data pipeline',
    description: 'Built Azure Functions to pull labor data from Workday and turn it into Parquet files for the BI team. I’ve also worked with the UKG API.',
    tags: ['Azure Functions', 'APIs', 'Parquet'],
    icon: '↗',
  },
  {
    number: '04',
    category: 'DATA / INTEGRATION',
    title: 'Infor data pipeline',
    description: 'Created custom Infor queries and Azure Functions to pull data and send it to the BI team as Parquet files.',
    tags: ['Azure Functions', 'Infor', 'Parquet'],
    icon: '⇄',
  },
  {
    number: '05',
    category: 'MOBILE / INVENTORY',
    title: 'Warehouse receiving app',
    description: 'Redesigned and maintain an Android app that tracks warehouse inventory and creates transfer transactions in the ERP.',
    tags: ['Android', 'Xamarin', 'ERP'],
    icon: '▣',
  },
  {
    number: '06',
    category: 'SYSTEMS AUTOMATION',
    title: 'Scheduled ERP workflows',
    description: 'Set up Quartz jobs to process Oracle Fusion files and add or update customer and vendor records in the ERP.',
    tags: ['Quartz', 'Oracle Fusion', 'Automation'],
    icon: '◷',
  },
  {
    number: '07',
    category: 'ENGINEERING / AUTOMATION',
    title: 'Engineering workflow tool',
    description: 'Built a Python application for a team of six engineers that cut design cycle time by 30%.',
    image: `${import.meta.env.BASE_URL}dark-app.PNG`,
    tags: ['Python', 'PyQt', 'Engineering'],
    icon: '⌁',
  },
  {
    number: '08',
    category: 'ENGINEERING / DESIGN',
    title: 'Valve module calculator',
    description: 'Maintained a C# engineering tool that calculates the valve modules needed from user-provided geometry.',
    tags: ['C#', 'Engineering', 'Product design'],
    icon: '⚙',
  },
]

const skills = ['React', 'TypeScript', 'C#', '.NET', 'Entity Framework', 'Python', 'UniBasic', 'UniObjects', 'Azure Functions', 'SQL', 'Angular', 'REST APIs', 'Android', 'Oracle Fusion']

function Arrow({ diagonal = false }) {
  return <span aria-hidden="true">{diagonal ? '↗' : '→'}</span>
}

function SectionLabel({ number, children }) {
  return <div className="section-label"><span>{number}.</span> {children}<i /></div>
}

function App() {
  return (
    <>
      <header className="header">
        <div className="container header-inner">
          <a className="logo" href="#top" aria-label="David Rees home"><span>&lt;</span>DR<span> /&gt;</span><b>David Rees<span>Full-stack developer</span></b></a>
          <nav aria-label="Main navigation"><a href="#work">Work</a><a href="#about">About</a><a href="#contact" className="header-contact">Let’s talk <Arrow diagonal /></a></nav>
        </div>
      </header>

      <main id="top">
        <section className="hero container">
          <div className="hero-copy">
            <div className="overline"><span className="status-dot" /> HELLO, I’M DAVID REES <span className="slash">//</span> FULL-STACK DEVELOPER</div>
            <h1>Building useful software<br /><span>from front to back.</span></h1>
            <p>I’m a full-stack developer who enjoys connecting the dots—from React apps and .NET backends to ERP systems, mobile tools, data pipelines, and the occasional game.</p>
            <div className="hero-actions"><a className="button primary" href="#work">See my projects <Arrow /></a><a className="button secondary" href="#contact">Say hello <Arrow diagonal /></a></div>
            <div className="hero-location"><span>⌁</span> BASED IN MAGNOLIA, TEXAS <i /> BUILDING FOR THE REAL WORLD</div>
          </div>
          <div className="hero-visual" aria-hidden="true">
            <div className="visual-orbit orbit-a" /><div className="visual-orbit orbit-b" />
            <div className="code-window">
              <div className="window-bar"><div className="window-dots"><i /><i /><i /></div><span>developer.ts</span><span>⌘</span></div>
              <div className="code-body"><div><em>01</em><span className="code-purple">const</span> developer = {'{'}</div><div><em>02</em> &nbsp; name: <span className="code-green">'David Rees'</span>,</div><div><em>03</em> &nbsp; role: <span className="code-green">'Full-stack developer'</span>,</div><div><em>04</em> &nbsp; focus: [</div><div><em>05</em> &nbsp; &nbsp; <span className="code-green">'building useful things'</span>,</div><div><em>06</em> &nbsp; &nbsp; <span className="code-green">'connecting systems'</span>,</div><div><em>07</em> &nbsp; &nbsp; <span className="code-green">'solving real problems'</span></div><div><em>08</em> &nbsp; ]</div><div><em>09</em> {'}'};</div><div><em>10</em><span className="cursor">▍</span></div></div>
              <div className="window-footer"><span><i /> SYSTEMS CONNECTED</span><span>UTF-8 &nbsp; TYPESCRIPT</span></div>
            </div>
            <div className="floating-badge badge-top"><span>✦</span><div>FRONTEND <small>Interfaces that make sense</small></div></div>
            <div className="floating-badge badge-bottom"><span>⌘</span><div>BACKEND <small>Systems that work together</small></div></div>
          </div>
          <div className="hero-scroll"><span>SCROLL TO EXPLORE</span><span>↓</span></div>
        </section>

        <div className="stack-strip"><div className="container stack-inner"><span>A LITTLE BIT OF EVERYTHING</span><i /><strong>WEB APPS</strong><b>+</b><strong>ERP</strong><b>+</b><strong>MOBILE</strong><b>+</b><strong>DATA &amp; AUTOMATION</strong></div></div>

        <section className="container work-section" id="work">
          <SectionLabel number="01">THE PROJECTS</SectionLabel>
          <div className="section-heading"><div><h2>Stuff I’ve <span>worked on.</span></h2><p>A mix of projects from my day job, engineering work, and beyond. I like getting into the details, whatever the problem.</p></div><span className="section-index">A LITTLE OF EVERYTHING</span></div>

          <article className="game-card business-card">
            <div className="game-copy"><div className="project-type"><span>✦</span> ONE OF THE BIG ONES <i /> FULL-STACK / ERP</div><h3>Business administration<br />platform<span>.</span></h3><p>I built a React and TypeScript site with a C#/.NET backend and Entity Framework, connected to the ERP through UniObjects. Teams can look up orders, manifests, and invoices, create purchase orders, use dashboards, and manage who has access to what.</p><div className="tags"><span>React</span><span>TypeScript</span><span>C# / .NET</span><span>Entity Framework</span><span>UniObjects</span><span>ERP</span></div></div>
            <div className="business-visual" aria-label="The platform connects business users, applications, and ERP systems">
              <div className="business-visual-heading"><span>CONNECTED OPERATIONS</span><span>FULL-STACK ↗</span></div>
              <div className="business-flow"><div><span>01</span><strong>Business teams</strong><small>Purchasing · Orders · Reporting</small></div><b>↓</b><div><span>02</span><strong>Full-stack application</strong><small>React · C#/.NET · Entity Framework</small></div><b>↓</b><div><span>03</span><strong>ERP &amp; integrations</strong><small>UniObjects · UniBasic · Data</small></div></div>
              <div className="business-visual-footer">ONE CONNECTED WORKFLOW <span>●</span></div>
            </div>
          </article>

          <div className="projects-heading"><div><span className="mini-label">THERE’S MORE</span><h3>A few other projects<span>.</span></h3></div><p>Different problems, different tools, lots of learning.</p></div>
          <div className="project-grid">{projects.map((project) => <article className="project-card" key={project.number}><div className="card-top"><span className="project-icon" aria-hidden="true">{project.icon}</span><span className="card-number">{project.number} / {String(projects.length).padStart(2, '0')}</span></div><div className="card-category">{project.category}</div><h4>{project.title}</h4><p>{project.description}</p>{project.image && (<p><img src={project.image} height="200px" width="300px" alt={project.title} /></p>)}<div className="tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></article>)}</div>
          <p className="work-note"><span>↳</span> These work projects were built for internal teams.</p>
          <article className="game-card game-secondary">
            <div className="game-copy"><div className="project-type"><span>✦</span> SOMETHING A LITTLE DIFFERENT <i /> FRONTEND CONTRIBUTION</div><h3>Globalcade<br />Simulator<span>.</span></h3><p>I’ve also helped with the Angular frontend for Globalcade Simulator, a third-party multiplayer simulator game. It’s a fun change of pace from ERP systems!</p><div className="tags"><span>Angular</span><span>Frontend</span><span>Multiplayer</span></div><a href="https://www.globalcadesim.com" target="_blank" rel="noreferrer" className="game-link">Check it out <Arrow diagonal /></a></div>
            <div className="game-visual"><div className="game-frame"><div className="game-frame-bar"><span><i /><i /><i /></span><span>GLOBALCADE SIMULATOR</span><span>↗</span></div><img src={`${import.meta.env.BASE_URL}globalcade-simulator.png`} alt="Globalcade Simulator multiplayer game showing ships on a blue ocean grid" /></div><div className="game-caption"><span>01 / GAMEPLAY</span><span>FRONTEND CONTRIBUTION ↗</span></div></div>
          </article>
        </section>

        <section className="about-section" id="about"><div className="container"><SectionLabel number="02">A LITTLE ABOUT ME</SectionLabel><div className="about-layout"><div><h2>A little engineering.<br /><span>A lot of code.</span></h2><div className="about-decoration" aria-hidden="true"><span>DR</span><small>ALWAYS BUILDING<br />ALWAYS LEARNING</small><b>✳</b></div></div><div className="about-copy"><p className="about-intro">I like figuring out how things work—and finding ways to make them work better.</p><p>I’m a full-stack developer with a background in engineering. At MI Windows & Doors, I’ve worked on everything from purchasing and production to inventory and reporting, connecting the apps people use to the ERP and the data behind it all. Most of my projects use .NET backends.</p><p>Before that, I worked in mechanical design and built engineering tools at Zahroof Valves. That mix has given me a good feel for both the technical side and the day-to-day work the software is there to support.</p><div className="experience"><div><span>2022 — PRESENT</span><div><strong>Full-stack Developer</strong><small>MI Windows & Doors</small></div></div><div><span>2014 — 2022</span><div><strong>Engineer Associate / Software Developer</strong><small>Zahroof Valves, Inc.</small></div></div></div></div></div></div></section>

        <section className="container skills-section"><SectionLabel number="03">THE TOOLKIT</SectionLabel><div className="skills-layout"><div><h2>Tools of <span>the trade.</span></h2><p>A mix of technologies I use to bring ideas and systems together.</p></div><div className="skills-list">{skills.map((skill) => <span key={skill}><i />{skill}</span>)}</div></div></section>

        <section className="contact-section" id="contact"><div className="container contact-inner"><div><SectionLabel number="04">SAY HELLO</SectionLabel><h2>Want to <span>chat?</span></h2><p>Have a project in mind or just want to connect? Find me on LinkedIn.</p><a className="button primary" href="https://www.linkedin.com/in/david-rees10/" target="_blank" rel="noreferrer">Connect on LinkedIn <Arrow diagonal /></a></div><div className="contact-symbol" aria-hidden="true"><div>↗</div><span>LET’S<br />TALK</span></div></div></section>
      </main>
      <footer className="container footer"><a className="logo footer-logo" href="#top"><span>&lt;</span>DR<span> /&gt;</span></a><p>© {new Date().getFullYear()} DAVID REES <span> / </span> MADE WITH PURPOSE</p><div><a href="https://www.linkedin.com/in/david-rees10/" target="_blank" rel="noreferrer">LINKEDIN <Arrow diagonal /></a><a href="#top">BACK TO TOP ↑</a></div></footer>
    </>
  )
}

createRoot(document.getElementById('root')).render(<App />)
