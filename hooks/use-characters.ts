"use client"

import { useState, useCallback, useEffect, useRef } from "react"
import axios from "axios"
import type { Character, PaginatedResponse, CharacterFilters, SortOrder } from "@/lib/types"

interface UseCharactersOptions {
  initialPage?: number
  pageSize?: number
  retryAttempts?: number
  retryDelay?: number
}

interface UseCharactersReturn {
  characters: Character[]
  isLoading: boolean
  error: string | null
  totalPages: number
  currentPage: number
  hasMore: boolean
  filters: CharacterFilters
  sortOrder: SortOrder
  setFilters: (filters: Partial<CharacterFilters>) => void
  setSortOrder: (order: SortOrder) => void
  loadMore: () => Promise<void>
  reset: () => void
  refetch: () => Promise<void>
}

export function useCharacters(options: UseCharactersOptions = {}): UseCharactersReturn {
  const { initialPage = 1, pageSize = 20, retryAttempts = 3, retryDelay = 1000 } = options

  const [characters, setCharacters] = useState<Character[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [totalPages, setTotalPages] = useState(0)
  const [currentPage, setCurrentPage] = useState(initialPage)
  const [filters, setFiltersState] = useState<CharacterFilters>({})
  const [sortOrder, setSortOrderState] = useState<SortOrder>("asc")

  // Ref to track abort controller for request cancellation
  const abortControllerRef = useRef<AbortController | null>(null)

  // Exponential backoff retry logic
  const fetchWithRetry = useCallback(
    async (url: string, attempt = 1): Promise<PaginatedResponse<Character>> => {
      try {
        const response = await axios.get(url)
        return response.data
      } catch (err: any) {
        if (attempt < retryAttempts && err.response?.status >= 500) {
          const delay = retryDelay * Math.pow(2, attempt - 1)
          await new Promise((resolve) => setTimeout(resolve, delay))
          return fetchWithRetry(url, attempt + 1)
        }
        throw err
      }
    },
    [retryAttempts, retryDelay],
  )

  // Build query string from filters
  const buildQueryString = useCallback((page: number, filtersObj: CharacterFilters) => {
    const params = new URLSearchParams()
    params.append("page", String(page))
    if (filtersObj.name) params.append("name", filtersObj.name)
    if (filtersObj.status) params.append("status", filtersObj.status)
    if (filtersObj.species) params.append("species", filtersObj.species)
    return `/character?${params.toString()}`
  }, [])

  // Fetch characters from API
  const fetchCharacters = useCallback(
    async (page: number, isLoadMore = false) => {
      // Cancel previous request if still pending
      if (abortControllerRef.current) {
        abortControllerRef.current.abort()
      }
      abortControllerRef.current = new AbortController()

      setIsLoading(true)
      setError(null)

      try {
        const queryString = buildQueryString(page, filters)
        const data = await fetchWithRetry(`https://rickandmortyapi.com/api${queryString}`)

        setTotalPages(data.info.pages)

        // Sort results by name
        const sortedResults = [...data.results].sort((a, b) => {
          const comparison = a.name.localeCompare(b.name)
          return sortOrder === "asc" ? comparison : -comparison
        })

        if (isLoadMore) {
          // Accumulated list: add new results to existing
          setCharacters((prev) => [...prev, ...sortedResults])
        } else {
          // Reset list for new search/filter
          setCharacters(sortedResults)
        }

        setCurrentPage(page)
      } catch (err: any) {
        const errorMsg = err.response?.data?.error || err.message || "Failed to fetch characters. Please try again."
        setError(errorMsg)
        console.error("Fetch error:", err)
      } finally {
        setIsLoading(false)
      }
    },
    [filters, sortOrder, buildQueryString, fetchWithRetry],
  )

  // Load more characters (pagination)
  const loadMore = useCallback(async () => {
    if (!isLoading && currentPage < totalPages) {
      await fetchCharacters(currentPage + 1, true)
    }
  }, [fetchCharacters, isLoading, currentPage, totalPages])

  // Update filters and reset to page 1
  const setFilters = useCallback((newFilters: Partial<CharacterFilters>) => {
    setFiltersState((prev) => ({
      ...prev,
      ...newFilters,
      page: 1, // Reset page when filters change
    }))
    setCharacters([]) // Clear existing results
    setCurrentPage(1)
  }, [])

  // Update sort order
  const setSortOrder = useCallback((order: SortOrder) => {
    setSortOrderState(order)
  }, [])

  // Reset to initial state
  const reset = useCallback(() => {
    setCharacters([])
    setCurrentPage(initialPage)
    setFiltersState({})
    setSortOrderState("asc")
    setError(null)
  }, [initialPage])

  // Refetch current page
  const refetch = useCallback(() => {
    fetchCharacters(currentPage, false)
  }, [fetchCharacters, currentPage])

  // Initial fetch when filters change
  useEffect(() => {
    fetchCharacters(1, false)
  }, [filters, sortOrder, fetchCharacters])

  return {
    characters,
    isLoading,
    error,
    totalPages,
    currentPage,
    hasMore: currentPage < totalPages,
    filters,
    sortOrder,
    setFilters,
    setSortOrder,
    loadMore,
    reset,
    refetch,
  }
}
