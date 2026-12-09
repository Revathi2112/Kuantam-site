// Optimized brand logo (WebP with PNG fallback). Explicit size prevents layout shift.
export default function Logo({ className = "", priority = false }) {
  return (
    <picture>
      <source srcSet="/logo-480.webp" type="image/webp" />
      <img
        className={className}
        src="/logo-480.png"
        alt="Kuantam Solutions"
        width="480"
        height="77"
        decoding="async"
        {...(priority ? { fetchpriority: "high" } : { loading: "lazy" })}
      />
    </picture>
  );
}
