import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight, Download, Github, Linkedin, Mail, MapPin,
  Database, Code2, Layers3, ClipboardList, ShieldCheck,
  BriefcaseBusiness, GraduationCap, ExternalLink, Menu,
  Search, X, BrainCircuit, Network, Leaf, Plane, Camera,
  Stethoscope, Building2, Headset, Filter
} from "lucide-react";
import "./styles.css";

const profile = {
  name: "Ruth Rovel",
  title: "Information Systems Engineering Undergraduate",
  location: "Sri Lanka",
  email: "natasharuth255@gmail.com",
  linkedin: "https://www.linkedin.com/in/ruth-rovel-b44269411/",
  github: "https://github.com/RovelRuth",
  cv: "/Ruth-Rovel-CV.pdf",
  photo: "/profile-photo.jpeg"
};

const skills = [
  {
    icon: ClipboardList,
    title: "Business & Systems Analysis",
    items: ["Requirements analysis", "User stories", "Functional specifications", "UML & BPMN", "SDLC", "Agile"]
  },
  {
    icon: Code2,
    title: "Programming & Development",
    items: ["Java", "Spring Boot", "React", "HTML & CSS", "Python", "C++"]
  },
  {
    icon: Database,
    title: "Data & Databases",
    items: ["SQL", "MySQL", "MongoDB", "Database design", "Data cleaning", "Model evaluation"]
  },
  {
    icon: Layers3,
    title: "Tools & Project Work",
    items: ["Git & GitHub", "Jira", "Postman", "Google Colab", "MS Office", "WBS & Gantt Charts"]
  }
];

const strengths = [
  "Analytical Thinking", "Problem Solving", "Attention to Detail",
  "Planning & Organisation", "Communication", "Adaptability",
  "Team Collaboration", "Time Management", "Continuous Learning"
];

