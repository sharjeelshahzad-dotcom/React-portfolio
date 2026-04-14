import React from 'react';

const skills = [
  { icon: "fab fa-react", name: "React" },
  { icon: "fab fa-node-js", name: "jQuery" },
  { icon: "fab fa-php", name: "PHP / Laravel" },
  { icon: "fas fa-database", name: "SQLite" },
  { icon: "fab fa-js", name: "JavaScript" },
  { icon: "fab fa-git-alt", name: "Git/GitHub Actions" },
  { icon: "fas fa-mobile-alt", name: "Tailwind / Bootstrap" }
];

const Skills = () => {
  return (
    <section id="skills" className="section">
      <div className="container">
        <h2 className="section-title">Tech Stack & Tools</h2>
        <div className="skills-grid">
          {skills.map((skill, idx) => (
            <div key={idx} className="skill-card">
              <i className={skill.icon}></i> {skill.name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;