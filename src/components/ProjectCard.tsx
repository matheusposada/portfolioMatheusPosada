import type { ReactElement } from 'react'
import { LINK_KIND_ICONS } from '../constants/linkKindIcons'
import type { Project } from '../data/portfolio'
import Card from './Card'
import Pill from './Pill'

interface ProjectCardProps {
  project: Project
}

export default function ProjectCard({ project }: ProjectCardProps): ReactElement {
  const { title, tag, description, href, kind } = project
  const { Icon, label } = LINK_KIND_ICONS[kind]
  const linkLabel = `${label}: ${title}`

  return (
    <Card className="flex h-full flex-col">
      <div>
        <Pill>{tag}</Pill>
      </div>
      <h3 className="mt-4 font-display text-2xl italic">{title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{description}</p>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        title={linkLabel}
        aria-label={linkLabel}
        className="mt-6 self-end text-2xl text-ink transition hover:-translate-y-0.5 hover:text-gold-ink"
      >
        <Icon />
      </a>
    </Card>
  )
}
