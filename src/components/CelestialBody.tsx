import type { ReactElement } from 'react'

interface CelestialBodyProps {
  translateY: number
  bodyClassName: string
  visibilityClassName: string
}

const POSITION_CLASSES =
  'pointer-events-none absolute top-[12%] right-[8%] aspect-square w-[clamp(90px,14vw,170px)] md:right-[12%]'
const RISE_AND_SET_CLASSES =
  'animate-celestial size-full rounded-full transition-transform duration-[1400ms] ease-in-out motion-reduce:animate-none motion-reduce:transition-none'

export default function CelestialBody({
  translateY,
  bodyClassName,
  visibilityClassName,
}: CelestialBodyProps): ReactElement {
  return (
    // Duas camadas porque o parallax (inline) e o nascer/pôr (classe) usam transform e um sobrescreveria o outro
    <div aria-hidden="true" className={POSITION_CLASSES} style={{ transform: `translateY(${translateY}px)` }}>
      <div className={`${RISE_AND_SET_CLASSES} ${bodyClassName} ${visibilityClassName}`} />
    </div>
  )
}
