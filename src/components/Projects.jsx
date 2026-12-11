import { useCallback, useEffect, useState } from 'react';
import { projects } from '../data/portfolioData';

function ProjectVisual({ project }) {
  const imageList = project.images?.length ? project.images : [project.image];
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (
      imageList.length <= 1 ||
      isHovered ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const timer = setInterval(() => {
      if (!document.hidden) {
        setActiveIndex((prev) => (prev + 1) % imageList.length);
      }
    }, 3000);

    return () => clearInterval(timer);
  }, [imageList.length, isHovered]);

  return (
    <div
      className={`project-visual ${project.visualClass}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {imageList.map((src, idx) => (
        <img
          key={src}
          src={src}
          alt={`${project.title} preview ${idx + 1}`}
          className={`project-img${imageList.length > 1 ? ' is-slide' : ''}${
            idx === activeIndex ? ' is-active' : ''
          }`}
          loading="lazy"
          decoding="async"
        />
      ))}

      {imageList.length > 1 && (
        <div className="project-img-dots" role="tablist" aria-label={`${project.title} screenshots`}>
          {imageList.map((_, idx) => (
            <button
              key={idx}
              type="button"
              className={`project-img-dot${idx === activeIndex ? ' active' : ''}`}
              aria-label={`Show image ${idx + 1}`}
              aria-selected={idx === activeIndex}
              onClick={(e) => {
                e.preventDefault();
                setActiveIndex(idx);
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function Projects() {
  const handleMouseMove = useCallback((e) => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--card-mouse-x', `${e.clientX - rect.left}px`);
    card.style.setProperty('--card-mouse-y', `${e.clientY - rect.top}px`);
  }, []);

  const handleMouseLeave = useCallback((e) => {
    const card = e.currentTarget;
    card.style.setProperty('--card-mouse-x', '-500px');
    card.style.setProperty('--card-mouse-y', '-500px');
  }, []);

  return (
    <section className="section alt" id="projects">
      <div className="container">
        <div className="section-heading reveal">
          <p className="eyebrow">Portfolio</p>
          <h2>Selected work</h2>
        </div>

        <div className="project-grid reveal-stagger">
          {projects.map((project) => {
            const isExternal = project.link?.startsWith('http');
            return (
              <article
                key={project.id}
                className="project-card reveal"
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
              >
                <ProjectVisual project={project} />
                <div className="project-info">
                  <div className="project-tags">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <a
                    href={project.link}
                    {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
                    View Case Study <span>&rarr;</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
