"use client"

import { useState, useCallback, useMemo } from "react"
import { useCharacters } from "./hooks/useCharacters"
import { useRecentlyViewed } from "./hooks/useRecentlyViewed"
import CharacterFilters from "./components/CharacterFilters"
import { CharacterList } from "./components/CharacterList"
import { RefreshTimer } from "./components/RefreshTimer"
import { ErrorAlert } from "./components/ErrorAlert"
import { RecentlyViewed } from "./components/RecentlyViewed"
import { ErrorBoundary } from "./components/ErrorBoundary"
import { CharacterSkeleton } from "./components/CharacterSkeleton"
import "./App.css"

export default function App() {
  const {
    characters,
    isLoading,
    error,
    hasMore,
    filters,
    sortOrder,
    setFilters,
    setSortOrder,
    loadMore,
    refetch,
  } = useCharacters({ initialPage: 1, pageSize: 20 })

  const { recentlyViewed } = useRecentlyViewed()
  const [dismissedError, setDismissedError] = useState(false)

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

  const displayError = useMemo(() => (dismissedError ? null : error), [error, dismissedError])

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-background text-foreground">
        <header className="bg-card border-b border-border sticky top-0 z-10 shadow-sm">
          <div className="container mx-auto px-4 py-6">
            <h1 className="text-4xl font-bold text-balance text-foreground">Character Explorer</h1>
            <p className="text-muted-foreground mt-2">Discover characters from The Rick and Morty Universe</p>
          </div>
        </header>

        <main className="container mx-auto px-4 py-8 space-y-6">
          {displayError && (
            <ErrorAlert error={displayError} onDismiss={() => setDismissedError(true)} onRetry={handleRefresh} />
          )}

          <section aria-label="Filter and search characters">
            <CharacterFilters
              filters={filters}
              sortOrder={sortOrder}
              onFiltersChange={handleFilterChange}
              onSortChange={handleSortChange}
              isLoading={isLoading && characters.length === 0}
            />
          </section>

          <section aria-label="Auto-refresh controls">
            <RefreshTimer
              onRefresh={handleRefresh}
              initialSeconds={30}
              isLoading={isLoading && characters.length === 0}
            />
          </section>

          {characters.length > 0 && (
            <section aria-label="Recently viewed characters">
              <RecentlyViewed characters={recentlyViewed} />
            </section>
          )}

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
              />
            )}
          </section>

          {isLoading && characters.length > 0 && (
            <div className="flex justify-center py-8">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-primary rounded-full animate-bounce" />
                <p className="text-muted-foreground">Loading more characters...</p>
              </div>
            </div>
          )}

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
