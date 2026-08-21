import { Link } from 'react-router-dom';
import './HeroSection.css';

export default function HeroSection() {
  return (
    <section className="hero">
      <div className="container hero-inner">
        <div className="hero-content fade-up">
          <span className="chip hero-chip">
            <span className="hero-chip-dot" /> Next-Gen Gaming Gear
          </span>
          <h1 className="hero-title">
            Level Up Your <span className="text-gradient">Game</span>
          </h1>
          <p className="hero-subtitle">
            Premium controllers, headsets, PCs and digital products curated for
            players who refuse to compromise. Free shipping over $50.
          </p>
          <div className="hero-actions">
            <Link to="/shop" className="btn btn-primary btn-lg">
              Shop Now
            </Link>
            <Link to="/services" className="btn btn-secondary btn-lg">
              Explore Games
            </Link>
          </div>
          <div className="hero-stats">
            <div className="hero-stat">
              <span className="hero-stat-value">12K+</span>
              <span className="hero-stat-label">Gamers</span>
            </div>
            <div className="hero-stat-divider" />
            <div className="hero-stat">
              <span className="hero-stat-value">65+</span>
              <span className="hero-stat-label">Brands</span>
            </div>
            <div className="hero-stat-divider" />
            <div className="hero-stat">
              <span className="hero-stat-value">4.8&#9733;</span>
              <span className="hero-stat-label">Rating</span>
            </div>
          </div>
        </div>

        <div className="hero-visual fade-in">
          <div className="hero-orb hero-orb-1" />
          <div className="hero-orb hero-orb-2" />
          <div className="hero-card-stack">
            <div className="hero-card hero-card-1">
              <img
                src="https://images.pexels.com/photos/16070479/pexels-photo-16070479.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
                alt="Neon gaming controller"
                loading="eager"
              />
            </div>
            <div className="hero-card hero-card-2">
              <img
                src="https://images.pexels.com/photos/7862496/pexels-photo-7862496.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
                alt="RGB gaming keyboard"
                loading="eager"
              />
            </div>
            <div className="hero-card hero-card-3">
              <img
                src="https://images.pexels.com/photos/15840650/pexels-photo-15840650.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
                alt="Gaming headset"
                loading="eager"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
