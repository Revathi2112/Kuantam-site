import { useEffect } from "react";

// Adds .is-in to every [data-rv] element the first time it scrolls into view.
// Without JS (or with reduced motion) content is never hidden — see base.css.
export default function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll("[data-rv]");
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}
