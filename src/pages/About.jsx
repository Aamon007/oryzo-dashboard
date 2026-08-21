import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import SectionTitle from '../components/SectionTitle';
import ServiceCard from '../components/ServiceCard';
import { stats, team, services } from '../data/products';
import { useScrollReveal, useCountUp } from '../hooks/useScrollReveal';
import './About.css';

export default function About() {
  return (
    <div className="about">
      <section className="page-header about-hero">
        <div className="container">
          <span className="chip">Our Story</span>
          <h1 className="page-header-title">Built by Gamers, for Gamers</h1>
          <p className="page-header-subtitle">
            Since 2018, NexusPlay has been on a mission to make pro-grade gaming
            gear accessible to everyone who loves the game.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="about-intro">
            <div className="about-intro-text">
              <SectionTitle align="left" eyebrow="Who we are" title="A community obsessed with performance" />
              <p>
                We started in a small garage with a single 3D printer and a big
                idea: gaming gear should feel as good as it looks. Today we
                partner with 65+ leading brands to bring you handpicked
                controllers, headsets, PCs and accessories &mdash; all backed by
                real human support.
              </p>
              <p>
                Every product on our shelves is tested by our in-house team of
                competitive players. If it doesn&apos;t pass, it doesn&apos;t ship.
              </p>
            </div>
            <div className="about-intro-visual">
              <img
                src="https://images.pexels.com/photos/9072216/pexels-photo-9072216.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
                alt="NexusPlay gaming arena"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <MissionVision />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <WhyChooseUs />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <StatsBand />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionTitle
            eyebrow="The Crew"
            title="Meet the Team"
            subtitle="The people behind the gear."
          />
          <div className="about-team">
            {team.map((m, i) => (
              <TeamMember key={m.id} member={m} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionTitle
            eyebrow="What we offer"
            title="Our Services"
            subtitle="Everything you need to build, upgrade and maintain your setup."
          />
          <div className="about-services-grid">
            {services.map((s, i) => (
              <ServiceCard key={s.id} service={s} index={i} />
            ))}
          </div>
          <div className="about-cta">
            <Link to="/contact" className="btn btn-primary btn-lg">Work With Us</Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function MissionVision() {
  const { ref, visible } = useScrollReveal();
  return (
    <div ref={ref} className={`about-mv reveal ${visible ? 'is-visible' : ''}`}>
      <div className="about-mv-card glass">
        <span className="about-mv-icon" aria-hidden="true">&#127919;</span>
        <h3>Our Mission</h3>
        <p>
          To empower every gamer with reliable, high-performance gear and
          honest advice &mdash; so nothing stands between you and your best game.
        </p>
      </div>
      <div className="about-mv-card glass">
        <span className="about-mv-icon" aria-hidden="true">&#128302;</span>
        <h3>Our Vision</h3>
        <p>
          A world where premium gaming experiences aren&apos;t locked behind
          confusing specs or inflated prices &mdash; just great play, for everyone.
        </p>
      </div>
    </div>
  );
}

function WhyChooseUs() {
  const { ref, visible } = useScrollReveal();
  const reasons = [
    { icon: '✅', title: 'Curated Quality', text: 'Every product is tested by pros before it reaches you.' },
    { icon: '🚚', title: 'Fast Free Shipping', text: 'Free delivery on orders over $50, dispatched same day.' },
    { icon: '🛡️', title: '2-Year Warranty', text: 'Extended warranty and easy claims on all hardware.' },
    { icon: '💬', title: '24/7 Support', text: 'Real gamers on chat, email and phone whenever you need.' },
  ];
  return (
    <div ref={ref} className={`about-why reveal ${visible ? 'is-visible' : ''}`}>
      <SectionTitle align="left" eyebrow="Why NexusPlay" title="Why gamers choose us" />
      <div className="about-why-grid">
        {reasons.map((r, i) => (
          <div key={i} className="about-why-card glass" style={{ transitionDelay: `${i * 70}ms` }}>
            <span className="about-why-icon" aria-hidden="true">{r.icon}</span>
            <h4>{r.title}</h4>
            <p>{r.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function StatsBand() {
  const { ref, visible } = useScrollReveal();
  return (
    <div ref={ref} className={`about-stats reveal ${visible ? 'is-visible' : ''}`}>
      {stats.map((s) => (
        <StatItem key={s.id} stat={s} start={visible} />
      ))}
    </div>
  );
}

function StatItem({ stat, start }) {
  const value = useCountUp(stat.value, 1800, start);
  return (
    <div className="about-stat">
      <span className="about-stat-value">
        {value.toLocaleString()}{stat.suffix}
      </span>
      <span className="about-stat-label">{stat.label}</span>
    </div>
  );
}

StatItem.propTypes = {
  stat: PropTypes.shape({
    id: PropTypes.string.isRequired,
    label: PropTypes.string.isRequired,
    value: PropTypes.number.isRequired,
    suffix: PropTypes.string,
  }).isRequired,
  start: PropTypes.bool,
};

function TeamMember({ member, index }) {
  const { ref, visible } = useScrollReveal();
  return (
    <article
      ref={ref}
      className={`about-team-card reveal ${visible ? 'is-visible' : ''}`}
      style={{ transitionDelay: `${(index % 4) * 80}ms` }}
    >
      <div className="about-team-media">
        <img src={member.image} alt={member.name} loading="lazy" />
      </div>
      <div className="about-team-body">
        <h4>{member.name}</h4>
        <span>{member.role}</span>
      </div>
    </article>
  );
}

TeamMember.propTypes = {
  member: PropTypes.shape({
    id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    role: PropTypes.string.isRequired,
    image: PropTypes.string.isRequired,
  }).isRequired,
  index: PropTypes.number,
};
