import React from "react"
import "./CharacterSkeleton.css"

interface CharacterSkeletonProps {
  count?: number
}

export const CharacterSkeleton = React.memo(function CharacterSkeleton({ count = 8 }: CharacterSkeletonProps) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="skeleton-card">
          <div className="skeleton-image" />
          <div className="skeleton-info">
            <div className="skeleton-line skeleton-title" />
            <div className="skeleton-line" />
            <div className="skeleton-line skeleton-short" />
          </div>
        </div>
      ))}
    </>
  )
})
