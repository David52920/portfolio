import React from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Boxes,
  Calculator,
  Clock3,
  CornerDownRight,
  Database,
  FileJson,
  Layers3,
  Network,
  PackageCheck,
  PanelsTopLeft,
  Workflow,
  Wrench,
} from "lucide-react";
import "./styles.css";

const experience = [
  {
    yearFrom: "2020",
    yearTo: "Present",
    role: "Full-stack Developer",
    company: "MI Windows & Doors",
    location: "Remote",
    description:
      "Develop applications and integrations supporting purchasing, production, inventory, and reporting.",
    points: [
      "Built React/TypeScript applications with C#/.NET backends for purchasing, planning, and production, connecting frontend workflows to ERP data and services.",
      "Developed a business administration site with Entity Framework, order, manifest, and invoice lookup, vendor purchasing and purchase orders, dashboards, and resource-level access management.",
      "Redesigned a product configurator and brought it to the web in React; extended ERP functionality with UniBasic/UDO and connected applications through UniObjects.",
      "Designed a C# JSON quote parser that ingests 300+ quotes daily into the ERP with 99% accuracy.",
      "Built Azure Functions to deliver Workday labor data and Infor query results as Parquet files for BI; integrated UKG and Workday APIs, reducing report generation from hours to minutes.",
      "Implemented Quartz-scheduled Oracle Fusion file processing to map external data and add or update ERP customer and vendor records.",
      "Redesigned and maintain an Android receiving app for inventory transfers into the ERP; normalized SQL/ERP data for manufacturing tracking and product routing.",
    ],
    skills: ["React", "C#/.NET", "Unibasic", "ERP", "Azure", "TypeScript/JavaScript", "Python"],
  },
  {
    yearFrom: "2014",
    yearTo: "2022",
    role: "Mechanical Designer / Developer",
    company: "Zahroof Valves Inc.",
    location: "Houston, TX",
    description: "Built engineering tools for product design and component selection.",
    points: [
      "Built a Python/PyQt engineering application that cut design cycle time by 30% for six engineers; converted VBA and Excel tools into standalone applications.",
      "Created product design and component selection tools and maintained a C# application that calculates valve modules from geometry inputs.",
      "Run simulations for valve designs and create reports for customers."
    ],
    skills: ["Python", "C#", "Engineering"],
  },
];
const projects = [
  {
    number: "01",
    category: "FULL-STACK / MANUFACTURING",
    title: "Product configurator",
    description:
      "Took a product configurator, gave it a redesign, and brought it to the web with React.",
    tags: ["React", "Web UI", "ERP"],
    icon: Boxes,
  },
  {
    number: "02",
    category: "AUTOMATION",
    title: "Quote parsing service",
    description:
      "Built a C# service that reads quote JSON and sends it into the ERP. It processes 300+ quotes a day with 99% accuracy.",
    tags: ["C#", "JSON", "ERP"],
    icon: FileJson,
  },
  {
    number: "03",
    category: "DATA ENGINEERING",
    title: "Workday data pipeline",
    description:
      "Built Azure Functions to pull labor data from Workday and turn it into Parquet files for the BI team. I’ve also worked with the UKG API.",
    tags: ["Azure Functions", "APIs", "Parquet"],
    icon: Workflow,
  },
  {
    number: "04",
    category: "DATA / INTEGRATION",
    title: "Infor data pipeline",
    description:
      "Created custom Infor queries and Azure Functions to pull data and send it to the BI team as Parquet files.",
    tags: ["Azure Functions", "Infor", "Parquet"],
    icon: Database,
  },
  {
    number: "05",
    category: "MOBILE / INVENTORY",
    title: "Warehouse receiving app",
    description:
      "Redesigned and maintain an Android app that tracks warehouse inventory and creates transfer transactions in the ERP.",
    tags: ["Android", "Xamarin", "ERP"],
    icon: PackageCheck,
  },
  {
    number: "06",
    category: "SYSTEMS AUTOMATION",
    title: "Scheduled ERP workflows",
    description:
      "Set up Quartz jobs to process Oracle Fusion files and add or update customer and vendor records in the ERP.",
    tags: ["Quartz", "Oracle Fusion", "Automation"],
    icon: Clock3,
  },
  {
    number: "07",
    category: "ENGINEERING / AUTOMATION",
    title: "Engineering workflow tool",
    description:
      "Built a Python application for a team of six engineers that cut design cycle time by 30%.",
    image: `${import.meta.env.BASE_URL}dark-app.PNG`,
    tags: ["Python", "PyQt", "Engineering"],
    icon: Wrench,
  },
  {
    number: "08",
    category: "ENGINEERING / DESIGN",
    title: "Valve module calculator",
    description:
      "Maintained a C# engineering tool that calculates the valve modules needed from user-provided geometry.",
    tags: ["C#", "Engineering", "Product design"],
    icon: Calculator,
  },
];

