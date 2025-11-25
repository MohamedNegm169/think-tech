"use client"

import React, { useRef, useEffect } from "react"
import type { Character } from "@/lib/types"
import { CharacterCard } from "./character-card"

interface CharacterListProps {
  characters: Character[]
  isLoading: boolean
  hasMore: boolean
  onLoadMore: () => Promise<void>
  totalCount?: number
}

export const CharacterList = React.memo(function CharacterList({
  characters,
  isLoading,
  hasMore,
  onLoadMore,
  totalCount,
}: CharacterListProps) {
  const observerTarget = useRef<HTMLDivElement>(null)
  const isLoadingRef = useRef(false)

  // Intersection Observer for infinite scroll with performance optimization
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !isLoadingRef.current) {
          isLoadingRef.current = true
          onLoadMore().finally(() => {
            isLoadingRef.current = false
          })
        }
      },
      { threshold: 0.1, rootMargin: "100px" },
    )

    if (observerTarget.current) {
      observer.observe(observerTarget.current)
    }

    return () => observer.disconnect()
  }, [hasMore, onLoadMore])

  if (characters.length === 0 && !isLoading) {
    return (
      <div className="flex items-center justify-center py-12 text-center">
        <p className="text-muted-foreground">No characters found. Try adjusting your filters.</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {totalCount && (
        <p className="text-sm text-muted-foreground">
          Showing {characters.length} of {totalCount} characters
        </p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 auto-rows-max">
        {characters.map((character) => (
          <CharacterCard key={character.id} character={character} />
        ))}
      </div>

      {/* Intersection observer target for infinite scroll */}
      <div ref={observerTarget} className="h-10 flex items-center justify-center">
        {isLoading && <p className="text-sm text-muted-foreground">Loading more characters...</p>}
        {!hasMore && characters.length > 0 && (
          <p className="text-sm text-muted-foreground">No more characters to load</p>
        )}
      </div>
    </div>
  )
})

CharacterList.displayName = "CharacterList"
