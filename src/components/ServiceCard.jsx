import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './ServiceCard.css';

export default function ServiceCard({ service, index = 0 }) {
  const { ref, visible } = useScrollReveal();
  return (
    <article
      ref={ref}
      className={`service-card reveal ${visible ? 'is-visible' : ''}`}
      style={{ transitionDelay: `${(index % 3) * 90}ms` }}
    >
      <div className="service-card-icon" aria-hidden="true">{service.icon}</div>
      <h3 className="service-card-title">{service.title}</h3>
      <p className="service-card-desc">{service.description}</p>
      <Link to="/contact" className="service-card-cta">Learn more</Link>
    </article>
  );
}

ServiceCard.propTypes = {
  service: PropTypes.shape({
    id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    icon: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
  }).isRequired,
  index: PropTypes.number,
};
