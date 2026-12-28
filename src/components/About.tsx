export function About() {
  return (
    <section id="about" className="section container about-section">
      <div className="about-photo-card">
        <img
          src="/assets/profile/musa-about.webp"
          alt="Musa Jawad standing outdoors by the water"
          loading="lazy"
        />
        <div className="about-photo-badge">
          <span>Calgary-based</span>
          <strong>Backend Software Engineer</strong>
        </div>
      </div>

      <div className="about-copy">
        <div className="section-kicker">About me</div>
        <h2>Backend-focused, hands-on, and motivated by real user problems.</h2>
        <p>
          I’m a Software Engineering graduate from the University of Calgary focused on backend
          and full-stack product development. I have professional experience building API
          integrations, SQL-backed features, legal workflow tools, e-commerce software, and
          customer-facing web applications.
        </p>
        <p>
          My flagship project, DayhomeFlow, is actively used by Calgary dayhome providers. I enjoy
          turning operational problems into reliable APIs, database-backed workflows, automation,
          and clear user experiences. Outside of software engineering, I create pixel art and
          experiment with game-development ideas.
        </p>
        <div className="about-highlight-grid">
          <div>
            <span>Engineering focus</span>
            <strong>Backend APIs, relational data, production deployment, and product workflows</strong>
          </div>
          <div>
            <span>Working style</span>
            <strong>Curious, dependable, collaborative, and persistent when debugging complex systems</strong>
          </div>
        </div>
      </div>
    </section>
  );
}