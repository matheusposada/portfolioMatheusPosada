import type { ReactElement } from 'react'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import type { ForestConfig } from '../utils/forestPath'
import { getParallaxOffset } from '../utils/parallax'
import CelestialBody from './CelestialBody'
import Forest from './Forest'
import SkyLayers from './SkyLayers'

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
const CLOUD_SEED = 2024

const NIGHT_SKY_CLASSES = 'bg-linear-to-b from-night to-dusk to-[88%]'
const DAY_SKY_CLASSES = 'bg-linear-to-b from-sky-day to-horizon-day to-[85%]'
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
  const prefersReducedMotion = usePrefersReducedMotion()
  const parallaxScrollY = prefersReducedMotion ? 0 : scrollY
  const celestialOffset = getParallaxOffset(parallaxScrollY, CELESTIAL_SPEED_DIVISOR)

  return (
    <>
      <SkyLayers
        nightClassName={NIGHT_SKY_CLASSES}
        dayClassName={DAY_SKY_CLASSES}
        cloudSeed={CLOUD_SEED}
        cloudsTranslateY={getParallaxOffset(parallaxScrollY, CLOUDS_SPEED_DIVISOR)}
      >
        <CelestialBody
          translateY={celestialOffset}
          bodyClassName={MOON_CLASSES}
          visibilityClassName={MOON_VISIBILITY_CLASSES}
        />
        <CelestialBody
          translateY={celestialOffset}
          bodyClassName={SUN_CLASSES}
          visibilityClassName={SUN_VISIBILITY_CLASSES}
        />
      </SkyLayers>

      {FOREST_LAYERS.map(({ id, config, fillClassName, heightClassName, speedDivisor }) => (
        <Forest
          key={id}
          config={config}
          fillClassName={`${fillClassName} ${FOREST_COLOR_CLASSES}`}
          className={heightClassName}
          translateY={-getParallaxOffset(parallaxScrollY, speedDivisor)}
        />
      ))}
    </>
  )
}
