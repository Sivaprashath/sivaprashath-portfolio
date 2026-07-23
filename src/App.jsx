import React, { useEffect, useState } from "react";
import "./App.css";

const skills = [
  "Java", "Python", "SQL", "JavaScript", "Go", "C", "C++",
  "React.js", "Node.js", "Express.js", "Spring Boot",
  "MySQL", "MongoDB", "MariaDB",
  "Git", "GitHub", "VS Code", "Postman"
];

const internships = [
  {
    title: "CIRCOR Flow Technologies",
    period: "May 2026",
    desc: "Worked as a React Developer to develop enterprise Q2P modules using React.js and REST APIs with Node.js, Express.js, and MariaDB."
  },
  {
    title: "Krish Tec",
    period: "Jun 2025",
    desc: "Worked as a Full Stack Developer building an Online Toy Shop application with React.js, Node.js, Express.js, authentication, and MongoDB."
  }
];

const projects = [
  {
    title: "Smart Career and Education Recommendation System",
    period: "2025–2026",
    desc: "AI-powered platform for personalized career and education recommendations using Next.js, React.js, and Ollama (Llama 3.2)."
  },
  {
    title: "Plain Text to SQL Query Converter",
    period: "2024–2025",
    desc: "Converts English queries into SQL statements using React, Node.js, and Express.js."
  },
  {
    title: "Online Toy Shop with Cart System",
    period: "2024–2025",
    desc: "Full-stack shopping application with cart functionality and MongoDB data management."
  },
  {
    title: "Student Management System",
    period: "2024–2025",
    desc: "CRUD web app built with Spring Boot, Thymeleaf, HTML, CSS, and MySQL."
  }
];

const certifications = [
  "Human-Computer Interaction (HCI) – NPTEL (IIT Kharagpur), Elite + Silver, 91%",
  "Introduction to Industry 4.0 and Industrial Internet of Things – NPTEL (IIT Kharagpur)",
  "Learnathon 2024, ICT Academy"
];

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "dark");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <div className="app">
      <header className="hero">
        <nav className="nav">
          <div className="logo">SivaPrashath</div>

          <div className="navRight">
            <div className="navlinks">
              <a href="#about">About</a>
              <a href="#skills">Skills</a>
              <a href="#experience">Experience</a>
              <a href="#projects">Projects</a>
              <a href="#contact">Contact</a>
            </div>

            <button className="themeBtn" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
              {theme === "dark" ? "Light Mode" : "Dark Mode"}
            </button>
          </div>
        </nav>

        <div className="heroGrid">
          <div className="heroText">
            <p className="tag">B.Tech IT Student · Full Stack Developer</p>
            <h1>Sivaprashath S</h1>
            <p className="subtitle">
              Building modern web apps with React, Node.js, Express.js, Java, Python, and SQL.
            </p>

            <div className="heroBtns">
              <a className="btn primary" href="#contact">Contact Me</a>
              <a className="btn secondary" href="#projects">View Projects</a>
            </div>

            <div className="socialLinks">
              <a href="https://www.linkedin.com/in/siva-prashath-s/" target="_blank" rel="noreferrer">LinkedIn</a>
              <a href="https://github.com/Sivaprashath" target="_blank" rel="noreferrer">GitHub</a>
              <a href="https://leetcode.com/u/Sivaprashath_S/" target="_blank" rel="noreferrer">LeetCode</a>
            </div>
          </div>

          <div className="heroImageWrap">
            <img src="/profile.jpg" alt="Sivaprashath" className="profileImage" />
          </div>
        </div>
      </header>

      <main>
        <section id="about" className="section card">
          <h2>About Me</h2>
          <p>
            Final-year B.Tech Information Technology student with hands-on experience in full stack
            development through internships and real-world enterprise projects. Skilled in Java, SQL,
            React.js, Node.js, Express.js, and Python, with experience building REST APIs,
            database-driven applications, and modern web solutions.
          </p>
        </section>

        <section id="skills" className="section">
          <h2>Skills</h2>
          <div className="grid tagsGrid">
            {skills.map((skill) => <span key={skill} className="pill">{skill}</span>)}
          </div>
        </section>

        <section id="experience" className="section">
          <h2>Internships</h2>
          <div className="grid twoCol">
            {internships.map((item) => (
              <article key={item.title} className="card">
                <h3>{item.title}</h3>
                <p className="muted">{item.period}</p>
                <p>{item.desc}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="projects" className="section">
          <h2>Projects</h2>
          <div className="grid twoCol">
            {projects.map((item) => (
              <article key={item.title} className="card">
                <h3>{item.title}</h3>
                <p className="muted">{item.period}</p>
                <p>{item.desc}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section card">
          <h2>Education</h2>
          <p><strong>Dr. NGP Institute of Technology, Coimbatore</strong> — B.Tech Information Technology (2023–2027), CGPA: 8.5</p>
          <p><strong>Sri Ramakrishna Vidyalaya Matriculation Higher Secondary School, Tiruppur</strong> — 86.17%</p>
        </section>

        <section className="section card">
          <h2>Certifications</h2>
          <ul className="list">
            {certifications.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </section>

        <section id="contact" className="section card contact">
          <h2>Contact</h2>
          <p>Email: sivaprashathsivaprashath74@gmail.com</p>
          <p>Phone: 9629997036</p>
          <p>Location: Tiruppur, Tamil Nadu, India</p>
          <p><a href="https://www.linkedin.com/in/siva-prashath-s/" target="_blank" rel="noreferrer">LinkedIn</a></p>
          <p><a href="https://github.com/Sivaprashath" target="_blank" rel="noreferrer">GitHub</a></p>
          <p><a href="https://leetcode.com/u/Sivaprashath_S/" target="_blank" rel="noreferrer">LeetCode</a></p>
        </section>
      </main>
    </div>
  );
}

export default App;