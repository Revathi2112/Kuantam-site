import { useRef, useState } from "react";
import SectionHead from "./SectionHead";
import GemMark from "./GemMark";
import { ICONS } from "./icons";
import { POINTS, POINTS_TITLE, STEPS, STEPS_TITLE, FEATURES, FEATURES_TITLE } from "../content";

const rv = (i = 0, step = 0.1) => ({ "data-rv": true, style: { "--d": `${i * step}s` } });
const pad = (n) => String(n + 1).padStart(2, "0");

/* ===================== Kuantam Points — arch cards on a wave ===================== */
export function KuantamPoints() {
  return (
    <section id="keypoints" className="sec points" aria-labelledby="points-title">
      <div className="wrap">
        <SectionHead id="points-title" title={POINTS_TITLE} />
        <div className="pt-wrap">
          {/* dashed trajectory linking the three badges (desktop only, decorative) */}
          <svg className="pt-line" viewBox="0 0 1000 200" preserveAspectRatio="none" fill="none" aria-hidden="true" focusable="false">
            <defs>
              <linearGradient id="ptLine" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#7F3F98" />
                <stop offset="1" stopColor="#C42B8F" />
              </linearGradient>
            </defs>
            <path d="M167 70 C 300 70, 380 126, 500 126 S 700 70, 833 70" stroke="url(#ptLine)" strokeWidth="2" strokeDasharray="3 9" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          </svg>
          <ol className="pt-grid">
            {POINTS.map((x, i) => (
              <li key={x.t} className="pt-card" {...rv(i, 0.14)}>
                <div className="pt-in">
                  <span className="pt-badge" aria-hidden="true">{ICONS[x.k]}</span>
                  <span className="pt-num" aria-hidden="true">{pad(i)}</span>
                  <h3>{x.t}</h3>
                  <p>{x.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ===================== How It Work? — ascending staircase ===================== */
export function HowItWorks() {
  return (
    <section id="howitworks" className="sec steps" aria-labelledby="steps-title">
      <div className="wrap">
        <SectionHead id="steps-title" title={STEPS_TITLE} />
        <ol className="stairs">
          {STEPS.map((s, i) => (
            <li key={s.t} className={`stair stair-${i + 1}`} {...rv(i, 0.14)}>
              <span className="stair-n" aria-hidden="true">{pad(i)}</span>
              <div className="stair-body">
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ===================== Key Features — icon tiles + showcase card ===================== */
export function KeyFeatures() {
  const [active, setActive] = useState(0);
  const tabs = useRef([]);
  const total = FEATURES.length;
  const f = FEATURES[active];

  const go = (i, focus = false) => {
    const n = (i + total) % total;
    setActive(n);
    if (focus) tabs.current[n]?.focus();
  };

  // Arrow keys: left/right ±1, up/down ±3 (one grid row), Home/End (roving tabindex)
  const onKey = (e) => {
    const down = active + 3 < total ? active + 3 : active;
    const up = active - 3 >= 0 ? active - 3 : active;
    const map = { ArrowRight: active + 1, ArrowLeft: active - 1, ArrowDown: down, ArrowUp: up, Home: 0, End: total - 1 };
    if (e.key in map) {
      e.preventDefault();
      go(map[e.key], true);
    }
  };

  return (
    <section id="features" className="sec features" aria-labelledby="features-title">
      <div className="wrap">
        <SectionHead id="features-title" title={FEATURES_TITLE} />

        <div className="kf" {...rv(0, 0.08)}>
          <div className="kf-tabs" role="tablist" aria-label={FEATURES_TITLE} onKeyDown={onKey}>
            {FEATURES.map(({ t, k }, i) => (
              <button
                key={t}
                ref={(el) => (tabs.current[i] = el)}
                type="button"
                role="tab"
                id={`kf-tab-${i}`}
                aria-selected={i === active}
                aria-controls="kf-panel"
                tabIndex={i === active ? 0 : -1}
                className={`kf-tab${i === active ? " is-active" : ""}`}
                onClick={() => setActive(i)}
              >
                <span className="kf-tab-ic" aria-hidden="true">{ICONS[k]}</span>
                <span className="kf-tab-n" aria-hidden="true">{pad(i)}</span>
                <span className="kf-tab-t">{t}</span>
              </button>
            ))}
          </div>

          <div id="kf-panel" role="tabpanel" aria-labelledby={`kf-tab-${active}`} className="kf-panel">
            <GemMark className="kf-gem" />
            <span className="kf-badge" key={f.k} aria-hidden="true">
              <span className="kf-badge-in">{ICONS[f.k]}</span>
            </span>

            <div key={f.t} className="kf-text" aria-live="polite">
              <h3>{f.t}</h3>
              <p>{f.d}</p>
            </div>

            <div className="kf-ctrl">
              <span className="kf-count">{`${pad(active)} / ${String(total).padStart(2, "0")}`}</span>
              <span className="kf-dots" aria-hidden="true">
                {FEATURES.map((x, i) => <i key={x.t} className={i === active ? "is-on" : ""} />)}
              </span>
              <button type="button" className="kf-arrow" onClick={() => go(active - 1)} aria-label="Previous feature">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6" /></svg>
              </button>
              <button type="button" className="kf-arrow" onClick={() => go(active + 1)} aria-label="Next feature">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6" /></svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
