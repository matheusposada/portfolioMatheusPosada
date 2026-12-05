import { useId, useState, type ReactElement } from 'react'
import { BUTTON_BASE_CLASSES, BUTTON_VARIANT_CLASSES } from '../constants/buttonStyles'
import type { Project } from '../data/portfolio'
import ProjectCard from './ProjectCard'

interface ProjectGridProps {
  projects: Project[]
}

const INITIAL_VISIBLE_PROJECTS = 6

export default function ProjectGrid({ projects }: ProjectGridProps): ReactElement {
  const [isExpanded, setIsExpanded] = useState<boolean>(false)
  const gridId = useId()

  const hasHiddenProjects = projects.length > INITIAL_VISIBLE_PROJECTS
  const visibleProjects = isExpanded ? projects : projects.slice(0, INITIAL_VISIBLE_PROJECTS)
  const toggleLabel = isExpanded ? 'Mostrar menos' : `Ver todos os projetos (${projects.length})`

  const handleToggle = (): void => setIsExpanded((wasExpanded) => !wasExpanded)

  return (
    <div>
      <ul id={gridId} className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-5">
        {visibleProjects.map((project) => (
          <li key={project.title}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
      {hasHiddenProjects && (
        <div className="mt-10 text-center">
          <button
            type="button"
            aria-expanded={isExpanded}
            aria-controls={gridId}
            onClick={handleToggle}
            className={`${BUTTON_BASE_CLASSES} ${BUTTON_VARIANT_CLASSES.ink} cursor-pointer`}
          >
            {toggleLabel}
          </button>
        </div>
      )}
    </div>
  )
}
