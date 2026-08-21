import { Link } from 'react-router-dom';
import './Footer.css';

const footerLinks = [
  { heading: 'Shop', links: [
    { label: 'All Products', to: '/shop' },
    { label: 'Controllers', to: '/shop?category=Controllers' },
    { label: 'Headsets', to: '/shop?category=Headsets' },
    { label: 'Consoles', to: '/shop?category=Consoles' },
  ]},
  { heading: 'Company', links: [
    { label: 'About Us', to: '/about' },
    { label: 'Services', to: '/services' },
    { label: 'Contact', to: '/contact' },
    { label: 'Careers', to: '/about' },
  ]},
  { heading: 'Support', links: [
    { label: 'Help Center', to: '/contact' },
    { label: 'Warranty', to: '/services' },
    { label: 'Shipping', to: '/services' },
    { label: 'Returns', to: '/services' },
  ]},
];

const socials = [
  { label: 'Twitter', href: '#', icon: 'M22 5.8a8 8 0 0 1-2.4.7 4 4 0 0 0 1.8-2.2 8 8 0 0 1-2.6 1 4 4 0 0 0-6.8 3.6A11 11 0 0 1 3 4.8a4 4 0 0 0 1.2 5.3 4 4 0 0 1-1.8-.5 4 4 0 0 0 3.2 4 4 4 0 0 1-1.8.1 4 4 0 0 0 3.7 2.8A8 8 0 0 1 2 18a11 11 0 0 0 6 1.8c7.2 0 11.2-6 11.2-11.2v-.5A8 8 0 0 0 22 5.8z' },
  { label: 'Discord', href: '#', icon: 'M19 5a17 17 0 0 0-4-1l-.3.6a13 13 0 0 1 3.5 1.2A14 14 0 0 0 5 5.8 13 13 0 0 1 8.5 4.6L8.2 4a17 17 0 0 0-4 1A18 18 0 0 0 1 17a17 17 0 0 0 5 2.5l.8-1.4a11 11 0 0 1-1.8-.9l.4-.3a12 12 0 0 0 10.4 0l.4.3a11 11 0 0 1-1.8.9l.8 1.4A17 17 0 0 0 23 17a18 18 0 0 0-4-12zM8.5 14.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm7 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z' },
  { label: 'YouTube', href: '#', icon: 'M23 8a3 3 0 0 0-2-2c-1.8-.5-9-.5-9-.5s-7.2 0-9 .5a3 3 0 0 0-2 2c-.5 1.8-.5 4-.5 4s0 2.2.5 4a3 3 0 0 0 2 2c1.8.5 9 .5 9 .5s7.2 0 9-.5a3 3 0 0 0 2-2c.5-1.8.5-4 .5-4s0-2.2-.5-4zM10 15V9l5 3-5 3z' },
  { label: 'Twitch', href: '#', icon: 'M4 2L3 6v14h5v3h3l3-3h4l5-5V2H4zm17 11l-3 3h-5l-3 3v-3H6V4h15v9zM16 7h-2v5h2V7zm-5 0H9v5h2V7z' },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <span className="footer-logo-mark" aria-hidden="true">
                <svg viewBox="0 0 32 32" width="26" height="26">
                  <path d="M16 2l3.5 7.5L27 11l-5.5 5.5L23 25l-7-4-7 4 1.5-8.5L5 11l7.5-1.5L16 2z" fill="url(#fLogo)" />
                  <defs><linearGradient id="fLogo" x1="0" y1="0" x2="32" y2="32"><stop offset="0" stopColor="var(--primary)" /><stop offset="1" stopColor="var(--secondary)" /></linearGradient></defs>
                </svg>
              </span>
              <span className="footer-logo-text">NEXUS<span className="nav-logo-accent">PLAY</span></span>
            </Link>
            <p className="footer-tagline">
              Your premium destination for gaming gear, digital products and pro-grade setups. Level up your play.
            </p>
            <div className="footer-socials">
              {socials.map((s) => (
                <a key={s.label} href={s.href} className="footer-social" aria-label={s.label}>
                  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                    <path fill="currentColor" d={s.icon} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          <div className="footer-links-grid">
            {footerLinks.map((col) => (
              <div key={col.heading} className="footer-col">
                <h4 className="footer-col-heading">{col.heading}</h4>
                <ul>
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <Link to={l.to} className="footer-link">{l.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} NexusPlay. All rights reserved.</p>
          <div className="footer-legal">
            <Link to="/about" className="footer-link">Privacy</Link>
            <Link to="/about" className="footer-link">Terms</Link>
            <Link to="/services" className="footer-link">Warranty</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
