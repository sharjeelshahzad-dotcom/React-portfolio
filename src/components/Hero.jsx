import React from 'react';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <div className="hero-content">
          <span className="hero-badge"><i className="fas fa-code"></i> Full Stack Engineer</span>
          <h1>
            Crafting <span className="hero-highlight">scalable</span> web solutions<br />from frontend to backend
          </h1>
          <p className="hero-desc">
            I'm Sharjeel — I craft polished, responsive user interfaces with React and Tailwind CSS.
            Currently bridging frontend aesthetics with secure PHP backends to build complete, functional digital products.
          </p>
          <div className="hero-buttons">
            <a href="#projects" className="btn-primary">Explore Work <i className="fas fa-arrow-right"></i></a>
            <a href="#contact" className="btn-outline">Let's Connect</a>
          </div>
          <div className="social-icons">
            <a href="https://github.com/sharjeelshahzad-dotcom" target="_blank" rel="noreferrer" aria-label="GitHub"><i className="fab fa-github"></i></a>
            <a href="https://www.linkedin.com/in/sharjeel-shahzad-1527623aa/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><i className="fab fa-linkedin-in"></i></a>
            <a href="https://x.com/Sharjeel_Pro" target="_blank" rel="noreferrer" aria-label="Twitter"><i className="fab fa-twitter"></i></a>
            {/* <a href="https://stackoverflow.com/users/123456/sharjeel-shahzad" target="_blank" rel="noreferrer" aria-label="Stack Overflow"><i className="fab fa-stack-overflow"></i></a> */}
          </div>
        </div>
        <div className="hero-visual">
          <i className="fas fa-laptop-code code-icon"></i>
          <p style={{ marginTop: '1rem', fontWeight: 500 }}>Frontend Development • Responsive Web Design • Backend Integration</p>
          <div style={{ marginTop: '0.8rem', fontSize: '0.8rem', color: '#4b5563' }}>Tailwind CSS • React • jQuery • PHP • SQL</div>
        </div>
      </div>
    </section>
  );
};

export default Hero;