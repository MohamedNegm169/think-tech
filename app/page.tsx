"use client"

import { useState, useCallback, useMemo } from "react"
import { useCharacters } from "@/hooks/use-characters"
import { useRecentlyViewed } from "@/components/recently-viewed"
import CharacterFiltersComponent from "@/components/character-filters"
import { CharacterList } from "@/components/character-list"
import { RefreshTimer } from "@/components/refresh-timer"
import { ErrorAlert } from "@/components/error-alert"
import { RecentlyViewed } from "@/components/recently-viewed"
import { ErrorBoundary } from "@/components/error-boundary"
import { CharacterSkeleton } from "@/components/character-skeleton"

export default function Home() {
  const {
    characters,
    isLoading,
    error,
    totalPages,
    currentPage,
    hasMore,
    filters,
    sortOrder,
    setFilters,
    setSortOrder,
    loadMore,
    refetch,
  } = useCharacters({ initialPage: 1, pageSize: 20 })

  const { addRecentCharacter } = useRecentlyViewed()
  const [dismissedError, setDismissedError] = useState(false)

  // Memoize filter handlers to prevent unnecessary re-renders
  const handleFilterChange = useCallback(
    (newFilters: any) => {
      setDismissedError(false)
      setFilters(newFilters)
    },
    [setFilters],
  )

  const handleSortChange = useCallback(
    (order: any) => {
      setSortOrder(order)
    },
    [setSortOrder],
  )

  const handleRefresh = useCallback(() => {
    setDismissedError(false)
    refetch()
  }, [refetch])

  const handleLoadMore = useCallback(async () => {
    await loadMore()
  }, [loadMore])

  // Memoize computed values
  const displayError = useMemo(() => (dismissedError ? null : error), [error, dismissedError])

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-background text-foreground">
        {/* Header */}
        <header className="bg-card border-b border-border sticky top-0 z-10 shadow-sm">
          <div className="container mx-auto px-4 py-6">
            <h1 className="text-4xl font-bold text-balance text-foreground">Character Explorer</h1>
            <p className="text-muted-foreground mt-2">Discover characters from The Rick and Morty Universe</p>
          </div>
        </header>

        {/* Main Content */}
        <main className="container mx-auto px-4 py-8 space-y-6">
          {/* Error Alert */}
          {displayError && (
            <ErrorAlert error={displayError} onDismiss={() => setDismissedError(true)} onRetry={handleRefresh} />
          )}

          {/* Filters Section */}
          <section aria-label="Filter and search characters">
            <CharacterFiltersComponent
              filters={filters}
              sortOrder={sortOrder}
              onFiltersChange={handleFilterChange}
              onSortChange={handleSortChange}
              isLoading={isLoading && characters.length === 0}
            />
          </section>

          {/* Refresh Timer */}
          <section aria-label="Auto-refresh controls">
            <RefreshTimer
              onRefresh={handleRefresh}
              initialSeconds={30}
              isLoading={isLoading && characters.length === 0}
            />
          </section>

          {/* Recently Viewed */}
          {characters.length > 0 && (
            <section aria-label="Recently viewed characters">
              <RecentlyViewed />
            </section>
          )}

          {/* Character List */}
          <section aria-label="Character list">
            {characters.length === 0 && isLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 auto-rows-max">
                <CharacterSkeleton count={8} />
              </div>
            ) : (
              <CharacterList
                characters={characters}
                isLoading={isLoading}
                hasMore={hasMore}
                onLoadMore={handleLoadMore}
                totalCount={totalPages && characters.length > 0 ? totalPages * 20 : undefined}
              />
            )}
          </section>

          {/* Loading State */}
          {isLoading && characters.length > 0 && (
            <div className="flex justify-center py-8">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-primary rounded-full animate-bounce" />
                <p className="text-muted-foreground">Loading more characters...</p>
              </div>
            </div>
          )}

          {/* Info Footer */}
          {characters.length > 0 && (
            <footer className="text-center text-sm text-muted-foreground pt-4 border-t border-border">
              <p>
                Showing {characters.length} character{characters.length !== 1 ? "s" : ""}{" "}
                {hasMore && "• Scroll to load more"}
              </p>
            </footer>
          )}
        </main>
      </div>
    </ErrorBoundary>
  )
}
