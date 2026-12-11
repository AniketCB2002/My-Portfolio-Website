import { useEffect, useRef, useState } from 'react';
import { contactInfo, heroStats } from '../data/portfolioData';

function StatCounter({ target, suffix }) {
  const [displayValue, setDisplayValue] = useState(`${target}${suffix}`);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return;

    let animationFrameId;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const duration = 1800;
            const startTimestamp = performance.now();

            const updateCounter = (now) => {
              const elapsed = now - startTimestamp;
              const progress = Math.min(elapsed / duration, 1);
              const ease = 1 - Math.pow(1 - progress, 3);
              const currentVal = Math.floor(ease * target);
              setDisplayValue(`${currentVal}${suffix}`);

              if (progress < 1) {
                animationFrameId = requestAnimationFrame(updateCounter);
              } else {
                setDisplayValue(`${target}${suffix}`);
              }
            };

            animationFrameId = requestAnimationFrame(updateCounter);
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [target, suffix]);

  return (
    <strong ref={ref} className="counter">
      {displayValue}
    </strong>
  );
}

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container hero-grid">
        <div className="hero-content reveal">
          <p className="eyebrow">Web Developer</p>
          <h1>
            I build <span className="gradient-text">fast, modern websites</span> that grow businesses.
          </h1>
          <p className="hero-text">
            I’m Aniket, a frontend developer focused on creating clean, responsive experiences that feel
            premium and perform beautifully on every device.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              View Projects
            </a>
            <a href="#about" className="btn btn-secondary">
              About Me
            </a>
          </div>

          <ul className="hero-stats" aria-label="Key statistics">
            {heroStats.map((stat) => (
              <li key={stat.label}>
                <StatCounter target={stat.target} suffix={stat.suffix} />
                <span>{stat.label}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="profile-card reveal" aria-label="Profile summary">
          <div className="profile-badge">
            <span className="pulse-dot"></span>Available for work
          </div>
          <div className="avatar-wrap">
            <div className="avatar">
              <img
                src="/profile.jpg"
                alt="Aniket D."
                width="112"
                height="112"
                decoding="async"
                fetchPriority="high"
              />
            </div>
          </div>
          <h2>Aniket D.</h2>
          <p>Frontend Developer • UI/UX Enthusiast</p>

          <div className="mini-grid">
            <div>
              <span>Location</span>
              <strong>{contactInfo.location}</strong>
            </div>
            <div>
              <span>Email</span>
              <strong>{contactInfo.email}</strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
