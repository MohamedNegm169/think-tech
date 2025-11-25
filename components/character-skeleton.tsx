"use client"

import React from "react"

interface CharacterSkeletonProps {
  count?: number
}

export const CharacterSkeleton = React.memo(function CharacterSkeleton({ count = 8 }: CharacterSkeletonProps) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="bg-card border border-border rounded-lg overflow-hidden animate-pulse">
          <div className="w-full h-48 bg-muted" />
          <div className="p-4 space-y-2">
            <div className="h-4 bg-muted rounded w-3/4" />
            <div className="h-3 bg-muted rounded w-1/2" />
            <div className="h-3 bg-muted rounded w-2/3" />
          </div>
        </div>
      ))}
    </>
  )
})

CharacterSkeleton.displayName = "CharacterSkeleton"
