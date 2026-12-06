import type { ReactElement } from 'react'
import { LINK_KIND_ICONS } from '../constants/linkKindIcons'
import type { Project } from '../data/portfolio'
import Card from './Card'
import Pill from './Pill'

interface ProjectCardProps {
  project: Project
}

export default function ProjectCard({ project }: ProjectCardProps): ReactElement {
  const { title, tag, description, links, note } = project

  return (
    <Card className="flex h-full flex-col">
      <div>
        <Pill>{tag}</Pill>
      </div>
      <h3 className="mt-4 font-display text-2xl italic">{title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{description}</p>
      {note && <p className="mt-3 text-xs text-muted italic">{note}</p>}
      <div className="mt-6 flex justify-end gap-4">
        {links.map(({ kind, href }) => {
          const { Icon, label } = LINK_KIND_ICONS[kind]
          const linkLabel = `${label}: ${title}`
          return (
            <a
              key={href}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              title={linkLabel}
              aria-label={linkLabel}
              className="text-2xl text-ink transition hover:-translate-y-0.5 hover:text-gold-ink"
            >
              <Icon />
            </a>
          )
        })}
      </div>
    </Card>
  )
}
