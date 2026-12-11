import { services } from '../data/portfolioData';

export default function Services() {
  return (
    <section className="section" id="services">
      <div className="container">
        <div className="section-heading reveal">
          <p className="eyebrow">Services</p>
          <h2>What I can do for you</h2>
        </div>

        <div className="services-grid reveal-stagger">
          {services.map((service) => (
            <div key={service.number} className="service-card reveal">
              <div className="icon">{service.number}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="container footer-cta reveal">
        <div>
          <p className="eyebrow">Let’s work together</p>
          <h2>Need a modern website for your business?</h2>
        </div>
        <a href="#contact-form" className="btn btn-primary">
          Get In Touch
        </a>
      </div>
    </section>
  );
}
