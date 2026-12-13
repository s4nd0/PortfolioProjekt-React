import { useState } from 'react'
import { PROJECTS, TECH_FILTERS } from '../data/projects'
import ProjectCard from './ProjectCard'

function groupProjectsForSections(projects) {
  const groups = []
  let index = 0

  while (index < projects.length) {
    const current = projects[index]

    if (current.layout === 'vertical') {
      const verticalBatch = [current]
      while (
        index + 1 < projects.length &&
        projects[index + 1].layout === 'vertical'
      ) {
        index += 1
        verticalBatch.push(projects[index])
      }

      if (verticalBatch.length >= 2) {
        groups.push({
          type: 'pair-grid',
          key: verticalBatch.map((item) => item.id).join('-'),
          ariaLabel: 'Aplikacje React',
          items: verticalBatch,
        })
      } else {
        groups.push({
          type: 'single',
          key: current.id,
          ariaLabel: current.sectionAriaLabel,
          project: current,
          layout: current.image ? 'default' : 'vertical',
        })
      }
    } else {
      groups.push({
        type: 'single',
        key: current.id,
        ariaLabel: current.sectionAriaLabel,
        project: current,
        layout: current.layout,
      })
    }

    index += 1
  }

  return groups
}

function Projects() {
  const [activeFilter, setActiveFilter] = useState('Wszystkie')

  const filteredProjects =
    activeFilter === 'Wszystkie'
      ? PROJECTS
      : PROJECTS.filter((project) => project.filterTags.includes(activeFilter))

  const sectionGroups = groupProjectsForSections(filteredProjects)

  return (
    <>
      <section className="page-intro">
        <h2>Wybrane projekty</h2>
        <p>
          Zbiór aplikacji webowych, narzędzi przeglądarkowych oraz projektów
          hackathonowych. Kliknij przycisk szczegółów przy dowolnym projekcie,
          aby zobaczyć architekturę i główne funkcjonalności.
        </p>
      </section>

      <div
        className="filter-bar"
        role="group"
        aria-label="Filtruj projekty po technologii"
      >
        {TECH_FILTERS.map((filter) => (
          <button
            key={filter}
            type="button"
            className={`filter-btn${activeFilter === filter ? ' active' : ''}`}
            aria-pressed={activeFilter === filter}
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
          </button>
        ))}
        <span className="filter-count">
          Wyświetlono: {filteredProjects.length}
        </span>
      </div>

      {sectionGroups.length === 0 ? (
        <section className="bento-section" aria-label="Brak wyników">
          <div className="bento-card">
            <div className="project-info">
              <h3>Brak pasujących projektów</h3>
              <p>
                Żaden projekt nie pasuje do wybranego filtra technologii.
                Wybierz inną technologię lub wróć do widoku wszystkich
                projektów.
              </p>
            </div>
          </div>
        </section>
      ) : (
        sectionGroups.map((group) =>
          group.type === 'pair-grid' ? (
            <section
              key={group.key}
              className="bento-section projects-pair-grid"
              aria-label={group.ariaLabel}
            >
              {group.items.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  layout="vertical"
                />
              ))}
            </section>
          ) : (
            <section
              key={group.key}
              className="bento-section"
              aria-label={group.ariaLabel}
            >
              <ProjectCard project={group.project} layout={group.layout} />
            </section>
          )
        )
      )}
    </>
  )
}

export default Projects
