import type { CSSProperties, ReactElement } from 'react'
import { buildCloudField, CLOUD_VIEW_BOX, type CloudShape } from '../utils/cloudField'

interface CloudsProps {
  translateY: number
  className?: string
}

const CLOUD_FIELD: CloudShape[] = buildCloudField({ count: 6, seed: 2024 })

function getCloudStyle(cloud: CloudShape): CSSProperties {
  return {
    left: `${cloud.leftPercent}%`,
    top: `${cloud.topPercent}%`,
    width: `${cloud.widthVw}vw`,
    opacity: cloud.opacity,
    animationDuration: `${cloud.driftDurationSeconds}s`,
    animationDelay: `${cloud.driftDelaySeconds}s`,
  }
}

export default function Clouds({ translateY, className = '' }: CloudsProps): ReactElement {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 will-change-transform ${className}`}
      style={{ transform: `translateY(${translateY}px)` }}
    >
      {CLOUD_FIELD.map((cloud) => (
        <svg
          key={cloud.path}
          viewBox={CLOUD_VIEW_BOX}
          className="animate-drift absolute fill-white motion-reduce:animate-none"
          style={getCloudStyle(cloud)}
        >
          <path d={cloud.path} />
        </svg>
      ))}
    </div>
  )
}
