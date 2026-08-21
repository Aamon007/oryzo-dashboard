import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import SectionTitle from '../components/SectionTitle';
import ServiceCard from '../components/ServiceCard';
import { services } from '../data/products';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Services.css';

const processSteps = [
  { num: '01', title: 'Tell us your setup', text: 'Share your games, budget and goals via our quick form or live chat.' },
  { num: '02', title: 'Get a tailored plan', text: 'Our experts recommend the perfect gear or build for your needs.' },
  { num: '03', title: 'We build & ship', text: 'We assemble, test and dispatch your setup with tracking.' },
  { num: '04', title: 'Play & get support', text: 'Enjoy your gear with 24/7 support and a 2-year warranty.' },
];

export default function Services() {
  return (
    <div className="services">
      <section className="page-header">
        <div className="container">
          <span className="chip">What We Do</span>
          <h1 className="page-header-title">Gaming Services</h1>
          <p className="page-header-subtitle">
            From gear sales to custom PC builds, we cover every step of your gaming journey.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionTitle
            eyebrow="Services"
            title="Everything we offer"
            subtitle="Eight core services designed to keep you in the game."
          />
          <ServiceHighlights />
          <div className="services-grid">
            {services.map((s, i) => (
              <ServiceCard key={s.id} service={s} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionTitle
            eyebrow="How it works"
            title="Our Process"
            subtitle="Four simple steps from idea to playing."
          />
          <div className="services-process">
            {processSteps.map((step, i) => (
              <ProcessStep key={step.num} step={step} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionTitle
            eyebrow="Guarantees"
            title="Our Promise to You"
            subtitle="Every service comes with commitments we actually keep."
          />
          <div className="services-guarantees">
            {guarantees.map((g, i) => (
              <div key={g.title} className="guarantee-card" style={{ transitionDelay: `${(i % 4) * 80}ms` }}>
                <span className="guarantee-icon" aria-hidden="true">{g.icon}</span>
                <h3 className="guarantee-title">{g.title}</h3>
                <p className="guarantee-text">{g.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <ServicesCTA />
        </div>
      </section>
    </div>
  );
}

const guarantees = [
  {
    icon: '✅',
    title: 'Certified Technicians',
    text: 'Every build and setup is handled by verified gaming hardware specialists.',
  },
  {
    icon: '📦',
    title: 'Same-Day Dispatch',
    text: 'In-stock service kits and parts ship within 24 hours with tracked delivery.',
  },
  {
    icon: '💰',
    title: 'Price Match',
    text: 'Found a lower price? We will match it and beat it by 5% on identical services.',
  },
  {
    icon: '💯',
    title: 'Satisfaction Guarantee',
    text: 'Not happy with the result? We will refine or refund within 30 days, no hassle.',
  },
];

function ProcessStep({ step, index }) {
  const { ref, visible } = useScrollReveal();
  return (
    <div
      ref={ref}
      className={`services-step reveal ${visible ? 'is-visible' : ''}`}
      style={{ transitionDelay: `${(index % 4) * 90}ms` }}
    >
      <span className="services-step-num">{step.num}</span>
      <h3 className="services-step-title">{step.title}</h3>
      <p className="services-step-text">{step.text}</p>
    </div>
  );
}

ProcessStep.propTypes = {
  step: PropTypes.shape({
    num: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    text: PropTypes.string.isRequired,
  }).isRequired,
  index: PropTypes.number,
};

function ServicesCTA() {
  const { ref, visible } = useScrollReveal();
  return (
    <div ref={ref} className={`services-cta glass reveal ${visible ? 'is-visible' : ''}`}>
      <div className="services-cta-text">
        <h2>Need a custom build or setup?</h2>
        <p>Talk to our team and get a free recommendation in under 24 hours.</p>
      </div>
      <div className="services-cta-actions">
        <Link to="/contact" className="btn btn-primary btn-lg">Contact Us</Link>
        <Link to="/shop" className="btn btn-secondary btn-lg">Browse Gear</Link>
      </div>
    </div>
  );
}

const serviceHighlights = [
  { icon: '🛠️', value: '1,200+', label: 'Builds Completed' },
  { icon: '💬', value: '24/7', label: 'Live Support' },
  { icon: '🛡️', value: '2 Years', label: 'Warranty' },
  { icon: '🚚', value: '24h', label: 'Dispatch' },
  { icon: '🏆', value: '4.8', label: 'Avg. Rating' },
];

function ServiceHighlights() {
  const { ref, visible } = useScrollReveal();
  return (
    <div
      ref={ref}
      className={`services-highlights reveal ${visible ? 'is-visible' : ''}`}
    >
      {serviceHighlights.map((h, i) => (
        <div
          key={h.label}
          className="services-highlight"
          style={{ transitionDelay: `${i * 70}ms` }}
        >
          <span className="services-highlight-icon" aria-hidden="true">{h.icon}</span>
          <span className="services-highlight-value">{h.value}</span>
          <span className="services-highlight-label">{h.label}</span>
        </div>
      ))}
    </div>
  );
}
