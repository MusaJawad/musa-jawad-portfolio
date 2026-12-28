import { jobs, testimonials } from '../data';

export function Experience() {
  return (
    <section className="band experience" id="experience">
      <h2>Where I’ve worked</h2>
      <div className="experience-grid">
        <div>
          {jobs.map((job) => (
            <article className="job" key={job.organization}>
              <h3>{job.organization}</h3>
              <p className="quiet">{job.role}, {job.dates}</p>
              {job.points.map((point) => <p key={point}>{point}</p>)}
            </article>
          ))}
          <article className="job">
            <h3>University of Calgary</h3>
            <p className="quiet">BSc in Software Engineering, 2021 to 2025</p>
            <p>Dean’s List, Winter 2024.</p>
          </article>
          <article className="job">
            <h3>Foundational C# with Microsoft</h3>
            <p className="quiet">freeCodeCamp certification, Jul 2026</p>
          </article>
        </div>
        <div className="quotes">
          {testimonials.map((item) => (
            <blockquote key={item.author}>
              <p>“{item.quote}”</p>
              <footer>{item.author}, {item.from}</footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
