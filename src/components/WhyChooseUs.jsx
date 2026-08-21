import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionTitle from '../components/SectionTitle';
import './WhyChooseUs.css';

const benefits = [
  {
    icon: '🚚',
    title: 'Free Shipping',
    text: 'Free delivery on all orders over $50. Fast dispatch within 24 hours.',
  },
  {
    icon: '🛡️',
    title: 'Secure Checkout',
    text: '256-bit SSL encryption keeps your payment data safe and secure.',
  },
  {
    icon: '🎧',
    title: '24/7 Support',
    text: 'Expert help whenever you need it via chat, email or phone.',
  },
  {
    icon: '⚡',
    title: 'Fast Dispatch',
    text: 'Same-day dispatch on most in-stock items with tracked delivery.',
  },
  {
    icon: '🔄',
    title: 'Easy Returns',
    text: '30-day no-questions return policy on all hardware products.',
  },
  {
    icon: '🏆',
    title: 'Warranty Protected',
    text: 'Full manufacturer warranty and extended coverage options available.',
  },
];

export default function WhyChooseUs() {
  const { ref, visible } = useScrollReveal();
  return (
    <section className="section">
      <div className="container">
        <SectionTitle
          eyebrow="Trusted By Gamers"
          title="Why Choose NexusPlay"
          subtitle="We don&apos;t just sell gear. We build experiences that keep you in the game."
          align="center"
        />
        <div
          ref={ref}
          className={`why-grid reveal ${visible ? 'is-visible' : ''}`}
        >
          {benefits.map((b, i) => (
            <div
              key={b.title}
              className="why-card"
              style={{ transitionDelay: `${(i % 6) * 80}ms` }}
            >
              <span className="why-card-icon" aria-hidden="true">{b.icon}</span>
              <h3 className="why-card-title">{b.title}</h3>
              <p className="why-card-text">{b.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
