import type { Profile } from '../types';

export function Hero({ profile, stats }: { profile: Profile; stats: { label: string; value: string }[] }) {
  return (
    <section id="top" className="hero container">
      <div className="hero-copy">
        <div className="pill"><span className="pulse" /> {profile.availability}</div>
        <p className="eyebrow-line">Calgary, Canada · Backend / .NET / Full-stack</p>
        <h1>{profile.title}</h1>
        <p className="hero-lead">{profile.intro}</p>
        <div className="hero-actions">
          <a className="primary-btn" href="#case-study">View DayhomeFlow</a>
          <a className="secondary-btn" href="#work">Explore projects</a>
          <a className="secondary-btn" href={profile.resume} target="_blank" rel="noreferrer">Download resume</a>
        </div>
        <div className="stats-row">
          {stats.map((stat) => (
            <div className="stat-card" key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="hero-panel" aria-label="backend engineering profile preview">
        <div className="panel-top"><span /> <span /> <span /></div>
        <pre>{`const Musa = {
  focus: ['Backend APIs', 'SQL systems', 'Production web apps'],
  primaryStack: ['C#', 'ASP.NET Core', 'PostgreSQL'],
  supportingStack: ['Django', 'React', 'TypeScript'],
  flagshipProduct: 'DayhomeFlow',
  lookingFor: 'backend / .NET / full-stack opportunity'
};`}</pre>
        <div className="architecture-card">
          <div>
            <span className="tiny-label">What you can review</span>
            <strong>Live software, architecture decisions, technical reports, demos, and project evidence organized for a quick engineering review.</strong>
          </div>
        </div>
      </div>
    </section>
  );
}