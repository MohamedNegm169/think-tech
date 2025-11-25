"use client"

import { useCallback } from "react"
import { useLocalStorage } from "./useLocalStorage"
import type { Character } from "../lib/types"

const MAX_RECENT = 5

export function useRecentlyViewed() {
  const [recentlyViewed, setRecentlyViewed] = useLocalStorage<Character[]>("recentlyViewed", [])

  const addRecentCharacter = useCallback(
    (character: Character) => {
      setRecentlyViewed((prev) => {
        const filtered = prev.filter((c) => c.id !== character.id)
        return [character, ...filtered].slice(0, MAX_RECENT)
      })
    },
    [setRecentlyViewed],
  )

  const clearRecentlyViewed = useCallback(() => {
    setRecentlyViewed([])
  }, [setRecentlyViewed])

  return {
    recentlyViewed,
    addRecentCharacter,
    clearRecentlyViewed,
  }
}
