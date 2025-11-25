"use client"

import React, { useState, useCallback } from "react"
import { useDebounce } from "../hooks/useDebounce"
import type { CharacterFilters, SortOrder } from "../lib/types"
import "./CharacterFilters.css"

interface CharacterFiltersProps {
  filters: CharacterFilters
  sortOrder: SortOrder
  onFiltersChange: (filters: Partial<CharacterFilters>) => void
  onSortChange: (order: SortOrder) => void
  isLoading?: boolean
}

const statuses = ["alive", "dead", "unknown"]
const species = ["Human", "Alien", "Humanoid", "Poopybutthole", "Mythological Creature"]

export default React.memo(function CharacterFilters({
  filters,
  sortOrder,
  onFiltersChange,
  onSortChange,
  isLoading,
}: CharacterFiltersProps) {
  const [searchInput, setSearchInput] = useState(filters.name || "")
  const debouncedSearch = useDebounce(searchInput, 300)

  const handleSearchChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchInput(e.target.value)
  }, [])

  const handleStatusChange = useCallback(
    (e: React.ChangeEvent<HTMLSelectElement>) => {
      const value = e.target.value as "alive" | "dead" | "unknown" | ""
      onFiltersChange({ status: value || undefined })
    },
    [onFiltersChange],
  )

  const handleSpeciesChange = useCallback(
    (e: React.ChangeEvent<HTMLSelectElement>) => {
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

  React.useEffect(() => {
    if (debouncedSearch !== filters.name) {
      onFiltersChange({ name: debouncedSearch || undefined })
    }
  }, [debouncedSearch, filters.name, onFiltersChange])

  return (
    <div className="filters-container">
      <div className="filters-grid">
        <div className="filter-group">
          <label htmlFor="search" className="filter-label">
            Search by name
          </label>
          <input
            id="search"
            type="text"
            placeholder="Search characters..."
            value={searchInput}
            onChange={handleSearchChange}
            disabled={isLoading}
            className="filter-input"
            aria-label="Search characters by name"
          />
        </div>

        <div className="filter-group">
          <label htmlFor="status" className="filter-label">
            Status
          </label>
          <select
            id="status"
            value={filters.status || ""}
            onChange={handleStatusChange}
            disabled={isLoading}
            className="filter-select"
            aria-label="Filter by status"
          >
            <option value="">All Statuses</option>
            {statuses.map((s) => (
              <option key={s} value={s}>
                {s.charAt(0).toUpperCase() + s.slice(1)}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="species" className="filter-label">
            Species
          </label>
          <select
            id="species"
            value={filters.species || ""}
            onChange={handleSpeciesChange}
            disabled={isLoading}
            className="filter-select"
            aria-label="Filter by species"
          >
            <option value="">All Species</option>
            {species.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="sort" className="filter-label">
            Sort
          </label>
          <select
            id="sort"
            value={sortOrder}
            onChange={handleSortChange}
            disabled={isLoading}
            className="filter-select"
            aria-label="Sort by name"
          >
            <option value="asc">A → Z</option>
            <option value="desc">Z → A</option>
          </select>
        </div>
      </div>
    </div>
  )
})
