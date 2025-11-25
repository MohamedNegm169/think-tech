"use client"

import { useState, useEffect, useCallback } from "react"

interface UseTimerOptions {
  initialSeconds: number
  onComplete?: () => void
  autoStart?: boolean
}

interface UseTimerReturn {
  seconds: number
  isRunning: boolean
  start: () => void
  pause: () => void
  resume: () => void
  reset: () => void
}

export function useTimer({ initialSeconds, onComplete, autoStart = true }: UseTimerOptions): UseTimerReturn {
  const [seconds, setSeconds] = useState(initialSeconds)
  const [isRunning, setIsRunning] = useState(autoStart)

  useEffect(() => {
    if (!isRunning || seconds <= 0) {
      return
    }

    const interval = setInterval(() => {
      setSeconds((prev) => {
        if (prev <= 1) {
          setIsRunning(false)
          onComplete?.()
          return initialSeconds
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [isRunning, seconds, initialSeconds, onComplete])

  const start = useCallback(() => {
    setIsRunning(true)
  }, [])

  const pause = useCallback(() => {
    setIsRunning(false)
  }, [])

  const resume = useCallback(() => {
    setIsRunning(true)
  }, [])

  const reset = useCallback(() => {
    setSeconds(initialSeconds)
    setIsRunning(autoStart)
  }, [initialSeconds, autoStart])

  return {
    seconds,
    isRunning,
    start,
    pause,
    resume,
    reset,
  }
}
