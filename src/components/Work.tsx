import { projects, smallProjects } from '../data';
import { Links } from './Links';

export function Work() {
  return (
    <section className="band" id="work">
      <h2>Other things I’ve made</h2>
      {projects.map((project) => (
        <article className="project" key={project.title}>
          {project.video ? (
            <video
              src={project.video}
              poster={project.image}
              aria-label={`${project.title}: narrated walkthrough with captions`}
              width={project.width}
              height={project.height}
              controls
              playsInline
              preload="none"
            />
          ) : (
            <img src={project.image} alt={project.alt} width={project.width} height={project.height} loading="lazy" />
          )}
          <div>
            <h3>{project.title}</h3>
            <p className="quiet">{project.kind}, {project.year}</p>
            <p>{project.text}</p>
            <p className="quiet">{project.stack}</p>
            <Links links={project.links} />
          </div>
        </article>
      ))}

      <ul className="small-projects">
        {smallProjects.map((project) => (
          <li key={project.title}>
            <h3>{project.title}</h3>
            <p>{project.text}</p>
            <Links links={project.links} />
          </li>
        ))}
      </ul>
    </section>
  );
}
