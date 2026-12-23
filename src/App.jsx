import React, { useEffect, useRef, useState } from "react";
import profilePhoto from "../assets/images/ayman-mansour.png";
import cybersecurityImage from "../assets/images/cybersecurity.jpg";
import tabibiImage from "../assets/images/Tabibi.png";
import teryagImage from "../assets/images/Teryag.jpeg";
import resumeFile from "../assets/documents/Ayman_Mansour_Nagy_CV.pdf";

const navigation = [
  { id: "home", label: "Home", icon: "fa-house" },
  { id: "about", label: "About", icon: "fa-user" },
  { id: "skills", label: "Skills", icon: "fa-code" },
  { id: "projects", label: "Projects", icon: "fa-laptop-code" },
  { id: "timeline", label: "Timeline", icon: "fa-timeline" },
  { id: "contact", label: "Contact", icon: "fa-paper-plane" }
];

const skills = [
  {
    title: "Front-End",
    icon: "fa-window-maximize",
    tags: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React", "Tailwind CSS", "Bootstrap"]
  },
  {
    title: "Programming",
    icon: "fa-code",
    tags: ["C++", "Python", "JavaScript", "TypeScript"]
  },
  {
    title: "Core IT",
    icon: "fa-diagram-project",
    tags: ["OOP", "Data Structures", "Algorithms", "Networks", "Databases (SQL)"]
  },
  {
    title: "Tools",
    icon: "fa-screwdriver-wrench",
    tags: ["Git & GitHub", "VS Code", "Figma", "Postman"]
  }
];

const projects = [
  {
    name: "Teryag",
    image: teryagImage,
    alt: "Teryag Digital Pharmacy Web Application",
    description:
      "A comprehensive digital pharmacy solution connecting patients with local pharmacies, streamlining medication delivery and prescription management with an intuitive dark-mode interface.",
    tags: ["React", "Node.js", "MongoDB"],
    demo: "https://teryak.vercel.app/",
    github: "https://github.com/eslamyf/Teryak"
  },
  {
    name: "Doctork",
    image: tabibiImage,
    alt: "Doctork Medical Clinic Scheduling Platform",
    description:
      "An elegant, frictionless scheduling system designed for modern clinics, featuring real-time availability synchronization and secure patient portal integration.",
    tags: ["React.js  ", "Tailwind CSS", "PostgreSQL"],
    demo: "https://doctork-kappa.vercel.app/",
    github: "https://github.com/mansourayman146-oss/doctork"
  },
  {
    name: "Cybersecurity Awareness Tool",
    image: cybersecurityImage,
    alt: "Interactive Cybersecurity Awareness Tool",
    description:
      "An interactive educational platform designed to train employees on phishing identification and digital hygiene, utilizing gamified terminal-like interfaces.",
    tags: ["Vue.js", "Python", "Docker"],
    comingSoon: true
  }
];

const milestones = [
  {
    title: "Bachelor of Information Technology",
    subtitle: "South Valley University (Qena)",
    date: "2024 — 2028",
    description:
      "Pursuing a comprehensive curriculum focused on software engineering, data structures, and advanced algorithms. Active participant in university tech initiatives."
  },
  {
    title: "Front-End Developer",
    subtitle: "Freelance & Tech Startups",
    date: "Freelance / Contract",
    description:
      "Architected and developed high-performance web applications focusing on complex state management and pixel-perfect UI implementation using React and modern CSS.",
    highlights: [
      "Led development of 'Teryag' interface and design system.",
      "Optimized rendering performance and responsiveness by 40%."
    ]
  },
  {
    title: "Project Lead & Developer",
    subtitle: "NASA Space Apps Challenge",
    date: "Global Hackathon",
    description:
      "Led a multi-disciplinary team to develop a data-visualization tool leveraging NASA open data APIs. Managed project scope, technical architecture, and final presentation."
  }
];

