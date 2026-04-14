import React from 'react';

const projects = [
  {
    icon: "fab fa-amazon",
    title: "Amazon Homepage Clone",
    desc: "A pixel-perfect frontend clone of the Amazon homepage, demonstrating strong structural design, layout techniques, and modern UI practices.",
    tech: ["HTML5", "CSS3"],
    github: "https://github.com/sharjeelshahzad-dotcom/Amazon/tree/main/Amazon",
    demo: "https://gleeful-capybara-b4ce21.netlify.app/"
  },
  {
    icon: "fab fa-google",
    title: "Google Search UI",
    desc: "A clean, responsive replica of the classic Google search interface. This project focuses on precise alignment, spacing, and CSS flexbox styling.",
    tech: ["HTML5", "CSS3"],
    github: "https://github.com/sharjeelshahzad-dotcom/Google",
    demo: "https://aesthetic-kangaroo-344198.netlify.app/"
  },
  {
    icon: "fas fa-laptop-code",
    title: "Developer Portfolio",
    desc: "My personal digital identity featuring clean architecture, smooth CSS transitions, and a responsive mobile-first design strategy.",
    tech: ["HTML5", "CSS3", "JavaScript"],
    github: "https://github.com/sharjeelshahzad-dotcom/My-Portfolio",
    demo: "https://grand-zuccutto-f25491.netlify.app/"
  }
];

const Projects = () => {
  return (
    <section id="projects" className="section">
      <div className="container">
        <h2 className="section-title">Featured Projects</h2>
        <div className="projects-grid">
          {projects.map((proj, idx) => (
            <div key={idx} className="project-card">
              <div className="project-img">
                <i className={`${proj.icon} fa-3x`}></i>
              </div>
              <div className="project-info">
                <h3>{proj.title}</h3>
                <p>{proj.desc}</p>
                <div className="project-tech">
                  {proj.tech.map(t => <span key={t}>{t}</span>)}
                </div>
                <div className="project-links">
                  <a href={proj.github} target="_blank" rel="noreferrer"><i className="fab fa-github"></i> Code</a>
                  <a href={proj.demo} target="_blank" rel="noreferrer"><i className="fas fa-external-link-alt"></i> Live Demo</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;