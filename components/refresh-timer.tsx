"use client"

import React, { useCallback } from "react"
import { useTimer } from "@/hooks/use-timer"

interface RefreshTimerProps {
  onRefresh: () => void
  initialSeconds?: number
  isLoading?: boolean
}

export const RefreshTimer = React.memo(function RefreshTimer({
  onRefresh,
  initialSeconds = 30,
  isLoading = false,
}: RefreshTimerProps) {
  const { seconds, isRunning, pause, resume, reset } = useTimer({
    initialSeconds,
    onComplete: onRefresh,
    autoStart: true,
  })

  const handleManualRefresh = useCallback(() => {
    onRefresh()
    reset()
  }, [onRefresh, reset])

  const handlePause = useCallback(() => {
    pause()
  }, [pause])

  const handleResume = useCallback(() => {
    resume()
  }, [resume])

  const getProgressPercentage = useCallback(() => {
    return ((initialSeconds - seconds) / initialSeconds) * 100
  }, [seconds, initialSeconds])

  return (
    <div className="bg-card border border-border rounded-lg p-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="space-y-2">
          <p className="text-sm font-medium text-card-foreground">Auto-Refresh Timer</p>
          <div className="flex items-center gap-3">
            <div className="relative w-16 h-16 flex items-center justify-center">
              {/* Circular progress background */}
              <svg className="w-full h-full" viewBox="0 0 64 64" style={{ transform: "rotate(-90deg)" }}>
                <circle
                  cx="32"
                  cy="32"
                  r="28"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="text-border"
                />
                <circle
                  cx="32"
                  cy="32"
                  r="28"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeDasharray={`${2 * Math.PI * 28}`}
                  strokeDashoffset={`${2 * Math.PI * 28 * (1 - getProgressPercentage() / 100)}`}
                  className="text-primary transition-all duration-300"
                  style={{ transition: "stroke-dashoffset 0.3s linear" }}
                />
              </svg>
              <span className="absolute text-sm font-bold text-foreground">{seconds}s</span>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground">
                {isRunning ? "Auto-refresh active" : "Auto-refresh paused"}
              </p>
              <p className="text-xs text-muted-foreground">
                {isRunning ? "Refreshing in " + seconds + "s" : "Timer paused"}
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {isRunning ? (
            <button
              onClick={handlePause}
              className="px-3 py-2 text-sm font-medium border border-input rounded-md bg-background text-foreground hover:bg-muted focus:outline-none focus:ring-2 focus:ring-ring disabled:opacity-50"
              aria-label="Pause auto-refresh"
              disabled={isLoading}
            >
              Pause
            </button>
          ) : (
            <button
              onClick={handleResume}
              className="px-3 py-2 text-sm font-medium border border-input rounded-md bg-background text-foreground hover:bg-muted focus:outline-none focus:ring-2 focus:ring-ring disabled:opacity-50"
              aria-label="Resume auto-refresh"
              disabled={isLoading}
            >
              Resume
            </button>
          )}

          <button
            onClick={handleManualRefresh}
            className="px-3 py-2 text-sm font-medium bg-primary text-primary-foreground rounded-md hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-ring disabled:opacity-50"
            aria-label="Manually refresh character list"
            disabled={isLoading}
          >
            {isLoading ? "Refreshing..." : "Refresh Now"}
          </button>
        </div>
      </div>
    </div>
  )
})

RefreshTimer.displayName = "RefreshTimer"
