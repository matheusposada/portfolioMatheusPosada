import type { ReactElement } from 'react'
import type { FeaturedProject } from '../data/portfolio'
import ButtonLink from './ButtonLink'

interface FeaturedProjectCardProps {
  project: FeaturedProject
}

const HOVER_CLASSES =
  'transition duration-500 motion-safe:hover:-translate-y-1.5 motion-safe:hover:scale-[1.01] hover:shadow-[0_24px_40px_-20px_rgba(11,15,31,.7)]'

export default function FeaturedProjectCard({ project }: FeaturedProjectCardProps): ReactElement {
  const { title, technologies, description, demoUrl, repositoryUrl } = project

  return (
    <article
      className={`grid items-center gap-8 bg-night p-8 text-white shadow-[0_14px_30px_-18px_rgba(11,15,31,.6)] md:grid-cols-[auto_1fr] md:p-12 ${HOVER_CLASSES}`}
    >
      <div
        aria-hidden="true"
        className="mx-auto grid size-36 place-items-center rounded-full bg-moon text-6xl shadow-[0_0_60px_rgba(240,192,96,.35)] md:size-44"
      >
        📊
      </div>

      <div>
        <p className="text-xs font-semibold tracking-[0.18em] text-gold uppercase">{technologies}</p>
        <h3 className="mt-2 font-display text-3xl italic">{title}</h3>
        <p className="mt-4 text-[15px] leading-relaxed text-white/75">{description}</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <ButtonLink href={demoUrl} variant="solid" isExternal>
            Ver ao vivo
          </ButtonLink>
          <ButtonLink href={repositoryUrl} variant="outline" isExternal>
            Código
          </ButtonLink>
        </div>
      </div>
    </article>
  )
}
