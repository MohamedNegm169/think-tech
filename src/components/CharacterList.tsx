"use client"

import React, { useEffect, useRef, useCallback } from "react"
import { CharacterCard } from "./CharacterCard"
import type { Character } from "../lib/types"
import "./CharacterList.css"

interface CharacterListProps {
  characters: Character[]
  isLoading?: boolean
  hasMore?: boolean
  onLoadMore?: () => void
  totalCount?: number
}

export const CharacterList = React.memo(function CharacterList({
  characters,
  isLoading,
  hasMore,
  onLoadMore,
}: CharacterListProps) {
  const sentinelRef = useRef<HTMLDivElement>(null)

  const handleCardClick = useCallback((character: Character) => {
    console.log("Character clicked:", character.name)
  }, [])

  useEffect(() => {
    if (!sentinelRef.current || !hasMore || isLoading) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && onLoadMore) {
          onLoadMore()
        }
      },
      { rootMargin: "100px" },
    )

    observer.observe(sentinelRef.current)
    return () => observer.disconnect()
  }, [hasMore, isLoading, onLoadMore])

  if (characters.length === 0) {
    return <div className="no-results">No characters found. Try adjusting your filters.</div>
  }

  return (
    <>
      <div className="character-grid">
        {characters.map((character) => (
          <CharacterCard key={character.id} character={character} onClick={() => handleCardClick(character)} />
        ))}
      </div>
      {hasMore && <div ref={sentinelRef} className="load-more-sentinel" />}
    </>
  )
})
