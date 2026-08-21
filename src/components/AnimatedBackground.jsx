import './AnimatedBackground.css';

export default function AnimatedBackground() {
  return (
    <div className="animated-bg" aria-hidden="true">
      <div className="bg-gradient-layer" />
      <div className="bg-orb bg-orb-1" />
      <div className="bg-orb bg-orb-2" />
      <div className="bg-orb bg-orb-3" />
      <div className="bg-grid" />
      <div className="bg-streak bg-streak-1" />
      <div className="bg-streak bg-streak-2" />
      <div className="bg-particles">
        {Array.from({ length: 18 }).map((_, i) => (
          <span key={i} className="bg-particle" style={{ '--i': i }} />
        ))}
      </div>
    </div>
  );
}
