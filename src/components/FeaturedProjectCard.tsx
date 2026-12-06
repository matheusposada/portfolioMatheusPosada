import type { ReactElement } from 'react'
import type { ButtonVariant } from '../constants/buttonStyles'
import { LINK_KIND_ICONS } from '../constants/linkKindIcons'
import type { FeaturedProject } from '../data/portfolio'
import ButtonLink from './ButtonLink'

interface FeaturedProjectCardProps {
  project: FeaturedProject
}

const HOVER_CLASSES =
  'transition duration-500 motion-safe:hover:-translate-y-1.5 motion-safe:hover:scale-[1.01] hover:shadow-[0_24px_40px_-20px_rgba(11,15,31,.7)]'

function getLinkVariant(linkIndex: number): ButtonVariant {
  return linkIndex === 0 ? 'solid' : 'outline'
}

export default function FeaturedProjectCard({ project }: FeaturedProjectCardProps): ReactElement {
  const { title, Icon: ProjectIcon, tag, description, links, note } = project

  return (
    <article
      className={`grid items-center gap-8 bg-night p-8 text-white shadow-[0_14px_30px_-18px_rgba(11,15,31,.6)] md:grid-cols-[auto_1fr] md:p-12 ${HOVER_CLASSES}`}
    >
      <div
        aria-hidden="true"
        className="mx-auto grid size-36 place-items-center rounded-full text-7xl text-night shadow-[0_0_60px_rgba(240,192,96,.35)] bg-moon md:size-44 md:text-8xl"
      >
        <ProjectIcon />
      </div>

      <div>
        <p className="text-xs font-semibold tracking-[0.18em] text-gold uppercase">{tag}</p>
        <h3 className="mt-2 font-display text-3xl italic">{title}</h3>
        <p className="mt-4 text-[15px] leading-relaxed text-white/75">{description}</p>
        {note && <p className="mt-3 text-xs text-white/60 italic">{note}</p>}
        {links.length > 0 && (
          <div className="mt-7 flex flex-wrap gap-3">
            {links.map(({ kind, href }, index) => {
              const { Icon, label } = LINK_KIND_ICONS[kind]
              return (
                <ButtonLink key={href} href={href} variant={getLinkVariant(index)} isExternal>
                  <Icon /> {label}
                </ButtonLink>
              )
            })}
          </div>
        )}
      </div>
    </article>
  )
}
