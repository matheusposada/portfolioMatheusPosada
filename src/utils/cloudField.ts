import { createSeededRandom } from './seededRandom'

export interface CloudFieldConfig {
  count: number
  seed: number
}

export interface CloudShape {
  path: string
  leftPercent: number
  topPercent: number
  widthVw: number
  opacity: number
  driftDurationSeconds: number
  driftDelaySeconds: number
}

const VIEWBOX_WIDTH = 200
const VIEWBOX_HEIGHT = 80
export const CLOUD_VIEW_BOX = `0 0 ${VIEWBOX_WIDTH} ${VIEWBOX_HEIGHT}`

const BASE_Y = 62
const BASE_RADIUS_Y = 13
const EDGE_X = 45
const MIN_PUFFS = 4
const PUFF_COUNT_VARIATION = 2
const MIN_PUFF_RADIUS = 14
const PUFF_RADIUS_VARIATION = 12
const PUFF_LIFT_FACTOR = 0.4
const PUFF_FLATTEN_FACTOR = 0.85

const HORIZONTAL_JITTER = 0.6
const MIN_TOP_PERCENT = 4
const TOP_VARIATION_PERCENT = 34
const MIN_WIDTH_VW = 12
const WIDTH_VARIATION_VW = 10
const MIN_OPACITY = 0.75
const OPACITY_VARIATION = 0.2
const MIN_DRIFT_SECONDS = 25
const DRIFT_VARIATION_SECONDS = 20

function buildEllipseSegment(centerX: number, centerY: number, radiusX: number, radiusY: number): string {
  return `M${centerX - radiusX},${centerY} a${radiusX},${radiusY} 0 1,0 ${2 * radiusX},0 a${radiusX},${radiusY} 0 1,0 ${-2 * radiusX},0 `
}

function buildCloudPath(random: () => number): string {
  const puffCount = MIN_PUFFS + Math.floor(random() * PUFF_COUNT_VARIATION)
  const puffSpacing = (VIEWBOX_WIDTH - 2 * EDGE_X) / (puffCount - 1)
  const baseRadiusX = VIEWBOX_WIDTH / 2 - EDGE_X + MIN_PUFF_RADIUS
  const base = buildEllipseSegment(VIEWBOX_WIDTH / 2, BASE_Y, baseRadiusX, BASE_RADIUS_Y)

  const puffs = Array.from({ length: puffCount }, (_, index): string => {
    const radiusX = MIN_PUFF_RADIUS + random() * PUFF_RADIUS_VARIATION
    const radiusY = radiusX * PUFF_FLATTEN_FACTOR
    return buildEllipseSegment(EDGE_X + index * puffSpacing, BASE_Y - radiusY * PUFF_LIFT_FACTOR, radiusX, radiusY)
  })

  return base + puffs.join('')
}

export function buildCloudField(config: CloudFieldConfig): CloudShape[] {
  const random = createSeededRandom(config.seed)
  const slotWidthPercent = 100 / config.count

  return Array.from({ length: config.count }, (_, index): CloudShape => {
    const driftDurationSeconds = MIN_DRIFT_SECONDS + random() * DRIFT_VARIATION_SECONDS
    return {
      path: buildCloudPath(random),
      leftPercent: index * slotWidthPercent + random() * slotWidthPercent * HORIZONTAL_JITTER,
      topPercent: MIN_TOP_PERCENT + random() * TOP_VARIATION_PERCENT,
      widthVw: MIN_WIDTH_VW + random() * WIDTH_VARIATION_VW,
      opacity: MIN_OPACITY + random() * OPACITY_VARIATION,
      driftDurationSeconds,
      // Atraso negativo: cada nuvem já começa num ponto diferente do vaivém
      driftDelaySeconds: -random() * driftDurationSeconds,
    }
  })
}
