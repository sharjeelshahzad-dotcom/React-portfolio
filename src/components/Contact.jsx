import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    u_name: '',
    u_email: '',
    u_subject: '',
    u_message: ''
  });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: '', message: '' });

    if (!formData.u_name || !formData.u_email || !formData.u_message) {
      setStatus({ type: 'error', message: 'Please fill all required fields.' });
      return;
    }

    if (!formData.u_email.includes('@')) {
      setStatus({ type: 'error', message: 'Please enter a valid email address.' });
      return;
    }

    setLoading(true);

    try {
      const response = await fetch('http://localhost/react-portfolio/backend/save_message.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const text = await response.text();
      let data;

      try {
        data = JSON.parse(text);
      } catch {
        throw new Error(text);
      }

      if (response.ok && data.success) {
        setStatus({
          type: 'success',
          message: `✨ Thanks ${formData.u_name}! Your message has been saved.`
        });
        setFormData({ u_name: '', u_email: '', u_subject: '', u_message: '' });
      } else {
        setStatus({ type: 'error', message: data.error || 'Something went wrong.' });
      }
    } catch (err) {
      setStatus({
        type: 'error',
        message: 'Backend se response nahi aa raha. URL aur Apache check karein.'
      });
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>
        <div className="contact-form">
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <input
                  type="text"
                  name="u_name"
                  value={formData.u_name}
                  onChange={handleChange}
                  placeholder="Full Name"
                  required
                />
              </div>
              <div className="form-group">
                <input
                  type="email"
                  name="u_email"
                  value={formData.u_email}
                  onChange={handleChange}
                  placeholder="Email Address"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <input
                type="text"
                name="u_subject"
                value={formData.u_subject}
                onChange={handleChange}
                placeholder="Subject"
              />
            </div>

            <div className="form-group">
              <textarea
                rows="5"
                name="u_message"
                value={formData.u_message}
                onChange={handleChange}
                placeholder="Tell me about your project or opportunity..."
                required
              />
            </div>

            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Sending...' : 'Send Message'}
            </button>

            {status.message && (
              <p style={{ marginTop: '1rem', color: status.type === 'error' ? '#dc2626' : '#16a34a' }}>
                {status.message}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;