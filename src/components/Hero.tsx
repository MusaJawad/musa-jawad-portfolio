import { email, github, linkedin, resume } from '../data';

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-text">
        <h1>Musa Jawad</h1>
        <p className="role">Full stack software engineer in Calgary</p>
        <p className="lead">
          I built <a href="#dayhomeflow">DayhomeFlow</a>, the app Calgary dayhome providers use to track attendance
          and fill in their invoices. I also trained{' '}
          <a href="#reader">the model inside it that reads handwritten sign-in sheets</a>.
        </p>
        <p className="lead">
          I mostly work in C#, ASP.NET Core and PostgreSQL, with React on the front. I’m looking for a backend, .NET
          or full-stack job.
        </p>
        <div className="actions">
          <a className="button" href={`mailto:${email}`}>Email me</a>
          <a href={resume} target="_blank" rel="noreferrer">Resume</a>
          <a href={github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
      </div>
      <img
        className="hero-photo"
        src="/assets/profile/musa-about.webp"
        alt="Musa by the water, arms crossed, in a two-tone baseball jersey"
        width={849}
        height={1200}
      />
    </section>
  );
}
