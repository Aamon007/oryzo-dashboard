import { useScrollReveal } from '../hooks/useScrollReveal';
import { Link } from 'react-router-dom';
import SectionTitle from '../components/SectionTitle';
import './GamingShowcase.css';

export default function GamingShowcase() {
  const { ref, visible } = useScrollReveal();
  return (
    <section className="section">
      <div className="container">
        <SectionTitle
          eyebrow="Experience"
          title="Step Into The Arena"
          subtitle="Premium gear designed for players who live for the next rank, the next clutch, the next victory."
          align="center"
        />
        <div
          ref={ref}
          className={`showcase reveal ${visible ? 'is-visible' : ''}`}
        >
          <div className="showcase-media">
            <img
              src="https://images.pexels.com/photos/7915289/pexels-photo-7915289.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
              alt="Gaming setup"
              loading="lazy"
            />
            <div className="showcase-media-overlay" />
            <div className="showcase-badge glass">
              <span className="showcase-badge-label">New Arrival</span>
              <span className="showcase-badge-title">Titan Gaming Chair</span>
            </div>
          </div>
          <div className="showcase-body">
            <span className="chip">Featured Setup</span>
            <h2 className="showcase-title">
              Built for <span className="text-gradient">Marathon Sessions</span>
            </h2>
            <p className="showcase-text">
              The Titan Gaming Chair combines racing-inspired ergonomics with premium cold-cure foam,
              4D armrests and a 165° recline. Engineered for players who spend hours in the zone.
            </p>
            <div className="showcase-stats">
              <div className="showcase-stat">
                <span className="showcase-stat-value">4.9</span>
                <span className="showcase-stat-label">Rating</span>
              </div>
              <div className="showcase-stat-divider" />
              <div className="showcase-stat">
                <span className="showcase-stat-value">165°</span>
                <span className="showcase-stat-label">Recline</span>
              </div>
              <div className="showcase-stat-divider" />
              <div className="showcase-stat">
                <span className="showcase-stat-value">4D</span>
                <span className="showcase-stat-label">Armrests</span>
              </div>
            </div>
            <div className="showcase-actions">
              <Link to="/product/p5" className="btn btn-primary btn-lg">View Product</Link>
              <Link to="/shop" className="btn btn-secondary btn-lg">Shop All Chairs</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
