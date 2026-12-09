import { HERO } from "../content";

export default function Hero() {
  const words = HERO.title.split(" ");
  const last = words.pop();

  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      {/* Decorative background photo/illustration. Replace public/hero-bg*.webp to change it. */}
      <div className="hero-bg" aria-hidden="true">
        <picture>
          <source media="(max-width: 719px)" srcSet="/hero-bg-mobile.webp" width="900" height="1200" />
          <img src="/hero-bg.webp" alt="" width="1920" height="1080" decoding="async" fetchpriority="high" />
        </picture>
      </div>
      <span className="hero-veil" aria-hidden="true" />

      <div className="wrap hero-in">
        <div className="hero-copy">
          <p className="hero-eyebrow" data-rv>
            <span className="hero-rule" aria-hidden="true" />
            {HERO.eyebrow}
            <span className="hero-rule" aria-hidden="true" />
          </p>
          <h1 id="hero-title" data-rv style={{ "--d": ".08s" }}>
            {words.join(" ")} <span className="hero-accent">{last}</span>
          </h1>
          <p className="hero-lead" data-rv style={{ "--d": ".16s" }}>{HERO.body}</p>
        </div>
      </div>
    </section>
  );
}
