import { useState } from 'react';
import './App.css';

const PROJECTS = [
  {
    id: 1,
    title: 'E-Commerce Dashboard',
    category: 'Web App',
    description: 'Real-time analytics, inventory tracking, and order management interface.',
    tech: ['React', 'Chart.js', 'REST API'],
    link: '#',
  },
  {
    id: 2,
    title: 'TaskFlow AI',
    category: 'Productivity',
    description: 'Smart kanban board that prioritizes daily tasks based on deadlines.',
    tech: ['React', 'Node.js', 'CSS Grid'],
    link: '#',
  },
  {
    id: 3,
    title: 'CryptoPulse Tracker',
    category: 'Web App',
    description: 'Live cryptocurrency price alerts and historical portfolio performance.',
    tech: ['React', 'WebSockets', 'Vite'],
    link: '#',
  },
  {
    id: 4,
    title: 'Minimalist Weather UI',
    category: 'Design',
    description: 'Clean 7-day forecast card system with dynamic weather backgrounds.',
    tech: ['React', 'OpenWeather API', 'CSS'],
    link: '#',
  },
];

const SKILLS = [
  'JavaScript (ES6+)',  
  'React & Hooks',
  'HTML5 & CSS3',
  'Git & GitHub',
  'REST APIs',
  'Responsive Design',
];

function App() {
  const [filter, setFilter] = useState('All');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const filteredProjects =
    filter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === filter);

  function handleSubmit(e) {
    e.preventDefault();
    if (!formData.name || !formData.email) return;
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
  }

  return (
    <div className="portfolio">
      {/* Navigation */}
      <nav className="navbar">
        <a href="#home" className="logo">
          Dev<span>Portfolio</span>
        </a>
        <div className="nav-links">
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <header id="home" className="hero">
        <p className="badge">Available for Opportunities</p>
        <h1>
          Hi, I’m <span className="highlight">Your Name</span>.
          <br />I build fast, modern web experiences.
        </h1>
        <p className="subtitle">
          Frontend Developer specializing in React, clean user interfaces, and
          interactive web applications.
        </p>
        <div className="hero-buttons">
          <a href="#projects" className="btn primary">
            View My Work
          </a>
          <a href="#contact" className="btn secondary">
            Get In Touch
          </a>
        </div>
      </header>

      {/* Projects Section */}
      <section id="projects" className="section">
        <div className="section-header">
          <h2>Featured Projects</h2>
          <div className="filter-tabs">
            {['All', 'Web App', 'Productivity', 'Design'].map((category) => (
              <button
                key={category}
                className={`tab ${filter === category ? 'active' : ''}`}
                onClick={() => setFilter(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="project-grid">
          {filteredProjects.map((project) => (
            <div key={project.id} className="project-card">
              <span className="category-tag">{project.category}</span>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="tech-stack">
                {project.tech.map((item) => (
                  <span key={item} className="tech-pill">
                    {item}
                  </span>
                ))}
              </div>
              <a href={project.link} className="project-link">
                Live Demo →
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="section">
        <h2>Skills & Tools</h2>
        <div className="skills-grid">
          {SKILLS.map((skill) => (
            <div key={skill} className="skill-card">
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section">
        <h2>Let’s Work Together</h2>
        {submitted ? (
          <div className="success-box">
            <h3>Message Sent!</h3>
            <p>Thanks for reaching out. I’ll get back to you soon.</p>
            <button className="btn secondary" onClick={() => setSubmitted(false)}>
              Send Another Message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="contact-form">
            <input
              type="text"
              placeholder="Your Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
            <input
              type="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />
            <textarea
              rows="4"
              placeholder="Tell me about your project..."
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              required
            />
            <button type="submit" className="btn primary">
              Send Message
            </button>
          </form>
        )}
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© {new Date().getFullYear()} Your Name. Built with React & Vite.</p>
      </footer>
    </div>
  );
}

export default App;