const projects = [
  {
    number: "01",
    title: "Veterinary Hospital Management System (VHMS)",
    category: "Web Application",
    period: "Aug 2026 – Oct 2026",
    icon: Stethoscope,
    description:
      "A centralised web-based system designed for Sri Jayawardenapura Animal Hospital to support hospital operations, including appointments, veterinary consultations, medical records, inventory and billing.",
    contribution:
      "Contributed to system planning, architectural design, security considerations, integration and testing. My project area included veterinary consultation, medical records and treatment management.",
    technologies: ["React", "Java", "Spring Boot", "MongoDB", "REST API"],
    link: "https://github.com/DinethmiPeiris/Veterinary-Hospital-Management-System",
    linkText: "View GitHub Repository"
  },
  {
    number: "02",
    title: "MediStock AI",
    category: "Business & AI Concept",
    period: "Sep 2026 – Oct 2026",
    icon: BrainCircuit,
    description:
      "A proposed cloud-based pharmacy inventory and decision-support platform for small and medium-sized pharmacies in Sri Lanka. It aims to support better inventory decisions by considering medicine availability, expiry risk and changing demand.",
    contribution:
      "Prepared market and competitor analysis, Business Model Canvas, and financial and ethical planning as part of the business plan project.",
    technologies: ["AI Concept", "Inventory Management", "Demand Forecasting", "Business Analysis"]
  },
  {
    number: "03",
    title: "Photography Booking & Management System",
    category: "Web Application",
    period: "Mar 2026 – May 2026",
    icon: Camera,
    description:
      "A web-based platform developed to centralise photography business operations, including package browsing, booking management, payment handling, promotions, user management and customer feedback.",
    contribution:
      "Prepared requirements specifications, UML and BPMN models, and the product backlog as part of the project team.",
    technologies: ["Java 17", "Spring Boot", "Spring Security", "Hibernate / JPA", "Thymeleaf", "MySQL"],
    award: "First Runner-up – 2026 Project Showcase"
  },
  {
    number: "04",
    title: "Web-based Help Desk System",
    category: "Web Application",
    period: "Jul 2025 – Oct 2025",
    icon: Headset,
    description:
      "An intranet-based help desk platform designed for university students to report and track IT, academic and hostel-related issues. It supports ticket management, self-service resources and administrative oversight.",
    contribution:
      "Worked as a member of the project team on the system and its database design.",
    technologies: ["Software Engineering", "Web Application", "SQL", "Database Design"]
  },
  {
    number: "05",
    title: "AI in Personalised Learning",
    category: "Research & Technical Writing",
    period: "Mar 2025 – Apr 2025",
    icon: BrainCircuit,
    description:
      "A survey research project investigating the impact of Artificial Intelligence on personalised learning among SLIIT students, including AI tool usage, learning benefits, challenges and future expectations.",
    contribution:
      "Contributed to the academic survey research and technical writing report.",
    technologies: ["Artificial Intelligence", "Survey Research", "Technical Writing"]
  },
  {
    number: "06",
    title: "RiskGuard AI",
    category: "Machine Learning",
    period: "Sep 2025 – Oct 2025",
    icon: ShieldCheck,
    description:
      "A machine learning project focused on predicting Chronic Kidney Disease risk and supporting early identification. The project explored health indicators to estimate risk and assist further medical evaluation.",
    contribution:
      "Worked on the machine learning project involving data preparation, dimensionality reduction and model comparison and evaluation.",
    technologies: ["Python", "Machine Learning", "PCA", "Google Colab", "Model Evaluation"]
  },
  {
    number: "07",
    title: "Tourism Package Customization Platform",
    category: "Java Application",
    period: "Apr 2025 – May 2025",
    icon: Plane,
    description:
      "A Java-based platform designed to support tourism package customisation and package management.",
    contribution:
      "Implemented the Package Sorting & Search component using the Quick Sort algorithm, allowing packages to be organised by criteria such as price or name. The component included package create, read, update and delete operations.",
    technologies: ["Java", "Quick Sort", "CRUD Operations", "Data Structures"]
  },
  {
    number: "08",
    title: "Arduino Automated Greenhouse System",
    category: "Hardware & Computing",
    period: "Aug 2024 – Oct 2024",
    icon: Leaf,
    description:
      "A first-year computing project focused on an automated greenhouse system. The project proposal covered the system background, problem, objectives, system diagram, methodology and evaluation approach.",
    contribution:
      "Participated as a member of the project team in the system proposal and presentation.",
    technologies: ["Arduino", "Fundamentals of Computing", "System Design"]
  },
  {
    number: "09",
    title: "Secure Organisational Network Design",
    category: "Networking & Security",
    period: "Aug 2024",
    icon: Network,
    description:
      "A network design assignment focused on planning a secure organisational network using a star topology, routers, switches and departmental VLANs.",
    contribution:
      "Participated in the group network design assignment, including network topology and IP addressing design.",
    technologies: ["Computer Networks", "Star Topology", "VLAN", "IP Addressing", "Network Design"]
  }
];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const categories = ["All", ...new Set(projects.map(p => p.category))];

  const filteredProjects = useMemo(() => {
    return projects.filter(project => {
      const matchesCategory = category === "All" || project.category === category;
      const text = `${project.title} ${project.description} ${project.technologies.join(" ")}`.toLowerCase();
      return matchesCategory && text.includes(search.toLowerCase());
    });
  }, [search, category]);

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#home">
          <span className="brand-mark">RR</span>
          <span>Ruth Rovel<span className="brand-dot">.</span></span>
        </a>

        <nav className="desktop-nav">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#education">Education</a>
          <a className="nav-contact" href="#contact">Contact <ArrowUpRight size={15} /></a>
        </nav>

        <a className="mobile-menu" href="#contact" aria-label="Go to contact">
          <Menu />
        </a>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="availability">
              <span className="status-dot" />
              INFORMATION SYSTEMS ENGINEERING
            </div>

            <p className="hero-kicker">Hello, I'm</p>
            <h1>Ruth <span>Rovel.</span></h1>

            <h2>
              Building the bridge between
              <span> business</span> and
              <span> technology.</span>
            </h2>

            <p className="hero-description">
              I’m an Information Systems Engineering undergraduate at SLIIT,
              interested in understanding business needs and translating them
              into practical technology solutions.
            </p>

            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore my work <ArrowUpRight size={17} />
              </a>
              <a className="button button-secondary" href="#contact">
                Get in touch
              </a>
            </div>

            <div className="hero-meta">
              <span><MapPin size={15} /> {profile.location}</span>
              <span className="meta-divider" />
              <span>BSc (Hons) Information Technology</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-orbit orbit-one" />
            <div className="visual-orbit orbit-two" />

            <div className="profile-photo-card">
              <img
                src={profile.photo}
                alt="Ruth Rovel professional portrait"
                onError={(e) => { e.currentTarget.style.display = "none"; }}
              />
              <div className="photo-fallback">
                <span>RR</span>
                <small>INFORMATION SYSTEMS<br />ENGINEERING</small>
              </div>
            </div>

            <div className="floating-note note-top">
              <span className="note-icon"><Layers3 size={17} /></span>
              <span>Business + Technology</span>
            </div>

            <div className="floating-note note-bottom">
              <span className="note-icon"><ShieldCheck size={17} /></span>
              <span>Learning by building</span>
            </div>

            <span className="visual-index">01 / PORTFOLIO</span>
          </div>
        </section>

        <section className="intro-strip">
          <div className="section-wrap strip-inner">
            <p>CURIOUS MIND. STRUCTURED THINKING. CONTINUOUS GROWTH.</p>
            <span>ISE UNDERGRADUATE <i>·</i> SLIIT <i>·</i> SRI LANKA</span>
          </div>
        </section>

        <section className="section-wrap section" id="about">
          <SectionHeading
            eyebrow="01 / ABOUT"
            title="A little about me"
            description="An aspiring IT professional with an interest in connecting people, processes and technology."
          />

          <div className="about-grid">
            <div className="about-main">
              <p className="lead">
                I enjoy exploring how information systems can solve real-world business problems.
              </p>
              <p>
                I am currently pursuing a BSc (Hons) in Information Technology,
                specialising in Information Systems Engineering at SLIIT.
                Through academic projects and professional experience, I am
                developing my understanding of systems analysis, software
                development, databases and project coordination.
              </p>
              <p>
                I value clear communication, organised work and continuous
                learning. I am particularly interested in growing across
                project management, IT governance and audit, business analysis
                and quality assurance.
              </p>
            </div>

            <aside className="about-aside">
              <div className="aside-label">AREAS OF INTEREST</div>
              {[
                "Project Management",
                "IT Audit & Governance",
                "Business Analysis",
                "Quality Assurance"
              ].map((item, i) => (
                <div className="interest-item" key={item}>
                  <span>0{i + 1}</span>{item}
                </div>
              ))}
            </aside>
          </div>
        </section>

        <section className="section section-tinted" id="skills">
          <div className="section-wrap">
            <SectionHeading
              eyebrow="02 / CAPABILITIES"
              title="Skills & capabilities"
              description="A growing toolkit across analysis, development, data and collaboration."
            />

            <div className="skills-grid">
              {skills.map(skill => {
                const Icon = skill.icon;
                return (
                  <article className="skill-card" key={skill.title}>
                    <div className="skill-icon"><Icon size={21} /></div>
                    <h3>{skill.title}</h3>
                    <ul>
                      {skill.items.map(item => <li key={item}>{item}</li>)}
                    </ul>
                  </article>
                );
              })}
            </div>

            <div className="strengths">
              <h3>Professional strengths</h3>
              <div className="tag-list">
                {strengths.map(item => <span className="tag" key={item}>{item}</span>)}
              </div>
            </div>
          </div>
        </section>

        <section className="section section-wrap" id="projects">
          <SectionHeading
            eyebrow="03 / MY WORK"
            title="Academic projects"
            description="A collection of academic projects exploring information systems, business analysis, software development, machine learning and technology."
          />

          <div className="project-tools">
            <div className="project-search">
              <Search size={17} />
              <input
                type="text"
                placeholder="Search projects or technologies..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
              {search && (
                <button onClick={() => setSearch("")} aria-label="Clear search">
                  <X size={16} />
                </button>
              )}
            </div>

            <div className="category-filter">
              <Filter size={16} />
              <select value={category} onChange={e => setCategory(e.target.value)}>
                {categories.map(item => <option key={item}>{item}</option>)}
              </select>
            </div>
          </div>

          <div className="project-count">
            Showing {filteredProjects.length} of {projects.length} projects
          </div>

          <div className="projects-grid">
            {filteredProjects.map(project => {
              const Icon = project.icon;
              return (
                <article className="project-card" key={project.number}>
                  <div className="project-card-top">
                    <div className="project-icon"><Icon size={24} /></div>
                    <span className="project-number">PROJECT / {project.number}</span>
                  </div>

                  <span className="project-type">{project.category}</span>
                  <h3>{project.title}</h3>
                  <span className="project-period">{project.period}</span>

                  <p>{project.description}</p>

                  <h4>My contribution</h4>
                  <p>{project.contribution}</p>

                  <div className="tech-list">
                    {project.technologies.map(tech => <span key={tech}>{tech}</span>)}
                  </div>

                  {project.award && (
                    <div className="project-award">
                      <span>✦</span> {project.award}
                    </div>
                  )}

                  {project.link && (
                    <a className="project-link" href={project.link} target="_blank" rel="noreferrer">
                      <Github size={16} /> {project.linkText} <ExternalLink size={14} />
                    </a>
                  )}
                </article>
              );
            })}
          </div>

          {filteredProjects.length === 0 && (
            <div className="empty-state">
              No projects found. Try another search.
            </div>
          )}
        </section>

        <section className="section section-tinted" id="experience">
          <div className="section-wrap">
            <SectionHeading
              eyebrow="04 / EXPERIENCE"
              title="Professional experience"
              description="Learning through workplace exposure and practical responsibilities."
            />

            <div className="timeline">
              <article className="timeline-item">
                <div className="timeline-marker"><BriefcaseBusiness size={18} /></div>
                <div className="timeline-content">
                  <span className="timeline-date">APR 2023 – OCT 2023 · 6 MONTHS</span>
                  <h3>Bank Trainee</h3>
                  <h4>People’s Bank · Wennappuwa</h4>
                  <p>
                    Supported daily banking operations and assisted customers
                    with service-related activities. Maintained accurate
                    documentation while following organisational procedures
                    and professional standards.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="section section-wrap" id="education">
          <SectionHeading
            eyebrow="05 / EDUCATION"
            title="Education & development"
            description="Building a foundation in information technology and business."
          />

          <div className="education-grid">
            <article className="education-card">
              <div className="education-icon"><GraduationCap size={23} /></div>
              <span className="timeline-date">APR 2024 – PRESENT · EXPECTED 2028</span>
              <h3>BSc (Hons) in Information Technology</h3>
              <h4>Sri Lanka Institute of Information Technology (SLIIT)</h4>
              <p>Specialisation: Information Systems Engineering</p>
              <p>Year 3 Semester 1 completed.</p>
            </article>

            <article className="education-card">
              <div className="education-icon"><GraduationCap size={23} /></div>
              <span className="timeline-date">2019 – 2020</span>
              <h3>Association of Accounting Technicians (AAT)</h3>
              <h4>Completed examinations</h4>
              <p>Accounting, Business Skills, Information Technology and Statistics.</p>
            </article>

            <article className="education-card">
              <div className="education-icon"><Building2 size={23} /></div>
              <span className="timeline-date">2021 / 2022</span>
              <h3>G.C.E. Advanced Level</h3>
              <h4>WEN/H.F.B School · Wennappuwa</h4>
              <p>Business Studies – A, Accounting – B, Economics – C.</p>
            </article>

            <article className="education-card">
              <div className="education-icon"><GraduationCap size={23} /></div>
              <span className="timeline-date">2018</span>
              <h3>G.C.E. Ordinary Level</h3>
              <h4>WEN/H.F.B School · Wennappuwa</h4>
              <p>Four A passes, three B passes and two C passes.</p>
            </article>
          </div>

          <div className="achievement-line">
            <span className="achievement-star">✦</span>
            <div>
              <b>Project Showcase Recognition</b>
              <p>First Runner-up – 2026 Project Showcase · Photography Booking & Management System (CISRA).</p>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner">
            <div>
              <span className="eyebrow eyebrow-light">06 / CONTACT</span>
              <h2>Let’s connect and<br /><span>create opportunities.</span></h2>
              <p>
                I’m open to learning, collaboration and opportunities to grow in the IT industry.
              </p>
            </div>

            <div className="contact-links">
              <a href={`mailto:${profile.email}`}>
                <Mail size={18} /> {profile.email} <ArrowUpRight size={16} />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                <Linkedin size={18} /> LinkedIn <ArrowUpRight size={16} />
              </a>
              <a href={profile.github} target="_blank" rel="noreferrer">
                <Github size={18} /> GitHub <ArrowUpRight size={16} />
              </a>
              <a href={profile.cv} target="_blank" rel="noreferrer">
                <Download size={18} /> Download CV <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="section-wrap footer-inner">
          <a className="brand footer-brand" href="#home">
            <span className="brand-mark">RR</span>
            <span>Ruth Rovel<span className="brand-dot">.</span></span>
          </a>
          <p>Designed with purpose. Built for continuous growth.</p>
          <span>© {new Date().getFullYear()} Ruth Rovel</span>
        </div>
      </footer>
    </>
  );
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode><App /></React.StrictMode>
);