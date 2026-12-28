import { useMemo } from 'react';
import { profile, projects, experience, skills, testimonials } from './data';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProjectCard } from './components/ProjectCard';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { SkillMatrix } from './components/SkillMatrix';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { FeaturedCaseStudy } from './components/FeaturedCaseStudy';
import { BuildPrinciples } from './components/BuildPrinciples';
import { ProofStrip } from './components/ProofStrip';
import { About } from './components/About';
import { ClientFeedback } from './components/ClientFeedback';

export default function App() {
  const stats = useMemo(
    () => [
      { label: 'Relevant internships', value: '2' },
      { label: 'Production product', value: 'DayhomeFlow' },
      { label: 'Core stack', value: '.NET / PostgreSQL / React' },
    ],
    []
  );

  const featuredProject = projects.find((project) => project.slug === 'dayhomeflow') ?? projects[0];
  const selectedProjects = projects
    .filter((project) => project.featured && project.slug !== 'dayhomeflow')
    .sort((a, b) => a.order - b.order);
  const additionalProjects = projects
    .filter((project) => !project.featured)
    .sort((a, b) => a.order - b.order);

  return (
    <div className="site-shell">
      <div className="noise" aria-hidden="true" />

      <Header profile={profile} />

      <main>
        <Hero profile={profile} stats={stats} />
        <ProofStrip />

        <section id="case-study" className="section container">
          <div className="section-kicker">Featured case study</div>

          <div className="section-headline tight-headline">
            <h2>A production platform actively used by Calgary dayhome providers.</h2>
            <p>C# / ASP.NET Core / EF Core / PostgreSQL / React / TypeScript</p>
          </div>

          <FeaturedCaseStudy project={featuredProject} />
        </section>

        <section id="work" className="section container">
          <div className="section-kicker">Selected work</div>

          <div className="section-headline">
            <h2>Backend depth, production delivery, and technical range.</h2>
            <p>
              Four focused examples covering API development, distributed systems, client work,
              OCR workflows, and full-stack product delivery.
            </p>
          </div>

          <div className="project-grid">
            {selectedProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </section>

        <section className="section container compact-section" aria-labelledby="additional-projects-title">
          <div className="section-kicker">Additional projects</div>

          <div className="section-headline simple-headline">
            <h2 id="additional-projects-title">More academic and exploratory work.</h2>
            <p>
              Supporting projects that show frontend implementation, testing, product design,
              machine learning, and cloud-performance analysis.
            </p>
          </div>

          <div className="additional-project-grid">
            {additionalProjects.map((project) => {
              const links = [
                ...(project.demo_url ? [{ label: 'Live demo', href: project.demo_url }] : []),
                ...(project.github_url ? [{ label: 'GitHub', href: project.github_url }] : []),
                ...(project.links || []),
              ];

              return (
                <article className="additional-project-card" key={project.id}>
                  <div className="project-meta">
                    <span>{project.year}</span>
                    <span>{project.stack_list.slice(0, 3).join(' / ')}</span>
                  </div>
                  <h3>{project.title}</h3>
                  <p>{project.tagline}</p>

                  <div className="chip-row compact-chips">
                    {project.stack_list.slice(0, 5).map((item) => (
                      <span className="chip" key={item}>{item}</span>
                    ))}
                  </div>

                  {links.length ? (
                    <div className="project-links compact-links">
                      {links.map((link) => (
                        <a key={link.href + link.label} href={link.href} target="_blank" rel="noreferrer">
                          {link.label} →
                        </a>
                      ))}
                    </div>
                  ) : null}
                </article>
              );
            })}
          </div>
        </section>

        <section id="build" className="section container">
          <div className="section-kicker">Engineering approach</div>

          <div className="section-headline simple-headline">
            <h2>Backend-first, product-aware, and focused on reliability.</h2>
          </div>

          <BuildPrinciples />
        </section>

        <section id="skills" className="section container split-section">
          <div>
            <div className="section-kicker">Technical range</div>

            <h2>Backend engineering supported by full-stack execution.</h2>

            <p className="muted">
              APIs, authentication, relational databases, deployment, frontend implementation,
              real-time communication, and selected data and computer-vision workflows.
            </p>
          </div>

          <SkillMatrix skills={skills} />
        </section>

        <section id="experience" className="section container">
          <div className="section-kicker">Experience</div>

          <div className="section-headline">
            <h2>Software internships and client-facing production work.</h2>
            <p>
              Experience translating business needs into software, building workflow logic,
              integrating APIs, working with SQL, and maintaining real customer-facing products.
            </p>
          </div>

          <ExperienceTimeline experience={experience} />
        </section>

        <section id="feedback" className="section container compact-section">
          <div className="section-kicker">Client feedback</div>

          <div className="section-headline simple-headline">
            <h2>5-star feedback from delivered software projects.</h2>
            <p>
              Feedback from internship and client engagements involving web development,
              performance work, backend functionality, and production delivery.
            </p>
          </div>

          <ClientFeedback testimonials={testimonials} />
        </section>

        <About />

        <section id="contact" className="section container">
          <Contact profile={profile} />
        </section>
      </main>

      <Footer profile={profile} />
    </div>
  );
}