import { useEffect, useRef, useState } from "react";
import { NAV } from "../content";
import Logo from "./Logo";

// The last nav item ("Contact Us") is presented as the header's call-to-action button.
const LAST = NAV.length - 1;
// "Home" (/) is highlighted while the hero is in view.
const SECTION_FOR = (href) => (href === "/" ? "#home" : href);

export default function Header() {
  const [open, setOpen] = useState(false);
  const [stuck, setStuck] = useState(false);
  const [active, setActive] = useState("#home");
  const burger = useRef(null);

  useEffect(() => {
    const f = () => setStuck(window.scrollY > 8);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);

  // highlight the nav link of the section in view
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const ids = [...new Set(NAV.map(([, h]) => SECTION_FOR(h)).filter((h) => h.startsWith("#")).map((h) => h.slice(1)))];
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const esc = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        burger.current?.focus();
      }
    };
    const wide = window.matchMedia("(min-width: 1024px)");
    const onWide = () => wide.matches && setOpen(false);
    window.addEventListener("keydown", esc);
    wide.addEventListener("change", onWide);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", esc);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`hd${stuck ? " is-stuck" : ""}${open ? " is-open" : ""}`}>
      <div className="hd-in">
        <a className="hd-logo" href="/" aria-label="Kuantam Solutions home">
          <Logo priority />
        </a>

        <nav className="hd-nav" aria-label="Primary">
          {NAV.map(([t, h], i) => (
            <a
              key={t}
              href={h}
              className={`${i === LAST ? "hd-cta" : "hd-link"}${active === SECTION_FOR(h) ? " is-active" : ""}`}
              aria-current={active === SECTION_FOR(h) ? "true" : undefined}
            >
              {t}
            </a>
          ))}
        </nav>

        <button
          ref={burger}
          type="button"
          className="hd-burger"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="hd-menu"
          onClick={() => setOpen(!open)}
        >
          <span /><span />
        </button>
      </div>

      {open && (
        <nav id="hd-menu" className="hd-menu" aria-label="Mobile">
          <ol>
            {NAV.map(([t, h]) => (
              <li key={t}>
                <a href={h} onClick={close}>{t}</a>
              </li>
            ))}
          </ol>
        </nav>
      )}
    </header>
  );
}
