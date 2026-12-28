import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowRight, Award, Braces, BrainCircuit, CarFront, Check, Copy,
  Database, ExternalLink, FileText, Github, HeartPulse, Linkedin,
  Mail, Menu, Moon, Sun, X
} from "lucide-react";
import "@fontsource-variable/manrope";
import "./styles.css";

const email = "ramsivaji0@gmail.com";
const gitHubUrl = "https://github.com/ramsivaji";
const linkedInUrl = "https://www.linkedin.com/in/rama-sivaji-kaisarlla/";
const certifications = [
  { title: "AWS Educate Machine Learning Foundations – Training Badge", issuer: "Amazon Web Services (AWS)", date: "Dec 2025" },
  { title: "Deloitte Australia – Data Analytics Job Simulation", issuer: "Forage", date: "Jul 2025" },
  { title: "Deloitte Australia – Technology Job Simulation", issuer: "Forage", date: "Jul 2025" },
  { title: "Tata – GenAI Powered Data Analytics Job Simulation", issuer: "Forage", date: "Jul 2025" },
  { title: "PMKVY 4.0 – Skill India Certificate (Python Programming / Web Development)", issuer: "Skill India" },
  { title: "Python Frameworks and Django for Beginners", issuer: "Udemy" }
];

const projects = [
  {
    title: "CarePoint",
    category: "Backend",
    description: "A hospital management API for scheduling visits and managing patient records. Role-based permissions control who can read and update each record.",
    tags: ["Python", "Django REST Framework", "PostgreSQL"],
    link: "https://carepoint-hospital-pi.vercel.app/",
    preview: CarePointPreview
  },
  {
    title: "PDF Maker",
    category: "Web App",
    description: "A browser-based tool for converting documents to PDF. A FastAPI service handles the conversion and returns the finished file for download.",
    tags: ["Python", "FastAPI", "HTML", "CSS"],
    link: "https://pdf-maker-chi.vercel.app/",
    preview: PdfPreview
  },
  {
    title: "AP & Telangana Tourism",
    category: "Web App",
    description: "A travel guide that lets visitors choose a state and explore destinations across Andhra Pradesh and Telangana.",
    tags: ["React", "Vite", "TypeScript"],
    link: "https://ramsivaji.github.io/discover-south-india/index.html",
    preview: TourismPreview
  },
  {
    title: "Automated Road Damage Detection",
    category: "AI / ML",
    description: "A YOLOv8 model trained on the RDD2022 dataset to identify potholes and cracks in drone images.",
    tags: ["Python", "YOLOv8"],
    icon: BrainCircuit
  },
  {
    title: "Student Management System",
    category: "Database",
    description: "A desktop application for creating, editing, finding, and deleting student records in MySQL.",
    tags: ["Python", "Tkinter", "MySQL"],
    link: "https://github.com/ramsivaji/student-mangement-system-using-pdbc-and-mysql-database.",
    icon: Database
  },
  {
    title: "ESP32-CAM Car",
    category: "Embedded / IoT",
    description: "A concept for a Wi-Fi controlled car with a camera that can pan and tilt using servo motors.",
    tags: ["ESP32-CAM", "Wi-Fi", "Servo motors"],
    icon: CarFront
  }
];

const categories = ["All projects", ...new Set(projects.map(project => project.category))];

const skills = [
  { title: "Programming Languages", logos: [{ name: "Python", file: "python" }, { name: "SQL", symbol: "database" }] },
  { title: "Backend Frameworks", logos: [{ name: "Django", file: "django" }, { name: "Django REST", symbol: "api" }, { name: "Flask", file: "flask" }] },
  { title: "Databases", logos: [{ name: "MySQL", file: "mysql" }, { name: "PostgreSQL", file: "postgresql" }] },
  { title: "Python Libraries", logos: [{ name: "Pandas", file: "pandas" }, { name: "NumPy", file: "numpy" }] },
  { title: "Tools & IDEs", logos: [{ name: "Git", file: "git" }, { name: "GitHub", file: "github" }, { name: "VS Code", file: "vscode" }, { name: "Jupyter", file: "jupyter" }] }
];

