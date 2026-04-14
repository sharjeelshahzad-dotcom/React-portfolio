import React from 'react';

const About = () => {
  return (
    <section id="about" className="section">
      <div className="container">
        <h2 className="section-title">About me</h2>
        <div className="about-content">
          <div className="about-text">
            <p>
              I'm Sharjeel — A Frontend Developer dedicated to building performant and visually striking web interfaces with React and Tailwind CSS.
              Currently bridging the gap between design and functionality by integrating secure PHP backends into my digital products.
            </p>
            <p>
              My approach combines clean UI architecture with a focus on user experience. From managing local servers with XAMPP to building responsive components,
              I'm constantly evolving my stack to deliver value-driven web solutions.
            </p>
            <p>When I'm not coding, I contribute to open-source, mentor junior devs, or dive into UI/UX design concepts.</p>
          </div>
          <div className="info-list">
            <h4><i className="fas fa-id-card"></i> Quick Bio</h4>
            <ul>
              <li><i className="fas fa-map-marker-alt"></i> Lahore, Pakistan</li>
              <li><i className="fas fa-graduation-cap"></i> BSc Computer Science</li>
              <li><i className="fas fa-globe"></i> Open for freelance</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;