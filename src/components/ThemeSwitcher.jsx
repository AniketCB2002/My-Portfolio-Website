import { useEffect, useState } from 'react';
import { colorThemes } from '../data/portfolioData';

const STORAGE_KEY = 'aniket-portfolio-theme';

function hexToRgb(hex) {
  const clean = hex.replace('#', '');
  const num = parseInt(clean, 16);
  return `${(num >> 16) & 255}, ${(num >> 8) & 255}, ${num & 255}`;
}

function applyTheme(theme) {
  const root = document.documentElement.style;
  root.setProperty('--primary', theme.primary);
  root.setProperty('--primary-strong', theme.primaryStrong);
  root.setProperty('--cyan', theme.cyan);
  root.setProperty('--pink', theme.pink);
  root.setProperty('--primary-rgb', hexToRgb(theme.primary));
  root.setProperty('--primary-strong-rgb', hexToRgb(theme.primaryStrong));
  root.setProperty('--cyan-rgb', hexToRgb(theme.cyan));
  root.setProperty('--pink-rgb', hexToRgb(theme.pink));
}

export default function ThemeSwitcher() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeId, setActiveId] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) || colorThemes[0].id;
    } catch {
      return colorThemes[0].id;
    }
  });

  useEffect(() => {
    const selected = colorThemes.find((t) => t.id === activeId) || colorThemes[0];
    applyTheme(selected);
    try {
      localStorage.setItem(STORAGE_KEY, selected.id);
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [activeId]);

  const activeTheme = colorThemes.find((t) => t.id === activeId) || colorThemes[0];

  return (
    <div className={`theme-switcher${isOpen ? ' open' : ''}`}>
      {isOpen && (
        <div className="theme-panel" role="dialog" aria-label="Choose accent color">
          <div className="theme-panel-head">
            <span>Theme Color</span>
            <span className="theme-active-name">{activeTheme.name}</span>
          </div>
          <div className="theme-swatches">
            {colorThemes.map((theme) => (
              <button
                key={theme.id}
                type="button"
                className={`theme-swatch${activeId === theme.id ? ' active' : ''}`}
                title={theme.name}
                aria-label={`Select ${theme.name} theme`}
                aria-pressed={activeId === theme.id}
                onClick={() => setActiveId(theme.id)}
                style={{
                  background: `linear-gradient(135deg, ${theme.primary}, ${theme.cyan}, ${theme.pink})`,
                }}
              />
            ))}
          </div>
        </div>
      )}

      <button
        type="button"
        className="theme-toggle-btn"
        aria-label="Toggle color theme picker"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <span
          className="theme-toggle-dot"
          style={{
            background: `linear-gradient(135deg, ${activeTheme.primary}, ${activeTheme.cyan}, ${activeTheme.pink})`,
          }}
          aria-hidden="true"
        />
        <span className="theme-toggle-label">Colors</span>
      </button>
    </div>
  );
}