const navigation = [
  ["Projects", "#projects"], ["About", "#about"], ["Skills", "#skills"],
  ["Internships", "#internships"], ["Certifications", "#certifications"]
];

const facts = [
  ["Degree", "B.Tech, Computer Science (AI & ML)"],
  ["Experience", "Two internships at Concentrix"],
  ["Core stack", "Python, Django, PostgreSQL"]
];

function useActiveSection() {
  const [active, setActive] = useState("");
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      const current = entries.find(entry => entry.isIntersecting);
      if (current) setActive(`#${current.target.id}`);
    }, { rootMargin: "-25% 0px -74% 0px" });
    document.querySelectorAll("main section[id]").forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);
  return active;
}

function Header({ dark, toggleTheme }) {
  const [open, setOpen] = useState(false);
  const active = useActiveSection();
  const menuButton = useRef(null);

  function closeOnEscape(event) {
    if (open && event.key === "Escape") {
      setOpen(false);
      menuButton.current.focus();
    }
  }

  return (
    <header onKeyDown={closeOnEscape}>
      <div className="wrap topbar">
        <a className="brand" href="#home" onClick={() => setOpen(false)}>
          <span aria-hidden="true">RS</span>Rama Sivaji
        </a>
        <nav id="navigation" className={open ? "open" : ""} aria-label="Main navigation">
          {navigation.map(([name, href]) => (
            <a href={href} key={href} aria-current={active === href ? "location" : undefined}
              onClick={() => setOpen(false)}>{name}</a>
          ))}
        </nav>
        <div className="actions">
          <button className="icon-button" aria-label="Dark mode" aria-pressed={dark} onClick={toggleTheme}>
            {dark ? <Sun /> : <Moon />}
          </button>
          <a className="button contact-link" href="#contact" onClick={() => setOpen(false)}>Contact</a>
          <button className="icon-button menu" ref={menuButton} aria-controls="navigation" aria-expanded={open}
            aria-label="Toggle navigation" onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="wrap" id="intro" aria-labelledby="name">
      <div className="hero">
        <div className="intro">
          <div className="availability">Open to full-time opportunities</div>
          <h1 id="name">Rama Sivaji</h1>
          <p className="role">Python Backend Developer</p>
          <p className="summary">I build REST APIs and database-backed applications with Python, Django, and PostgreSQL. I also work with computer vision to detect road damage.</p>
          <div className="actions">
            <a className="button primary" href="#projects">View projects<ArrowRight /></a>
            <a className="button" href="#contact"><Mail />Get in touch</a>
          </div>
          <div className="socials">
            <a href={gitHubUrl} target="_blank" rel="noreferrer"><Github /> GitHub</a>
            <a href={linkedInUrl} target="_blank" rel="noreferrer"><Linkedin /> LinkedIn</a>
          </div>
        </div>
        <div className="portrait">
          <div className="portrait-crop">
            <img src={`${import.meta.env.BASE_URL}rama-thinking.webp`} alt="Rama Sivaji" width="720" height="1080" fetchpriority="high" />
          </div>
        </div>
      </div>
      <dl className="facts">
        {facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
      </dl>
    </section>
  );
}

function CarePointPreview() {
  return (
    <div className="preview care" aria-hidden="true">
      <div className="clinic-window">
        <div className="clinic-bar"><HeartPulse /> CarePoint</div>
        <div className="clinic-body">
          <div className="clinic-sidebar"><i /><i /><i /><i /></div>
          <div className="clinic-data">
            <strong>Patient records</strong>
            {[1, 2, 3].map(row => <div key={row} className="record"><i /><i /><i /></div>)}
          </div>
        </div>
      </div>
    </div>
  );
}

function PdfPreview() {
  return (
    <div className="preview pdf" aria-hidden="true">
      <div className="paper">
        <FileText strokeWidth={1.6} />
        <strong>PDF</strong>
        <i /><i /><i />
      </div>
    </div>
  );
}

function TourismPreview() {
  return (
    <div className="preview tourism" aria-hidden="true">
      <div className="postcard">
        <svg viewBox="0 0 100 68">
          <rect width="100" height="68" fill="#ffe3b8" />
          <circle cx="76" cy="20" r="9" fill="#f5993f" />
          <path d="M0 50 20 34 38 48 62 36 100 52V68H0z" fill="#86b69a" />
          <path d="M0 58q50-10 100 0v10H0z" fill="#2f7a5a" />
          <g fill="#b5533a">
            <path d="M46 13h8v5h-8zM42 19h16l1 8H41zM39 28h22l1 9H38zM36 38h28l1 9H35zM32 48h36v12H32z" />
          </g>
          <path d="M46 60v-7q4-5 8 0v7z" fill="#5f2a20" />
          <path d="M50 8v5" stroke="#d99a2b" strokeWidth="2" />
        </svg>
        <strong>Andhra Pradesh</strong>
      </div>
      <div className="postcard">
        <svg viewBox="0 0 100 68">
          <rect width="100" height="68" fill="#cfe8ee" />
          <circle cx="22" cy="18" r="7" fill="#fff6d8" />
          <path d="M0 52 24 42 50 50 78 40 100 50V68H0z" fill="#8dbba6" />
          <path d="M0 60h100v8H0z" fill="#3b7f68" />
          <g fill="#d8a95c">
            <path d="M28 18h6v43h-6zM66 18h6v43h-6zM42 24h4v12h-4zM54 24h4v12h-4z" />
            <path d="M27 18q0-6 4-8 4 2 4 8zM65 18q0-6 4-8 4 2 4 8zM41 24q0-4 3-6 3 2 3 6zM53 24q0-4 3-6 3 2 3 6z" />
            <path d="M34 34h32v27h-7V50q-9-12-18 0v11h-7z" />
          </g>
          <path d="M26 30h10M64 30h10M34 38h32" stroke="#a87832" strokeWidth="1.5" />
        </svg>
        <strong>Telangana</strong>
      </div>
    </div>
  );
}

function Project({ project }) {
  const { title, link, description, tags, preview: Preview, icon: Icon } = project;
  return (
    <article className={Preview ? "card featured" : "card"}>
      {Preview ? <Preview /> : <div className="project-icon"><Icon /></div>}
      <div className="project-info">
        <h3>{title}</h3>
        <p>{description}</p>
        <ul className="tags">{tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
      </div>
      {link && (
        <a className="project-link" href={link} target="_blank" rel="noreferrer">
          {link.startsWith(gitHubUrl) ? "Source code" : "Live site"}
          <span className="sr-only"> for {title}</span><ExternalLink />
        </a>
      )}
    </article>
  );
}

function Projects() {
  const [category, setCategory] = useState(categories[0]);
  const visible = projects.filter(project => category === categories[0] || project.category === category);
  return (
    <section className="projects section wrap" id="projects">
      <div className="heading">
        <h2>Selected projects</h2>
        <div className="filters" role="group" aria-label="Filter projects">
          {categories.map(name => (
            <button key={name} aria-pressed={category === name} onClick={() => setCategory(name)}>{name}</button>
          ))}
        </div>
      </div>
      <p role="status" className="sr-only">{visible.length === 1 ? "1 project" : `${visible.length} projects`} shown</p>
      <div className="project-grid">
        {visible.map(project => <Project key={project.title} project={project} />)}
      </div>
    </section>
  );
}

function Background() {
  return (
    <div className="wrap">
      <section className="section split" id="about">
        <h2>About me</h2>
        <div className="bio">
          <p>I’m Kaisarlla Rama Sivaji, a computer science graduate specializing in AI and machine learning. I’m looking for my first full-time role in Python backend development.</p>
          <p>During my internships at Concentrix, I checked AI responses and customer records for accuracy. In my own software, I focus on how data enters a system, who can change it, and how to find it again.</p>
        </div>
      </section>
      <section className="section split" id="skills">
        <h2>Technical skills</h2>
        <div className="skill-grid">
          {skills.map(group => (
            <div className="skill-group" key={group.title}>
              <h3>{group.title}</h3>
              <ul className="tools">
                {group.logos.map(logo => (
                  <li key={logo.name}>
                    <span aria-hidden="true">
                      {logo.file ? <img src={`${import.meta.env.BASE_URL}tech-logos/${logo.file}.svg`} alt="" loading="lazy" /> :
                        logo.symbol === "database" ? <Database /> : <Braces />}
                    </span>
                    {logo.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
      <section className="section split" id="internships">
        <h2>Internships &amp; education</h2>
        <div className="timeline">
          <article>
            <div className="meta"><span>Internship</span>16 Feb 2026 – 15 Mar 2026</div>
            <h3>Data Analyst</h3>
            <strong>Concentrix · Apple AI · Hyderabad</strong>
            <p>Evaluated AI responses against user prompts for accuracy and relevance. Recorded feedback and annotations for model evaluation.</p>
          </article>
          <article>
            <div className="meta"><span>Internship</span>Dec 2025 – Mar 2026</div>
            <h3>Research Analyst Intern</h3>
            <strong>Concentrix · Procore · Hyderabad</strong>
            <p>Verified and updated customer records in Salesforce, checking for missing information and inconsistent entries.</p>
          </article>
          <article>
            <div className="meta"><span>Education</span>Sep 2021 – Jul 2025</div>
            <h3>B.Tech in Computer Science Engineering (AI &amp; ML)</h3>
            <strong>Malla Reddy College of Engineering · CGPA 7.0</strong>
            <p>Sri Chaitanya Junior College (693 marks, 2019–2021) · Jasmine High School (CGPA 8.0, 2018–2019)</p>
          </article>
        </div>
      </section>
      <section className="section split" id="certifications">
        <div>
          <h2>Certifications</h2>
          <a className="profile" href={linkedInUrl} target="_blank" rel="noreferrer"><Linkedin />LinkedIn profile</a>
        </div>
        <ul className="certificates">
          {certifications.map(({ title, issuer, date }) => (
            <li key={title}>
              <Award aria-hidden="true" />
              <div><strong>{title}</strong><p>{issuer}{date && ` · ${date}`}</p></div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function Contact() {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <section className="wrap" id="contact">
      <div className="contact">
        <div>
          <h2>Get in touch</h2>
          <p>Hiring for a junior Python role or curious about a project?</p>
          <div className="email">
            <a href={`mailto:${email}`}>{email}</a>
            <button className="icon-button" onClick={copyEmail} aria-label="Copy email address">
              {copied ? <Check /> : <Copy />}
            </button>
            <span role="status">{copied && "Copied"}</span>
          </div>
        </div>
        <div className="actions">
          <a className="button" href={linkedInUrl} target="_blank" rel="noreferrer"><Linkedin />LinkedIn</a>
          <a className="button" href={gitHubUrl} target="_blank" rel="noreferrer"><Github />GitHub</a>
        </div>
      </div>
    </section>
  );
}

function App() {
  // index.html sets the initial class before first paint.
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"));

  function toggleTheme() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      // Storage can be unavailable in private browsing.
    }
  }

  return (
    <div className="app" id="home">
      <a className="skip" href="#projects">Skip to projects</a>
      <Header dark={dark} toggleTheme={toggleTheme} />
      <main>
        <Hero />
        <Projects />
        <Background />
        <Contact />
      </main>
      <footer className="wrap">
        <span>Kaisarlla Rama Sivaji</span>
        <a href="#home">Back to top</a>
      </footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
