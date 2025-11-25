"use client"

import React, { useCallback } from "react"
import type { CharacterFilters, SortOrder } from "@/lib/types"
import { useDebounce } from "@/hooks/use-debounce"

interface CharacterFiltersProps {
  filters: CharacterFilters
  sortOrder: SortOrder
  onFiltersChange: (filters: Partial<CharacterFilters>) => void
  onSortChange: (order: SortOrder) => void
  isLoading: boolean
}

const CharacterFiltersComponent = React.memo(function CharacterFiltersComponent({
  filters,
  sortOrder,
  onFiltersChange,
  onSortChange,
  isLoading,
}: CharacterFiltersProps) {
  const [searchInput, setSearchInput] = React.useState(filters.name || "")
  const debouncedSearch = useDebounce(searchInput, 300)

  React.useEffect(() => {
    onFiltersChange({ name: debouncedSearch || undefined })
  }, [debouncedSearch, onFiltersChange])

  const handleStatusChange = useCallback(
    (e: React.ChangeEvent<HTMLSelectElement>) => {
      const value = e.target.value as "alive" | "dead" | "unknown" | undefined
      onFiltersChange({ status: value || undefined })
    },
    [onFiltersChange],
  )

  const handleSpeciesChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value
      onFiltersChange({ species: value || undefined })
    },
    [onFiltersChange],
  )

  const handleSortChange = useCallback(
    (e: React.ChangeEvent<HTMLSelectElement>) => {
      onSortChange(e.target.value as SortOrder)
    },
    [onSortChange],
  )

  return (
    <div className="bg-card border border-border rounded-lg p-4 space-y-4">
      <div className="space-y-2">
        <label htmlFor="search" className="text-sm font-medium text-card-foreground">
          Search by Name
        </label>
        <input
          id="search"
          type="text"
          placeholder="e.g., Rick, Morty..."
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          disabled={isLoading}
          aria-label="Search characters by name"
          className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring disabled:opacity-50"
        />
        <p className="text-xs text-muted-foreground">Searches as you type (300ms debounce)</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label htmlFor="status" className="text-sm font-medium text-card-foreground">
            Status
          </label>
          <select
            id="status"
            value={filters.status || ""}
            onChange={handleStatusChange}
            disabled={isLoading}
            aria-label="Filter by character status"
            className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring disabled:opacity-50"
          >
            <option value="">All Statuses</option>
            <option value="alive">Alive</option>
            <option value="dead">Dead</option>
            <option value="unknown">Unknown</option>
          </select>
        </div>

        <div className="space-y-2">
          <label htmlFor="species" className="text-sm font-medium text-card-foreground">
            Species
          </label>
          <input
            id="species"
            type="text"
            placeholder="e.g., Human, Alien..."
            value={filters.species || ""}
            onChange={handleSpeciesChange}
            disabled={isLoading}
            aria-label="Filter by character species"
            className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring disabled:opacity-50"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="sort" className="text-sm font-medium text-card-foreground">
          Sort Order
        </label>
        <select
          id="sort"
          value={sortOrder}
          onChange={handleSortChange}
          disabled={isLoading}
          aria-label="Sort characters alphabetically"
          className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring disabled:opacity-50"
        >
          <option value="asc">A → Z</option>
          <option value="desc">Z → A</option>
        </select>
      </div>
    </div>
  )
})

CharacterFiltersComponent.displayName = "CharacterFilters"

export default CharacterFiltersComponent
