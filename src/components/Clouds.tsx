import { useMemo, type CSSProperties, type ReactElement } from 'react'
import { buildCloudField, CLOUD_VIEW_BOX, type CloudShape } from '../utils/cloudField'

interface CloudsProps {
  seed: number
  translateY?: number
  className?: string
}

const CLOUD_COUNT = 6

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

export default function Clouds({ seed, translateY = 0, className = '' }: CloudsProps): ReactElement {
  const clouds = useMemo(() => buildCloudField({ count: CLOUD_COUNT, seed }), [seed])

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 will-change-transform ${className}`}
      style={{ transform: `translateY(${translateY}px)` }}
    >
      {clouds.map((cloud) => (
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