const developerCode = `const developer = {
  name: 'Ayman Mansour',
  role: 'Front-End Engineer',
  skills: ['React', 'TypeScript', 'Data Structures'],
  passion: 'Building scalable UI'
};`;

function Icon({ name, prefix = "fa-solid" }) {
  return <i className={`${prefix} ${name}`} aria-hidden="true" />;
}

function SectionHeading({ title }) {
  return (
    <div className="section-heading">
      <h2>{title}</h2>
    </div>
  );
}

function Navbar({ activeSection, isLightMode, onToggleTheme, isMenuOpen, onToggleMenu, onCloseMenu, menuButtonRef }) {
  return (
    <header className="navbar" id="navbar">
      <div className="nav-container">
        <a href="#home" className="logo" aria-label="Ayman Mansour Homepage">
          <span className="logo-icon">AM</span>
          <span className="logo-name">AYMAN MANSOUR</span>
        </a>

        <div className="nav-actions">
          <nav className="nav-links" aria-label="Main Navigation">
            {navigation.map((item) => (
              <a
                href={`#${item.id}`}
                className={activeSection === item.id ? "active" : ""}
                aria-current={activeSection === item.id ? "location" : undefined}
                key={item.id}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            className="theme-toggle"
            type="button"
            aria-label={`Switch to ${isLightMode ? "dark" : "light"} theme`}
            title="Toggle theme"
            onClick={onToggleTheme}
          >
            <Icon name={isLightMode ? "fa-moon" : "fa-sun"} />
          </button>

          <button
            className="menu-btn"
            ref={menuButtonRef}
            type="button"
            aria-label={isMenuOpen ? "Close mobile navigation" : "Open mobile navigation"}
            aria-expanded={isMenuOpen}
            aria-controls="mobileNav"
            onClick={onToggleMenu}
          >
            <Icon name={isMenuOpen ? "fa-xmark" : "fa-bars"} />
          </button>
        </div>
      </div>

      <div
        className={`mobile-overlay${isMenuOpen ? " active" : ""}`}
        aria-hidden="true"
        onClick={onCloseMenu}
      />
      <MobileNavigation isOpen={isMenuOpen} activeSection={activeSection} onClose={onCloseMenu} />
    </header>
  );
}

function MobileNavigation({ isOpen, activeSection, onClose }) {
  return (
    <nav
      className={`mobile-nav${isOpen ? " show" : ""}`}
      id="mobileNav"
      aria-label="Mobile Navigation"
      aria-hidden={!isOpen}
      inert={!isOpen}
    >
      <button className="mobile-nav-close" type="button" aria-label="Close mobile navigation" onClick={onClose}>
        <Icon name="fa-xmark" />
      </button>
      {navigation.map((item) => (
        <a
          href={`#${item.id}`}
          className={activeSection === item.id ? "mobile-active" : ""}
          key={item.id}
          onClick={onClose}
        >
          <Icon name={item.icon} />
          {item.label}
        </a>
      ))}
    </nav>
  );
}

function Hero({ isProfileVisible, onShowProfile, onShowCode, onCopyCode }) {
  const runButtonRef = useRef(null);
  const backButtonRef = useRef(null);
  const previousView = useRef(isProfileVisible);

  useEffect(() => {
    if (previousView.current !== isProfileVisible) {
      (isProfileVisible ? backButtonRef : runButtonRef).current?.focus();
      previousView.current = isProfileVisible;
    }
  }, [isProfileVisible]);

  return (
    <section className="hero" id="home">
      <div className="hero-container">
        <div className="hero-content">
          <p className="hero-status"><span /> Open to opportunities</p>
          <p className="hello">Hi, I’m</p>
          <h1><span>Ayman</span> Mansour</h1>
          <h2>Front-End Developer &amp;<br />Information Technology Student</h2>
          <p className="description">
            Engineering modern, interactive web experiences with a focus on performance, scalable architecture, and pixel-perfect UI. Bridging the gap between design and deep technical execution.
          </p>
          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">
              View My Work <Icon name="fa-arrow-up-right-from-square" />
            </a>
            <a href="#contact" className="secondary-btn contact-cta-btn">
              Start your project <Icon name="fa-paper-plane" />
            </a>
            <a
              href={resumeFile}
              className="resume-icon-btn"
              download="Ayman_Mansour_CV.pdf"
              aria-label="Download CV"
              title="Download CV"
            >
              <span>CV</span>
              <Icon name="fa-arrow-down" />
            </a>
          </div>
        </div>

        <div className="terminal-wrapper">
          <div
            className={`terminal${isProfileVisible ? " is-flipped" : ""}`}
            role="region"
            aria-label="Developer code and profile"
          >
            <div className="terminal-card">
              <div className="terminal-face terminal-front" aria-hidden={isProfileVisible}>
                <TerminalHeader title="ayman_dev /portfolio">
                  <button
                    className="terminal-btn"
                    type="button"
                    title="Copy code snippet"
                    aria-label="Copy code"
                    tabIndex={isProfileVisible ? -1 : 0}
                    onClick={() => onCopyCode(developerCode)}
                  >
                    <Icon name="fa-copy" prefix="fa-regular" />
                  </button>
                </TerminalHeader>
                <div className="terminal-body">
                  <pre>
                    <span className="green-text">const</span> <span className="light-text">developer</span> = {"{"}
                    {"\n"}    <span className="property">name:</span> <span className="pink-text">'Ayman Mansour'</span>,
                    {"\n"}    <span className="property">role:</span> <span className="pink-text">'Front-End Engineer'</span>,
                    {"\n"}    <span className="property">skills:</span> [<span className="pink-text">'React'</span>, <span className="pink-text">'TypeScript'</span>, <span className="pink-text">'Data Structures'</span>],
                    {"\n"}    <span className="property">passion:</span> <span className="pink-text">'Building scalable UI'</span>
                    {"\n"}{"};"}
                  </pre>
                  <button
                    className="terminal-run-btn"
                    ref={runButtonRef}
                    type="button"
                    title="Run the code and see my photo"
                    tabIndex={isProfileVisible ? -1 : 0}
                    onClick={onShowProfile}
                  >
                    <Icon name="fa-play" />
                    <span>Run</span>
                  </button>
                </div>
              </div>

              <div className="terminal-face terminal-back" aria-hidden={!isProfileVisible}>
                <TerminalHeader title="ayman_dev /profile">
                  <button
                    className="terminal-btn"
                    ref={backButtonRef}
                    type="button"
                    title="Back to code"
                    aria-label="Back to code"
                    tabIndex={isProfileVisible ? 0 : -1}
                    onClick={onShowCode}
                  >
                    <Icon name="fa-rotate-left" />
                  </button>
                </TerminalHeader>
                <figure className="terminal-photo">
                  <img src={profilePhoto} alt="Ayman Mansour" />
                  <figcaption>
                    <span className="terminal-photo-label">developer.init() complete</span>
                    <strong>Ayman Mansour</strong>
                    <span>Front-End Developer</span>
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TerminalHeader({ title, children }) {
  return (
    <div className="terminal-header">
      <div className="terminal-dots" aria-hidden="true">
        <span className="dot red" />
        <span className="dot yellow" />
        <span className="dot green" />
      </div>
      <div className="terminal-title">{title}</div>
      <div className="terminal-actions">{children}</div>
    </div>
  );
}

function About() {
  const stats = [
    { icon: "fa-laptop-code", value: "5+", label: "Projects Completed" },
    { icon: "fa-terminal", value: "10+", label: "Technologies" },
    { icon: "fa-clock", value: "3+", label: "Years Coding" },
    { icon: "fa-users", value: "5+", label: "Extra Activities" }
  ];

  return (
    <section className="about-section" id="about">
      <div className="about-container">
        <div className="about-card">
          <p>
            I am a passionate Information Technology student and a dedicated Front-End Developer. My journey in tech is driven by an insatiable curiosity for how complex systems are built and optimized.
          </p>
          <p>
            While I specialize in crafting sleek, responsive user interfaces, my academic background provides a strong foundation in core programming principles, data structures, and algorithms, allowing me to approach web development with an engineering mindset.
          </p>
        </div>
        <div className="about-stats">
          {stats.map((stat) => (
            <div className="stat-card" key={stat.label}>
              <div className="stat-icon"><Icon name={stat.icon} /></div>
              <h3>{stat.value}</h3>
              <p>{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="skills-section" id="skills">
      <div className="skills-container">
        <SectionHeading title="Technical Skills" />
        <div className="skills-grid">
          {skills.map((group) => (
            <article className="skill-card" key={group.title}>
              <div className="skill-title">
                <Icon name={group.icon} />
                <h3>{group.title}</h3>
              </div>
              <div className="skill-line" />
              <div className="skill-tags">
                {group.tags.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects({ onPreviewComingSoon }) {
  return (
    <section className="projects-section" id="projects">
      <div className="projects-container">
        <SectionHeading title="Featured Projects" />
        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.name}>
              <div className="project-image">
                <img src={project.image} alt={project.alt} loading="lazy" decoding="async" />
              </div>
              <div className="project-content">
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <div className="project-tags">
                  {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                </div>
                <div className="project-buttons">
                  {project.comingSoon ? (
                    <button
                      type="button"
                      className="project-demo project-preview"
                      onClick={onPreviewComingSoon}
                    >
                      <Icon name="fa-eye" /> Preview
                    </button>
                  ) : (
                    <a href={project.demo} target="_blank" rel="noopener noreferrer" className="project-demo">
                      <Icon name="fa-arrow-up-right-from-square" /> Live Demo
                    </a>
                  )}
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-github">
                      <Icon name="fa-github" prefix="fa-brands" /> GitHub
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Timeline() {
  return (
    <section className="timeline-section" id="timeline">
      <div className="timeline-container">
        <SectionHeading title="Journey & Milestones" />
        <div className="timeline">
          {milestones.map((milestone) => (
            <article className="timeline-item" key={milestone.title}>
              <div className="timeline-dot"><span /></div>
              <div className="timeline-card">
                <div className="timeline-card-header">
                  <div>
                    <h3>{milestone.title}</h3>
                    <span className="timeline-subtitle">{milestone.subtitle}</span>
                  </div>
                  <span className="timeline-date">{milestone.date}</span>
                </div>
                <p>{milestone.description}</p>
                {milestone.highlights && (
                  <ul className="timeline-list">
                    {milestone.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact({ onCopyEmail }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const submissionInProgress = useRef(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submissionInProgress.current) return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const message = String(formData.get("message") || "").trim();
    const directEmail = new URLSearchParams({
      subject: `Portfolio message from ${name}`,
      body: `${message}\n\nFrom: ${name} (${email})`
    });

    if (!name || !message) {
      setSubmitStatus({
        type: "error",
        message: "Please enter your name and a message without leaving either field blank."
      });
      form.elements[name ? "message" : "name"].focus();
      return;
    }

    formData.set("name", name);
    formData.set("email", email);
    formData.set("message", message);
    submissionInProgress.current = true;
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await fetch("https://formspree.io/f/mgayplrg", {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json"
        },
        body: JSON.stringify(Object.fromEntries(formData.entries()))
      });
      let result;
      try {
        result = await response.json();
      } catch {
        throw new Error("The contact service returned an invalid response. Please try again.");
      }

      if (!response.ok) {
        const details = Array.isArray(result.errors)
          ? result.errors.map((error) => error.message).join(" ")
          : "";
        throw new Error(details || "The message could not be sent. Please try again.");
      }

      form.reset();
      setSubmitStatus({
        type: "success",
        message: "Thank you for your message! It has been sent successfully."
      });
    } catch (error) {
      setSubmitStatus({
        type: "error",
        message: error instanceof TypeError
          ? "Unable to connect right now. Please try again or email me directly."
          : `${error.message} You can also email me directly.`,
        fallbackHref: `mailto:masnourayman146@gmail.com?${directEmail.toString()}`
      });
    } finally {
      submissionInProgress.current = false;
      setIsSubmitting(false);
    }
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">
        <div className="contact-card">
          <div className="contact-content">
            <h2>Let’s Build<br />Something<br /><span>Great</span><br />Together.</h2>
            <p>
              Currently open for new opportunities, freelance projects, and collaborations. Whether you have a question or just want to say hi, feel free to reach out!
            </p>
            <div className="contact-socials">
              <a href="mailto:masnourayman146@gmail.com" className="social-btn" aria-label="Send direct email">
                <Icon name="fa-envelope" prefix="fa-regular" />
              </a>
              <a href="https://www.linkedin.com/in/aymanmansournagy/" target="_blank" rel="noopener noreferrer" className="social-btn" aria-label="LinkedIn Profile">
                <Icon name="fa-linkedin-in" prefix="fa-brands" />
              </a>
              <a href="https://github.com/mansourayman146-oss" target="_blank" rel="noopener noreferrer" className="social-btn" aria-label="GitHub Profile">
                <Icon name="fa-github" prefix="fa-brands" />
              </a>
              <button className="social-btn" type="button" aria-label="Copy email address" onClick={onCopyEmail}>
                <Icon name="fa-copy" prefix="fa-regular" />
              </button>
            </div>
          </div>

          <div className="contact-form-wrapper">
            <form
              className="contact-form"
              action="https://formspree.io/f/mgayplrg"
              method="POST"
              onSubmit={handleSubmit}
            >
              <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" style={{ display: "none" }} />
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input type="text" id="name" name="name" placeholder="Your Full Name" required autoComplete="name" />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input type="email" id="email" name="email" placeholder="your.email@example.com" required autoComplete="email" />
              </div>
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" placeholder="Hi Ayman, I would like to discuss..." required />
              </div>
              {submitStatus && (
                <p className={`form-status ${submitStatus.type}`} role={submitStatus.type === "error" ? "alert" : "status"}>
                  {submitStatus.message}{" "}
                  {submitStatus.type === "error" && (
                    <a href={submitStatus.fallbackHref}>Open a pre-filled email</a>
                  )}
                </p>
              )}
              <button type="submit" className="send-message-btn" disabled={isSubmitting}>
                <span>{isSubmitting ? "Sending..." : "Send Message"}</span>
                <Icon name="fa-paper-plane" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <a href="#home" className="footer-logo" aria-label="Ayman Mansour Homepage">
          <span className="footer-logo-icon">AM</span>
          <span>AYMAN MANSOUR</span>
        </a>
        <p className="footer-copy">
          &copy; {new Date().getFullYear()} Ayman Mansour. Engineered for the modern web.
        </p>
        <div className="footer-links">
          <a href="https://github.com/mansourayman146-oss" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/aymanmansournagy/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="mailto:masnourayman146@gmail.com">Email</a>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const [isLightMode, setIsLightMode] = useState(() => localStorage.getItem("theme") === "light");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileVisible, setIsProfileVisible] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [isComingSoonOpen, setIsComingSoonOpen] = useState(false);
  const menuButtonRef = useRef(null);
  const toastTimerRef = useRef(null);
  const comingSoonCloseRef = useRef(null);

  useEffect(() => {
    document.body.classList.toggle("light-mode", isLightMode);
    localStorage.setItem("theme", isLightMode ? "light" : "dark");
  }, [isLightMode]);

  useEffect(() => {
    document.body.classList.toggle("menu-open", isMenuOpen);
    if (isMenuOpen) {
      const closeOnEscape = (event) => {
        if (event.key === "Escape") {
          setIsMenuOpen(false);
          menuButtonRef.current?.focus();
        }
      };
      const closeOnOutsidePress = (event) => {
        if (
          !event.target.closest(".mobile-nav") &&
          !event.target.closest(".menu-btn")
        ) {
          setIsMenuOpen(false);
        }
      };
      window.addEventListener("keydown", closeOnEscape);
      document.addEventListener("pointerdown", closeOnOutsidePress);
      return () => {
        document.body.classList.remove("menu-open");
        window.removeEventListener("keydown", closeOnEscape);
        document.removeEventListener("pointerdown", closeOnOutsidePress);
      };
    }
    return undefined;
  }, [isMenuOpen]);

  useEffect(() => {
    let frame = 0;
    const updateScrollState = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        setShowBackToTop(window.scrollY > 420);
        const sections = document.querySelectorAll("main section[id]");
        let currentSection = "home";
        sections.forEach((section) => {
          if (section.getBoundingClientRect().top <= 160) currentSection = section.id;
        });
        setActiveSection((current) => current === currentSection ? current : currentSection);
      });
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateScrollState);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => () => window.clearTimeout(toastTimerRef.current), []);

  useEffect(() => {
    if (!isComingSoonOpen) return undefined;
    document.body.classList.add("modal-open");
    comingSoonCloseRef.current?.focus();
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setIsComingSoonOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.classList.remove("modal-open");
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [isComingSoonOpen]);

  const showToast = (message) => {
    window.clearTimeout(toastTimerRef.current);
    setToastMessage(message);
    toastTimerRef.current = window.setTimeout(() => setToastMessage(""), 2800);
  };

  const copyToClipboard = async (value, successMessage) => {
    try {
      await navigator.clipboard.writeText(value);
      showToast(successMessage);
    } catch {
      showToast("Clipboard access failed. Please copy the text manually.");
    }
  };

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <>
      <Navbar
        activeSection={activeSection}
        isLightMode={isLightMode}
        onToggleTheme={() => setIsLightMode((current) => !current)}
        isMenuOpen={isMenuOpen}
        onToggleMenu={() => setIsMenuOpen((current) => !current)}
        onCloseMenu={closeMenu}
        menuButtonRef={menuButtonRef}
      />
      <main>
        <Hero
          isProfileVisible={isProfileVisible}
          onShowProfile={() => setIsProfileVisible(true)}
          onShowCode={() => setIsProfileVisible(false)}
          onCopyCode={(code) => copyToClipboard(code, "Code copied to clipboard.")}
        />
        <About />
        <Skills />
        <Projects onPreviewComingSoon={() => setIsComingSoonOpen(true)} />
        <Timeline />
        <Contact onCopyEmail={() => copyToClipboard("masnourayman146@gmail.com", "Email address copied.")} />
      </main>
      <Footer />
      {isComingSoonOpen && (
        <div
          className="coming-soon-overlay"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setIsComingSoonOpen(false);
          }}
        >
          <div
            className="coming-soon-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="coming-soon-title"
            aria-describedby="coming-soon-description"
          >
            <button
              ref={comingSoonCloseRef}
              type="button"
              className="coming-soon-close"
              aria-label="Close preview"
              onClick={() => setIsComingSoonOpen(false)}
            >
              <Icon name="fa-xmark" />
            </button>
            <div className="coming-soon-icon">
              <Icon name="fa-rocket" />
            </div>
            <p className="coming-soon-kicker">Project Preview</p>
            <h2 id="coming-soon-title">Coming Soon</h2>
            <h3>Something Exciting Is Coming!</h3>
            <p id="coming-soon-description">
              This project is currently being prepared. I'm working on making it available soon.
            </p>
            <span className="coming-soon-status">
              <span /> Stay Tuned
            </span>
          </div>
        </div>
      )}
      <button
        className={`back-to-top${showBackToTop ? " show" : ""}`}
        type="button"
        aria-label="Scroll back to top"
        title="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <Icon name="fa-arrow-up" />
      </button>
      <div className={`portfolio-toast${toastMessage ? " show" : ""}`} role="status" aria-live="polite">
        <Icon name="fa-circle-check" />
        <span>{toastMessage}</span>
      </div>
    </>
  );
}
