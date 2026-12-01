import './Projects.css'

const project = {
  title: 'Operation: Cupid Chaos',
  category: 'Interactive quiz game',
  description:
    'A playful, branching quiz experience built around mini-games, mystery gift reveals, and unexpected outcomes.',
  highlights: [
    ['Experience', 'Branching quiz paths'],
    ['Interaction', '16 mini-game challenges'],
    ['Built with', 'React + Vite'],
  ],
  technologies: ['React', 'Vite', 'CSS'],
  demo: 'https://cupid-chaos-naseeha.vercel.app/',
  repository: 'https://github.com/yasin-rasak/cupid-chaos-naseeha',
}

function Projects() {
  return (
    <section
      className="projects"
      id="projects"
      aria-labelledby="projects-title"
    >
      <div className="projects__heading">
        <p className="projects__eyebrow">03 / Selected work</p>
        <h2 className="projects__title" id="projects-title">
          Built to be experienced.
        </h2>
      </div>

      <article className="featured-project">
        <div className="featured-project__content">
          <div className="featured-project__meta">
            <span>Featured project</span>
            <span>2026</span>
          </div>

          <p className="featured-project__category">{project.category}</p>

          <h3 className="featured-project__title">{project.title}</h3>

          <p className="featured-project__description">
            {project.description}
          </p>

          <dl className="featured-project__details">
            {project.highlights.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>

          <ul className="featured-project__technologies">
            {project.technologies.map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>

          <div className="featured-project__actions">
            <a
              className="featured-project__primary-link"
              href={project.demo}
              target="_blank"
              rel="noreferrer"
            >
              Play the live experience <span aria-hidden="true">↗</span>
            </a>

            <a
              className="featured-project__source-link"
              href={project.repository}
              target="_blank"
              rel="noreferrer"
            >
              View source on GitHub
            </a>
          </div>
        </div>

        <div className="featured-project__visual" aria-hidden="true">
          <div className="project-window">
            <div className="project-window__bar">
              <span />
              <span />
              <span />
              <p>cupid-chaos.exe</p>
            </div>

            <div className="project-window__scene">
              <p className="project-window__label">Mission briefing</p>
              <span className="project-window__heart">♥</span>
              <p className="project-window__message">
                Chaos detected.
                <br />
                Choose your next move.
              </p>
              <div className="project-window__choice">
                <span>Begin the mission</span>
                <span>→</span>
              </div>
            </div>
          </div>

          <span className="featured-project__orb featured-project__orb--one" />
          <span className="featured-project__orb featured-project__orb--two" />
        </div>
      </article>
    </section>
  )
}

export default Projects