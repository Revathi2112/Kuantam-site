// Section title only — no invented eyebrow labels.
export default function SectionHead({ id, title }) {
  return (
    <header className="sh" data-rv>
      <h2 id={id}>{title}</h2>
    </header>
  );
}