const skillGroups = [
  {
    title: "Frontend & mobile",
    description: "Web interfaces and mobile tools for real-world workflows.",
    skills: ["React", "TypeScript", "Angular", "Android", "WinForms"],
  },
  {
    title: "Backend & APIs",
    description: "Application backends, services, and integrations.",
    skills: [".NET", "Python", "REST APIs", "UniData", "WCF", "SOAP"],
  },
  {
    title: "Databases & data",
    description:
      "Database design, stored procedures, functions, and query performance.",
    skills: [
      "SQL",
      "Entity Framework",
      "Database design",
      "Stored procedures",
      "Query performance",
    ],
  },
  {
    title: "Systems & delivery",
    description:
      "ERP integrations, automated workflows, and application delivery.",
    skills: [
      "GitHub Actions",
      "Linux",
      "CI/CD",
      "UniObjects",
      "Docker",
      "Windows",
    ],
  },
];

function Arrow({ diagonal = false }) {
  const Icon = diagonal ? ArrowUpRight : ArrowRight;
  return <Icon size={16} aria-hidden="true" />;
}

function SectionLabel({ number, children }) {
  return (
    <div className="section-label">
      <span>{number} /</span> {children}
    </div>
  );
}

function App() {
  return (
    <>
      <header className="header">
        <div className="container header-inner">
          <a className="logo" href="#top">
            David Rees <span>— Full-stack developer</span>
          </a>
          <nav aria-label="Main navigation">
            <a href="#about">About</a>
            <a href="#experience">Experience</a>
            <a href="#skills">Skills</a>
            <a href="#work">Work</a>
            <a href="#contact">Contact</a>
          </nav>
          <a className="header-contact" href="#contact">
            Let’s talk <Arrow diagonal />
          </a>
        </div>
      </header>

      <main id="top">
        <section className="hero container">
          <div className="hero-copy">
            <div className="overline">
              MAGNOLIA, TEXAS
            </div>
            <h1>
              David Rees
            </h1>
            <div className="hero-role">Full-stack developer <span>&amp;</span> problem solver.</div>
            <p>
              I build useful software that connects people, applications, and
              data—from React interfaces and .NET backends to ERP integrations
              and automated workflows.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#contact">
                Get in touch <Arrow diagonal />
              </a>
              <a className="button secondary" href="#experience">
                View experience <Arrow />
              </a>
              <a className="button secondary" href="#work">
                See projects <Arrow />
              </a>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-visual-heading"><span>WHAT I WORK ON</span><Layers3 size={18} aria-hidden="true" /></div>
            <div className="hero-focus">
              <div><span className="hero-focus-icon"><PanelsTopLeft size={19} aria-hidden="true" /></span><span><strong>Web applications</strong><small>React · TypeScript</small></span></div>
              <div><span className="hero-focus-icon"><Network size={19} aria-hidden="true" /></span><span><strong>Backends &amp; integrations</strong><small>.NET · ERP systems</small></span></div>
              <div><span className="hero-focus-icon"><Database size={19} aria-hidden="true" /></span><span><strong>Data &amp; automation</strong><small>SQL · Azure Functions</small></span></div>
            </div>
          </div>
        </section>

        <div className="container highlights">
          <div>
            <span>FOCUS</span>
            <strong>Full-stack development</strong>
            <p>Useful software, end to end</p>
          </div>
          <div>
            <span>BACKGROUND</span>
            <strong>Engineering + code</strong>
            <p>Built for real-world workflows</p>
          </div>
          <div>
            <span>CORE STACK</span>
            <strong>React · TypeScript · .NET</strong>
            <p>Connected to systems and data</p>
          </div>
        </div>

        <section className="container section" id="about">
          <SectionLabel number="01">ABOUT</SectionLabel>
          <div className="section-layout">
            <div>
              <h2>
                A little engineering.
                <br />
                <span>A lot of code.</span>
              </h2>
            </div>
            <div className="section-copy">
              <p className="lead">
                I like figuring out how things work—and finding ways to make
                them work better.
              </p>
              <p>
                I’m a full-stack developer with a background in engineering. At
                MI Windows &amp; Doors, I’ve worked on everything from
                purchasing and production to inventory and reporting, connecting
                the apps people use to the ERP and the data behind it all. Most
                of my projects use .NET backends.
              </p>
              <p>
                I’ve also worked on CI/CD workflows and SQL database design and
                development, including building stored procedures and functions
                and improving query performance.
              </p>
              <p>
                Before that, I worked in mechanical design and built engineering
                tools at Zahroof Valves. That mix has given me a good feel for
                both the technical side and the day-to-day work the software is
                there to support.
              </p>
            </div>
          </div>
        </section>

        <section className="container section" id="experience">
          <SectionLabel number="02">EXPERIENCE</SectionLabel>
          <div className="experience">
            {experience.map((job) => (
              <article className="experience-row" key={`${job.company}-${job.yearFrom}`}>
                <div>
                  <div className="experience-date">{job.yearFrom} — {job.yearTo}</div>
                  <div className="experience-location">{job.location}</div>
                </div>
                <div>
                  <h3>{job.role}</h3>
                  <p className="experience-company">{job.company}</p>
                  <p>{job.description}</p>
                  <ul className="experience-points">
                    {job.points.map((point) => <li key={point}>{point}</li>)}
                  </ul>
                  <div className="tags">
                    {job.skills.map((skill) => <span key={skill}>{skill}</span>)}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="container section" id="skills">
          <SectionLabel number="03">SKILLS</SectionLabel>

          <div className="skills-grid">
            {skillGroups.map((group) => (
              <article className="skill-group" key={group.title}>
                <h3>{group.title}</h3>
                <p>{group.description}</p>
                <div className="skills-list">
                  {group.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="container section" id="work">
          <SectionLabel number="04">SELECTED WORK</SectionLabel>
          <article className="game-card business-card">
            <div className="game-copy">
              <div className="project-type">
                FEATURED PROJECT <span>·</span> FULL-STACK / ERP
              </div>
              <h3>
                Business administration platform<span>.</span>
              </h3>
              <p>
                I built a React and TypeScript site with a C#/.NET backend and
                Entity Framework, connected to the ERP through UniObjects. Teams
                can look up orders, manifests, and invoices, create purchase
                orders, use dashboards, and manage who has access to what.
              </p>
              <div className="tags">
                <span>React</span>
                <span>TypeScript</span>
                <span>C# / .NET</span>
                <span>Entity Framework</span>
                <span>UniObjects</span>
                <span>ERP</span>
              </div>
            </div>
            <div
              className="business-visual"
              aria-label="The platform connects business users, applications, and ERP systems"
            >
              <span className="visual-label">CONNECTED OPERATIONS</span>
              <div className="business-flow">
                <div>
                  <span>01</span>
                  <strong>Business teams</strong>
                  <small>Purchasing · Orders · Reporting</small>
                </div>
                <div>
                  <span>02</span>
                  <strong>Full-stack application</strong>
                  <small>React · TypeScript · C#/.NET</small>
                </div>
                <div>
                  <span>03</span>
                  <strong>ERP &amp; integrations</strong>
                  <small>UniObjects · UniBasic · Data</small>
                </div>
              </div>
            </div>
          </article>

          <div className="projects-heading">
            <h3>
              More projects<span>.</span>
            </h3>
            <p>Different problems, different tools, lots of learning.</p>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="card-top">
                  <span className="project-icon" aria-hidden="true">
                    <project.icon size={20} />
                  </span>
                  <span className="card-number">
                    {project.number} /{" "}
                    {String(projects.length).padStart(2, "0")}
                  </span>
                </div>
                <div className="card-category">{project.category}</div>
                <h4>{project.title}</h4>
                <p>{project.description}</p>
                {project.image && (
                  <img
                    className="project-image"
                    src={project.image}
                    alt={project.title}
                  />
                )}
                <div className="tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <p className="work-note">
            <CornerDownRight size={14} aria-hidden="true" /> These work projects were built for internal teams.
          </p>
          <article className="game-card game-secondary">
            <div className="game-copy">
              <div className="project-type">FRONTEND CONTRIBUTION</div>
              <h3>
                Globalcade Simulator<span>.</span>
              </h3>
              <p>
                I’ve also helped with the Angular frontend for Globalcade
                Simulator, a third-party multiplayer simulator game. It’s a fun
                change of pace from ERP systems!
              </p>
              <div className="tags">
                <span>Angular</span>
                <span>Frontend</span>
                <span>Multiplayer</span>
              </div>
              <a
                href="https://www.globalcadesim.com"
                target="_blank"
                rel="noreferrer"
                className="game-link"
              >
                Check it out <Arrow diagonal />
              </a>
            </div>
            <div className="game-visual">
              <img
                src={`${import.meta.env.BASE_URL}globalcade-simulator.png`}
                alt="Globalcade Simulator multiplayer game showing ships on a blue ocean grid"
              />
            </div>
          </article>
        </section>

        <section className="container section contact-section" id="contact">
          <SectionLabel number="05">CONTACT</SectionLabel>
          <div className="contact-inner">
            <div>
              <h2>
                Let’s build something <span>useful.</span>
              </h2>
              <p>
                Have a project in mind or just want to connect? Find me on
                LinkedIn.
              </p>
            </div>
            <a
              className="button primary"
              href="https://www.linkedin.com/in/david-rees10/"
              target="_blank"
              rel="noreferrer"
            >
              Connect on LinkedIn <Arrow diagonal />
            </a>
          </div>
        </section>
      </main>
      <footer className="container footer">
        <p>© {new Date().getFullYear()} David Rees</p>
        <div>
          <a
            href="https://www.linkedin.com/in/david-rees10/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn <Arrow diagonal />
          </a>
          <a href="#top">Back to top <ArrowUp size={14} aria-hidden="true" /></a>
        </div>
      </footer>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
