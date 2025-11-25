"use client"

import { useState, useEffect, useCallback } from "react"
import axios from "axios"
import type { Character, Episode } from "@/lib/types"

interface UseCharacterDetailReturn {
  character: Character | null
  episodes: Episode[]
  isLoading: boolean
  error: string | null
  refetch: () => Promise<void>
}

export function useCharacterDetail(characterId: number): UseCharacterDetailReturn {
  const [character, setCharacter] = useState<Character | null>(null)
  const [episodes, setEpisodes] = useState<Episode[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchCharacterAndEpisodes = useCallback(async () => {
    setIsLoading(true)
    setError(null)

    try {
      // Fetch character details
      const charResponse = await axios.get(`https://rickandmortyapi.com/api/character/${characterId}`)
      const characterData = charResponse.data as Character
      setCharacter(characterData)

      // Fetch first 5 episode details
      if (characterData.episode && characterData.episode.length > 0) {
        const episodeUrls = characterData.episode.slice(0, 5)
        const episodeResponses = await Promise.all(episodeUrls.map((url) => axios.get(url)))
        const episodeData = episodeResponses.map((res) => res.data as Episode)
        setEpisodes(episodeData)
      }
    } catch (err: any) {
      const errorMsg = err.response?.data?.error || err.message || "Failed to fetch character details"
      setError(errorMsg)
      console.error("Character detail fetch error:", err)
    } finally {
      setIsLoading(false)
    }
  }, [characterId])

  useEffect(() => {
    fetchCharacterAndEpisodes()
  }, [fetchCharacterAndEpisodes])

  const refetch = useCallback(async () => {
    await fetchCharacterAndEpisodes()
  }, [fetchCharacterAndEpisodes])

  return {
    character,
    episodes,
    isLoading,
    error,
    refetch,
  }
}
