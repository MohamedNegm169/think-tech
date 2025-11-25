"use client"

import React, { useEffect, useState } from "react"
import Link from "next/link"
import type { Character } from "@/lib/types"

interface RecentlyViewedProps {
  currentCharacterId?: number
  onCharacterClick?: (character: Character) => void
}

const RECENT_VIEW_STORAGE_KEY = "recent_characters"
const MAX_RECENT = 5

export const RecentlyViewed = React.memo(function RecentlyViewed({
  currentCharacterId,
  onCharacterClick,
}: RecentlyViewedProps) {
  const [recentCharacters, setRecentCharacters] = useState<Character[]>([])
  const [isLoading, setIsLoading] = useState(true)

  // Load recently viewed from localStorage
  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(RECENT_VIEW_STORAGE_KEY)
      if (stored) {
        const characters = JSON.parse(stored) as Character[]
        // Filter out current character
        const filtered = characters.filter((c) => !currentCharacterId || c.id !== currentCharacterId)
        setRecentCharacters(filtered)
      }
    } catch (error) {
      console.error("Failed to load recently viewed:", error)
    } finally {
      setIsLoading(false)
    }
  }, [currentCharacterId])

  // Export function to add character to recently viewed
  const addRecentCharacter = React.useCallback((character: Character) => {
    try {
      setRecentCharacters((prev) => {
        const filtered = prev.filter((c) => c.id !== character.id)
        const updated = [character, ...filtered].slice(0, MAX_RECENT)
        window.localStorage.setItem(RECENT_VIEW_STORAGE_KEY, JSON.stringify(updated))
        return updated
      })
    } catch (error) {
      console.error("Failed to save recently viewed:", error)
    }
  }, [])

  // Expose addRecentCharacter via window for use in detail page
  useEffect(() => {
    ;(window as any).__addRecentCharacter = addRecentCharacter
  }, [addRecentCharacter])

  if (isLoading || recentCharacters.length === 0) {
    return null
  }

  return (
    <div className="bg-card border border-border rounded-lg p-4">
      <h3 className="font-semibold text-card-foreground mb-4">Recently Viewed</h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
        {recentCharacters.map((character) => (
          <Link
            key={character.id}
            href={`/character/${character.id}`}
            onClick={() => onCharacterClick?.(character)}
            className="flex flex-col items-center gap-2 p-2 rounded-lg hover:bg-muted transition-colors"
          >
            <div className="w-12 h-12 rounded-full overflow-hidden bg-muted">
              <img
                src={character.image || "/placeholder.svg"}
                alt={character.name}
                className="w-full h-full object-cover"
              />
            </div>
            <p className="text-xs text-center text-muted-foreground truncate line-clamp-2">{character.name}</p>
          </Link>
        ))}
      </div>
    </div>
  )
})

RecentlyViewed.displayName = "RecentlyViewed"

export function useRecentlyViewed() {
  return {
    addRecentCharacter: (character: Character) => {
      try {
        const stored = window.localStorage.getItem(RECENT_VIEW_STORAGE_KEY)
        const characters = stored ? (JSON.parse(stored) as Character[]) : []
        const filtered = characters.filter((c) => c.id !== character.id)
        const updated = [character, ...filtered].slice(0, MAX_RECENT)
        window.localStorage.setItem(RECENT_VIEW_STORAGE_KEY, JSON.stringify(updated))
      } catch (error) {
        console.error("Failed to save recently viewed:", error)
      }
    },
  }
}
