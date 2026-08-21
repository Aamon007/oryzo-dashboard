import { useState } from 'react';
import PropTypes from 'prop-types';
import SectionTitle from '../components/SectionTitle';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Contact.css';

const contactInfo = [
  { icon: '📍', label: 'Visit', value: '142 Pixel Avenue, Neo City, NC 90210' },
  { icon: '✉️', label: 'Email', value: 'hello@nexusplay.gg' },
  { icon: '☎️', label: 'Phone', value: '+1 (800) 555-GAME' },
  { icon: '🕒', label: 'Hours', value: 'Mon-Sun, 24/7 support' },
];

const socials = [
  { label: 'Twitter', href: '#' },
  { label: 'Discord', href: '#' },
  { label: 'YouTube', href: '#' },
  { label: 'Twitch', href: '#' },
];

const faqs = [
  {
    q: 'How long does shipping take?',
    a: 'Standard delivery lands in 2-4 business days. Express ships same day with tracking.',
  },
  {
    q: 'What warranty covers my gear?',
    a: 'Every product ships with a 2-year limited warranty plus a 30-day no-hassle return.',
  },
  {
    q: 'Do you build custom PCs?',
    a: 'Yes. Our experts design fully custom builds — browse Services or drop us a line.',
  },
  {
    q: 'Can I change or cancel my order?',
    a: 'Orders not yet shipped can be changed or cancelled from your account or by contacting support.',
  },
];

const initialForm = { name: '', email: '', subject: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const { ref, visible } = useScrollReveal();

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.email.trim()) {
      next.email = 'Please enter your email.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) next.subject = 'Please add a subject.';
    if (!form.message.trim()) {
      next.message = 'Please enter a message.';
    } else if (form.message.trim().length < 10) {
      next.message = 'Message should be at least 10 characters.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus('sending');
    setTimeout(() => {
      setStatus('success');
      setForm(initialForm);
      setTimeout(() => setStatus('idle'), 4000);
    }, 900);
  };

  return (
    <div className="contact">
      <section className="page-header">
        <div className="container">
          <span className="chip">Get in Touch</span>
          <h1 className="page-header-title">Contact Us</h1>
          <p className="page-header-subtitle">
            Questions, custom builds or warranty claims &mdash; our team is here 24/7.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div ref={ref} className={`contact-grid reveal ${visible ? 'is-visible' : ''}`}>
            <div className="contact-info">
              <SectionTitle align="left" eyebrow="Reach us" title="Let's talk" />
              <p className="contact-info-lead">
                Reach out through any channel below and we&apos;ll get back to you
                within 24 hours.
              </p>
              <ul className="contact-info-list">
                {contactInfo.map((c) => (
                  <li key={c.label} className="contact-info-item">
                    <span className="contact-info-icon" aria-hidden="true">{c.icon}</span>
                    <div>
                      <span className="contact-info-label">{c.label}</span>
                      <span className="contact-info-value">{c.value}</span>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="contact-socials">
                {socials.map((s) => (
                  <a key={s.label} href={s.href} className="contact-social">{s.label}</a>
                ))}
              </div>
            </div>

            <form className="contact-form glass" onSubmit={handleSubmit} noValidate>
              <div className="field">
                <label htmlFor="name">Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  className="input"
                  value={form.name}
                  onChange={handleChange}
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                />
                {errors.name && <p id="name-error" className="field-error">{errors.name}</p>}
              </div>

              <div className="field">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  className="input"
                  value={form.email}
                  onChange={handleChange}
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                />
                {errors.email && <p id="email-error" className="field-error">{errors.email}</p>}
              </div>

              <div className="field">
                <label htmlFor="subject">Subject</label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  className="input"
                  value={form.subject}
                  onChange={handleChange}
                  aria-invalid={!!errors.subject}
                  aria-describedby={errors.subject ? 'subject-error' : undefined}
                />
                {errors.subject && <p id="subject-error" className="field-error">{errors.subject}</p>}
              </div>

              <div className="field">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  className="textarea"
                  value={form.message}
                  onChange={handleChange}
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                />
                {errors.message && <p id="message-error" className="field-error">{errors.message}</p>}
              </div>

              <button
                type="submit"
                className="btn btn-primary btn-block btn-lg"
                disabled={status === 'sending'}
              >
                {status === 'sending' ? 'Sending...' : 'Send Message'}
              </button>

              {status === 'success' && (
                <p className="contact-success" role="status">
                  Thanks! Your message has been sent &mdash; we&apos;ll reply within 24 hours.
                </p>
              )}
          </form>
        </div>
      </div>
    </section>

    <ContactFAQ faqs={faqs} />
  </div>
);
}

function ContactFAQ({ faqs }) {
  const { ref, visible } = useScrollReveal();
  return (
    <section className="section">
      <div className="container">
        <SectionTitle
          eyebrow="Quick Support"
          title="Frequently Asked Questions"
          subtitle="Fast answers to the most common questions about orders, builds and warranties."
        />
        <div
          ref={ref}
          className={`faq-grid reveal ${visible ? 'is-visible' : ''}`}
        >
          {faqs.map((f, i) => (
            <div
              key={f.q}
              className="faq-item"
              style={{ transitionDelay: `${(i % 4) * 70}ms` }}
            >
              <h3 className="faq-question">{f.q}</h3>
              <p className="faq-answer">{f.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

ContactFAQ.propTypes = {
  faqs: PropTypes.arrayOf(PropTypes.shape({
    q: PropTypes.string.isRequired,
    a: PropTypes.string.isRequired,
  })).isRequired,
};
