function TechStack({
  technologies = [],
  title = 'Główne technologie',
  description = 'Narzędzia i języki, z którymi regularnie pracuję:',
}) {
  return (
    <div className="bento-card hero-skills">
      <h3>{title}</h3>
      {description && <p>{description}</p>}
      <div className="skills-pills">
        {technologies.map((tech) => (
          <span key={tech} className="pill">
            {tech}
          </span>
        ))}
      </div>
    </div>
  )
}

export default TechStack
