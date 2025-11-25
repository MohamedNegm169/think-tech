"use client"

import React from "react"
import "./ErrorAlert.css"

interface ErrorAlertProps {
  error: string
  onDismiss: () => void
  onRetry: () => void
}

export const ErrorAlert = React.memo(function ErrorAlert({ error, onDismiss, onRetry }: ErrorAlertProps) {
  return (
    <div className="error-alert" role="alert" aria-live="assertive">
      <div className="error-content">
        <p className="error-message">{error}</p>
        <div className="error-actions">
          <button onClick={onRetry} className="error-button error-button-primary">
            Retry
          </button>
          <button onClick={onDismiss} className="error-button">
            Dismiss
          </button>
        </div>
      </div>
    </div>
  )
})
