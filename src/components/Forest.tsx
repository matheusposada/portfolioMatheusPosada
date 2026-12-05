import { useMemo, type CSSProperties, type ReactElement } from 'react'
import { buildForestPath, type ForestConfig } from '../utils/forestPath'

interface ForestProps {
  config: ForestConfig
  fillClassName: string
  className?: string
  translateY?: number
}

// Abaixo de 1200 px (a largura do viewBox) o SVG esticado espreme as árvores; com largura mínima, centralizado, o excesso é cortado pelo Hero
const SVG_CLASSES = 'absolute left-1/2 block h-full w-full min-w-[1200px] -translate-x-1/2'

export default function Forest({ config, fillClassName, className = '', translateY = 0 }: ForestProps): ReactElement {
  const path = useMemo(() => buildForestPath(config), [config])
  const style: CSSProperties = { transform: `translateY(${translateY}px)` }

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 bottom-[-4vh] will-change-transform ${className}`}
      style={style}
    >
      <svg viewBox="0 0 1200 100" preserveAspectRatio="none" className={SVG_CLASSES}>
        <path d={path} className={fillClassName} />
      </svg>
    </div>
  )
}
