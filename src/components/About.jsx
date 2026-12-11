import { useState } from 'react';
import { aboutTabs, contactInfo, skills } from '../data/portfolioData';

export default function About() {
  const [activeTab, setActiveTab] = useState(aboutTabs[0].id);
  const currentTab = aboutTabs.find((tab) => tab.id === activeTab) || aboutTabs[0];

  return (
    <section className="section" id="about">
      <div className="container">
        <div className="section-heading reveal">
          <p className="eyebrow">About Me</p>
          <h2>Designing digital experiences people remember.</h2>
        </div>

        <div className="about-bento">
          {/* Left Main Interactive Bio Card */}
          <div className="about-card about-story-card reveal">
            <div className="about-tabs" role="tablist" aria-label="About details">
              {aboutTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  className={`about-tab-btn${activeTab === tab.id ? ' active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="about-tab-panel" role="tabpanel" key={currentTab.id}>
              <h3>{currentTab.title}</h3>
              <p>{currentTab.body}</p>

              <div className="about-highlights">
                {currentTab.highlights.map((item) => (
                  <span key={item} className="about-highlight-pill">
                    <span className="pill-dot" aria-hidden="true"></span>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column Bento Stack */}
          <div className="about-right-stack">
            {/* Tech Stack Card */}
            <div className="about-card about-skills-card reveal">
              <div className="about-card-head">
                <span className="about-card-label">Tech Stack</span>
                <span className="about-card-count">{skills.length} Core Tools</span>
              </div>

              <div className="about-skills-list">
                {skills.map((skill) => (
                  <div key={skill.name} className="about-skill-item">
                    <div className="about-skill-meta">
                      <span>{skill.name}</span>
                      <span className="about-skill-pct">{skill.level}%</span>
                    </div>
                    <div className="about-skill-bar" aria-hidden="true">
                      <div
                        className="about-skill-fill"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom 2 Mini Cards */}
            <div className="about-mini-row">
              <div className="about-card about-mini-card reveal">
                <span className="about-card-label">Availability</span>
                <div className="about-status-row">
                  <span className="pulse-dot" aria-hidden="true"></span>
                  <strong>Open for Projects</strong>
                </div>
                <p className="about-mini-sub">{contactInfo.location}</p>
              </div>

              <div className="about-card about-mini-card about-cta-card reveal">
                <span className="about-card-label">Focus</span>
                <strong>UI/UX &amp; React Apps</strong>
                <a href="#contact" className="about-inline-link">
                  Let&apos;s Collaborate <span>&rarr;</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
