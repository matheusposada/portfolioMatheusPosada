import type { ReactElement, ReactNode } from 'react'
import Clouds from './Clouds'

interface SkyLayersProps {
  nightClassName: string
  dayClassName: string
  cloudSeed: number
  cloudsTranslateY?: number
  children?: ReactNode
}

const THEME_FADE_CLASSES = 'transition-opacity duration-1000 motion-reduce:transition-none'

export default function SkyLayers({
  nightClassName,
  dayClassName,
  cloudSeed,
  cloudsTranslateY = 0,
  children,
}: SkyLayersProps): ReactElement {
  return (
    <>
      <div aria-hidden="true" className={`absolute inset-0 ${nightClassName}`} />
      <div
        aria-hidden="true"
        className={`absolute inset-0 opacity-0 day:opacity-100 ${dayClassName} ${THEME_FADE_CLASSES}`}
      />
      <div aria-hidden="true" className={`absolute inset-0 day:opacity-0 ${THEME_FADE_CLASSES}`}>
        <div className="absolute inset-0 animate-fade bg-stars" />
      </div>
      {children}
      <Clouds
        seed={cloudSeed}
        translateY={cloudsTranslateY}
        className={`opacity-0 day:opacity-100 ${THEME_FADE_CLASSES}`}
      />
    </>
  )
}
