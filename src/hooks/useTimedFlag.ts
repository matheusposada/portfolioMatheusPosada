import { useCallback, useEffect, useRef, useState } from 'react'

interface TimedFlag {
  isActive: boolean
  activate: () => void
}

export function useTimedFlag(durationMs: number): TimedFlag {
  const [isActive, setIsActive] = useState<boolean>(false)
  const timeoutIdRef = useRef<number | undefined>(undefined)

  const activate = useCallback((): void => {
    window.clearTimeout(timeoutIdRef.current)
    setIsActive(true)
    timeoutIdRef.current = window.setTimeout(() => setIsActive(false), durationMs)
  }, [durationMs])

  useEffect(() => () => window.clearTimeout(timeoutIdRef.current), [])

  return { isActive, activate }
}
