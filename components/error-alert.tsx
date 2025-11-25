"use client"

import React from "react"

interface ErrorAlertProps {
  error: string
  onDismiss?: () => void
  onRetry?: () => void
}

export const ErrorAlert = React.memo(function ErrorAlert({ error, onDismiss, onRetry }: ErrorAlertProps) {
  return (
    <div className="bg-destructive/10 border border-destructive rounded-lg p-4 space-y-3">
      <div className="flex items-start gap-3">
        <div className="w-5 h-5 rounded-full bg-destructive text-destructive-foreground flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-bold">
          !
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-destructive mb-1">Error</h3>
          <p className="text-sm text-destructive/80">{error}</p>
        </div>
      </div>
      <div className="flex gap-2 justify-end">
        {onRetry && (
          <button
            onClick={onRetry}
            className="px-3 py-1 text-sm font-medium bg-destructive text-destructive-foreground rounded hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-ring"
          >
            Retry
          </button>
        )}
        {onDismiss && (
          <button
            onClick={onDismiss}
            className="px-3 py-1 text-sm font-medium border border-destructive text-destructive rounded hover:bg-destructive/5 focus:outline-none focus:ring-2 focus:ring-ring"
          >
            Dismiss
          </button>
        )}
      </div>
    </div>
  )
})

ErrorAlert.displayName = "ErrorAlert"
