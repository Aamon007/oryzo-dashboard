import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import HeroSection from '../components/HeroSection';
import SectionTitle from '../components/SectionTitle';
import ProductGrid from '../components/ProductGrid';
import CategoryCard from '../components/CategoryCard';
import WhyChooseUs from '../components/WhyChooseUs';
import GamingShowcase from '../components/GamingShowcase';
import { products, categories, stats } from '../data/products';
import { useScrollReveal, useCountUp } from '../hooks/useScrollReveal';
import './Home.css';

export default function Home() {
  const featured = products.filter((p) => p.featured).slice(0, 8);
  const bestSellers = products.filter((p) => p.bestSeller).slice(0, 4);
  const deals = products.filter((p) => p.discount >= 25).slice(0, 4);

  return (
    <div className="home">
      <HeroSection />

      {/* Categories */}
      <section className="section">
        <div className="container">
          <SectionTitle
            eyebrow="Browse"
            title="Shop by Category"
            subtitle="From controllers to full battlestations, find exactly what your setup needs."
          />
          <div className="category-grid">
            {categories.map((c, i) => (
              <CategoryCard key={c.id} category={c} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Build Your Ultimate Setup */}
      <section className="section">
        <div className="container">
          <SetupBuilder picks={bestSellers} />
        </div>
      </section>

      {/* Featured */}
      <section className="section">
        <div className="container">
          <SectionTitle
            eyebrow="Handpicked"
            title="Featured Gear"
            subtitle="The latest and greatest, tested by our team of pro gamers."
          />
          <ProductGrid products={featured} />
          <div className="home-see-all">
            <Link to="/shop" className="btn btn-secondary">View All Products</Link>
          </div>
        </div>
      </section>

      {/* Best sellers */}
      <section className="section">
        <div className="container">
          <SectionTitle
            eyebrow="Top Rated"
            title="Best Sellers"
            subtitle="What thousands of gamers are playing with right now."
          />
          <ProductGrid products={bestSellers} />
        </div>
      </section>

      {/* Why Choose Us */}
      <WhyChooseUs />

      {/* Deals banner */}
      <section className="section">
        <div className="container">
          <DealsBanner deals={deals} />
        </div>
      </section>

      {/* Gaming Experience */}
      <GamingShowcase />

      {/* Stats */}
      <section className="section">
        <div className="container">
          <StatsBand />
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container">
          <CTABand />
        </div>
      </section>
    </div>
  );
}

function DealsBanner({ deals }) {
  const { ref, visible } = useScrollReveal();

  const handleImageError = (e) => {
    e.target.onerror = null;
    e.target.src = '/images/products/gaming-accessory-01.jpg';
  };

  return (
    <div ref={ref} className={`deals-banner reveal ${visible ? 'is-visible' : ''}`}>
      <div className="deals-banner-content">
        <span className="chip">Limited Time</span>
        <h2>Hot Deals Up to 33% Off</h2>
        <p>
          Save big on top-tier gaming gear. These prices won&apos;t last &mdash;
          grab them before the timer runs out.
        </p>
        <Link to="/shop" className="btn btn-primary btn-lg">Shop the Deals</Link>
      </div>
      <div className="deals-banner-grid">
        {deals.map((p) => (
          <Link key={p.id} to={`/product/${p.id}`} className="deals-mini">
            <img src={p.image} alt={p.name} loading="lazy" onError={handleImageError} />
            <div className="deals-mini-info">
              <span className="deals-mini-name">{p.name}</span>
              <span className="deals-mini-price">${p.price.toFixed(2)}</span>
            </div>
            <span className="badge-discount">-{p.discount}%</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

DealsBanner.propTypes = {
  deals: PropTypes.arrayOf(PropTypes.shape({
    id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    image: PropTypes.string.isRequired,
    discount: PropTypes.number,
  })).isRequired,
};

function StatsBand() {
  const { ref, visible } = useScrollReveal();
  return (
    <div ref={ref} className={`stats-band reveal ${visible ? 'is-visible' : ''}`}>
      {stats.map((s) => (
        <StatItem key={s.id} stat={s} start={visible} />
      ))}
    </div>
  );
}

function StatItem({ stat, start }) {
  const value = useCountUp(stat.value, 1800, start);
  return (
    <div className="stat-item">
      <span className="stat-value">
        {value.toLocaleString()}{stat.suffix}
      </span>
      <span className="stat-label">{stat.label}</span>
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

function CTABand() {
  const { ref, visible } = useScrollReveal();
  return (
    <div ref={ref} className={`cta-band glass reveal ${visible ? 'is-visible' : ''}`}>
      <div className="cta-band-text">
        <h2>Ready to Upgrade Your Setup?</h2>
        <p>Join thousands of gamers who trust NexusPlay for their gear.</p>
      </div>
      <div className="cta-band-actions">
        <Link to="/shop" className="btn btn-primary btn-lg">Shop Now</Link>
        <Link to="/contact" className="btn btn-secondary btn-lg">Contact Us</Link>
      </div>
    </div>
  );
}

function SetupBuilder({ picks }) {
  const { ref, visible } = useScrollReveal();

  const handleImageError = (e) => {
    e.target.onerror = null;
    e.target.src = '/images/products/gaming-accessory-01.jpg';
  };

  return (
    <div ref={ref} className={`setup-builder reveal ${visible ? 'is-visible' : ''}`}>
      <div className="setup-builder-body">
        <span className="chip">Bundles &amp; Builds</span>
        <h2 className="setup-builder-title">
          Build Your <span className="text-gradient">Ultimate Setup</span>
        </h2>
        <p className="setup-builder-text">
          Curated bundles that play together, pro-built PCs and expert advice. Get the gear
          that works as one &mdash; no compatibility headaches, no guesswork.
        </p>
        <div className="setup-builder-actions">
          <Link to="/services" className="btn btn-primary btn-lg">Configure Your Build</Link>
          <Link to="/shop" className="btn btn-secondary btn-lg">Shop the Bundle</Link>
        </div>
      </div>
        <div className="setup-builder-media">
          <div className="setup-builder-grid">
            {picks.map((p, i) => (
              <div
                key={p.id}
                className="setup-builder-item"
                style={{ transitionDelay: `${i * 70}ms` }}
              >
                <img src={p.image} alt={p.name} loading="lazy" onError={handleImageError} />
                <span className="setup-builder-tag glass">{p.category}</span>
              </div>
            ))}
          </div>
        </div>
    </div>
  );
}

SetupBuilder.propTypes = {
  picks: PropTypes.arrayOf(PropTypes.shape({
    id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    image: PropTypes.string.isRequired,
    category: PropTypes.string.isRequired,
  })).isRequired,
};
