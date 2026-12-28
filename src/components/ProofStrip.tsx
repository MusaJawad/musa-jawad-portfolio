const proofItems = [
  {
    label: 'Production ownership',
    value: 'Built, deployed, and maintain DayhomeFlow for active Calgary dayhome users.',
  },
  {
    label: 'Backend experience',
    value: 'REST APIs, SQL-backed workflows, authentication, caching, external integrations, and deployment.',
  },
  {
    label: 'Technical evidence',
    value: 'Live applications, project walkthroughs, architecture diagrams, reports, screenshots, and source code.',
  },
];

export function ProofStrip() {
  return (
    <section className="container proof-strip" aria-label="portfolio project highlights">
      {proofItems.map((item) => (
        <article key={item.label}>
          <span>{item.label}</span>
          <strong>{item.value}</strong>
        </article>
      ))}
    </section>
  );
}