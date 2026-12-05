import type { ReactElement } from 'react'
import type { ForestConfig } from '../utils/forestPath'
import { getParallaxOffset } from '../utils/parallax'
import CelestialBody from './CelestialBody'
import Clouds from './Clouds'
import Forest from './Forest'

interface HeroBackgroundProps {
  scrollY: number
}

interface ForestLayer {
  id: string
  config: ForestConfig
  fillClassName: string
  heightClassName: string
  speedDivisor: number
}

const CELESTIAL_SPEED_DIVISOR = 4
const CLOUDS_SPEED_DIVISOR = 6

const THEME_FADE_CLASSES = 'transition-opacity duration-1000 motion-reduce:transition-none'
const FOREST_COLOR_CLASSES = 'transition-colors duration-1000 motion-reduce:transition-none'

const MOON_CLASSES = 'bg-moon shadow-[0_0_80px_20px_rgba(240,192,96,.25)]'
const SUN_CLASSES = 'bg-sun shadow-[0_0_90px_30px_rgba(255,214,102,.45)]'
// A lua se põe primeiro e o sol nasce em seguida; na volta, a ordem se inverte
const MOON_VISIBILITY_CLASSES = 'delay-500 day:translate-y-[95vh] day:delay-0'
const SUN_VISIBILITY_CLASSES = 'translate-y-[95vh] day:translate-y-0 day:delay-500'

const FOREST_LAYERS: ForestLayer[] = [
  {
    id: 'far',
    config: { minTreeHeight: 35, maxTreeHeight: 80, treeSpacing: 26, seed: 7 },
    fillClassName: 'fill-forest-far day:fill-forest-far-day',
    heightClassName: 'h-[34vh]',
    speedDivisor: 14,
  },
  {
    id: 'near',
    config: { minTreeHeight: 20, maxTreeHeight: 60, treeSpacing: 34, seed: 42 },
    fillClassName: 'fill-night day:fill-forest-near-day',
    heightClassName: 'h-[24vh]',
    speedDivisor: 7,
  },
]

export default function HeroBackground({ scrollY }: HeroBackgroundProps): ReactElement {
  const celestialOffset = getParallaxOffset(scrollY, CELESTIAL_SPEED_DIVISOR)

  return (
    <>
      <div className="absolute inset-0 bg-linear-to-b from-night to-dusk to-[88%]" />
      <div
        className={`absolute inset-0 bg-linear-to-b from-sky-day to-horizon-day to-[85%] opacity-0 day:opacity-100 ${THEME_FADE_CLASSES}`}
      />
      <div className={`absolute inset-0 day:opacity-0 ${THEME_FADE_CLASSES}`}>
        <div className="bg-stars animate-fade absolute inset-0" />
      </div>

      <CelestialBody translateY={celestialOffset} bodyClassName={MOON_CLASSES} visibilityClassName={MOON_VISIBILITY_CLASSES} />
      <CelestialBody translateY={celestialOffset} bodyClassName={SUN_CLASSES} visibilityClassName={SUN_VISIBILITY_CLASSES} />
      <Clouds
        translateY={getParallaxOffset(scrollY, CLOUDS_SPEED_DIVISOR)}
        className={`opacity-0 day:opacity-100 ${THEME_FADE_CLASSES}`}
      />

      {FOREST_LAYERS.map(({ id, config, fillClassName, heightClassName, speedDivisor }) => (
        <Forest
          key={id}
          config={config}
          fillClassName={`${fillClassName} ${FOREST_COLOR_CLASSES}`}
          className={heightClassName}
          translateY={-getParallaxOffset(scrollY, speedDivisor)}
        />
      ))}
    </>
  )
}
