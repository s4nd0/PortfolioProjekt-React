import { useState } from 'react'

function ProjectCard({ project, layout = project.layout }) {
  const [isExpanded, setIsExpanded] = useState(false)

  const cardClasses = ['bento-card', 'featured-project']
  if (layout === 'spotlight') {
    cardClasses.push('spotlight-card')
  } else if (layout === 'reversed') {
    cardClasses.push('reversed-card')
  } else if (layout === 'vertical') {
    cardClasses.push('vertical-card')
  }

  const renderBadge = (badge) => (
    <span
      key={badge.label}
      className={`badge${badge.outline ? ' badge-outline' : ''}`}
    >
      {badge.label}
    </span>
  )

  const imageBlock = project.image ? (
    <div className="project-image">
      <img src={project.image} alt={project.imageAlt} />
    </div>
  ) : null

  const infoBlock = (
    <div className="project-info">
      {project.badges.length > 1 ? (
        <div className="badges-row">{project.badges.map(renderBadge)}</div>
      ) : (
        project.badges.map(renderBadge)
      )}

      <h3>{project.title}</h3>
      <p>{project.description}</p>

      <button
        type="button"
        className="details-toggle"
        aria-expanded={isExpanded}
        aria-controls={`project-details-${project.id}`}
        onClick={() => setIsExpanded((prev) => !prev)}
      >
        <span>
          {isExpanded
            ? 'Ukryj szczegóły techniczne'
            : 'Szczegóły techniczne projektu'}
        </span>
        <svg
          className="arrow-icon"
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      <div
        id={`project-details-${project.id}`}
        className={`project-details-wrapper${isExpanded ? ' open' : ''}`}
      >
        <div className="project-details-content">
          <ul className="details-list">
            {project.details.map((item) => (
              <li key={item.title}>
                <strong>{item.title}</strong> {item.text}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="skills-pills">
        {project.technologies.map((tech) => (
          <span key={tech} className="pill">
            {tech}
          </span>
        ))}
      </div>

      <div className="card-actions">
        <a
          href={project.link.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`btn ${
            project.link.variant === 'outline' ? 'btn-outline' : 'btn-primary'
          }`}
        >
          {project.link.label} &rarr;
        </a>
      </div>
    </div>
  )

  return (
    <div className={cardClasses.join(' ')}>
      {layout === 'reversed' && imageBlock ? (
        <>
          {infoBlock}
          {imageBlock}
        </>
      ) : (
        <>
          {imageBlock}
          {infoBlock}
        </>
      )}
    </div>
  )
}

export default ProjectCard
