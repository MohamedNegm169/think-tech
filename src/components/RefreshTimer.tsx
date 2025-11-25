"use client"

import React, { useCallback } from "react"
import { useTimer } from "../hooks/useTimer"
import "./RefreshTimer.css"

interface RefreshTimerProps {
  onRefresh: () => void
  initialSeconds?: number
  isLoading?: boolean
}

export const RefreshTimer = React.memo(function RefreshTimer({
  onRefresh,
  initialSeconds = 30,
  isLoading,
}: RefreshTimerProps) {
  const { seconds, isRunning, pause, resume, reset } = useTimer({
    initialSeconds,
    onComplete: onRefresh,
    autoStart: true,
  })

  const handleRefresh = useCallback(() => {
    onRefresh()
    reset()
  }, [onRefresh, reset])

  const handleToggle = useCallback(() => {
    if (isRunning) {
      pause()
    } else {
      resume()
    }
  }, [isRunning, pause, resume])

  const progress = ((initialSeconds - seconds) / initialSeconds) * 100

  return (
    <div className="timer-container">
      <div className="timer-content">
        <div className="timer-info">
          <p className="timer-label">Auto-refresh in</p>
          <div className="timer-display">{seconds}s</div>
        </div>
        <div className="timer-controls">
          <button
            onClick={handleToggle}
            disabled={isLoading}
            className="timer-button"
            aria-label={isRunning ? "Pause auto-refresh" : "Resume auto-refresh"}
          >
            {isRunning ? "Pause" : "Resume"}
          </button>
          <button
            onClick={handleRefresh}
            disabled={isLoading}
            className="timer-button timer-button-primary"
            aria-label="Refresh now"
          >
            Refresh Now
          </button>
        </div>
      </div>
      <div className="timer-progress">
        <div className="timer-progress-bar" style={{ width: `${progress}%` }} />
      </div>
    </div>
  )
})
