import { useParams } from "react-router-dom";
import HomePage from "./HomePage";
import themes from "../data/themes";
import "../styles/theme-preview.css";

export default function ThemePreview() {
  const { theme } = useParams();
  const t = themes[theme!];

  if (!t) {
    return (
      <div className="tp-not-found">
        <h1>Theme Not Found</h1>
        <p>Available themes:</p>
        <div className="tp-not-found-list">
          {Object.entries(themes).map(([key, val]) => (
            <a key={key} href={`/theme/${key}`} className="tp-not-found-link">
              <strong>{val.name}</strong><br/>
              <span>{val.desc}</span>
            </a>
          ))}
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Theme banner */}
      <div className="tp-banner">
        <span className="tp-banner-label">Theme:</span> {t.name}
        <a href="/theme/all" className="tp-banner-link">View All &rarr;</a>
      </div>
      {/* CSS variable overrides */}
      <style>{`:root { ${Object.entries(t.vars).map(([k, v]) => `${k}:${v} !important`).join(";")} }`}</style>
      <HomePage />
    </>
  );
}

/* Theme index page */
export function ThemeIndex() {
  return (
    <div className="tp-index">
      <div className="tp-index-header">
        <div className="tp-index-label">Design Exploration</div>
        <h1>Theme Variants</h1>
        <p>Click any theme to preview the full homepage with that color palette.</p>
      </div>
      <div className="tp-index-grid">
        {Object.entries(themes).map(([key, val]) => {
          const primary = val.vars["--gold"] || "#C8963E";
          const dark = val.vars["--midnight"] || "#0F1F3D";
          const bg = val.vars["--bg"] || "#FAFAF7";
          const light = val.vars["--gold-light"] || "#F5EDDF";
          return (
            <a key={key} href={`/theme/${key}`} className="tp-card">
              {/* Color preview bar */}
              <div className="tp-card-colors">
                <div style={{ background: dark }} />
                <div style={{ background: primary }} />
                <div style={{ background: light }} />
                <div style={{ background: bg }} />
              </div>
              <div className="tp-card-body">
                <div className="tp-card-name">{val.name}</div>
                <div className="tp-card-desc">{val.desc}</div>
                <div className="tp-card-swatches">
                  {[dark, primary, light, bg].map((c, i) => (
                    <div key={i} className="tp-swatch" style={{ background: c }} />
                  ))}
                </div>
              </div>
            </a>
          );
        })}
      </div>
    </div>
  );
}
