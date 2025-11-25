"use client"
import { useEffect } from "react"
import { useParams } from "next/navigation"
import { useCharacterDetail } from "@/hooks/use-character-detail"
import { useRecentlyViewed } from "@/components/recently-viewed"
import { CharacterDetailView } from "@/components/character-detail-view"
import { ErrorBoundary } from "@/components/error-boundary"

export default function CharacterDetailPage() {
  const params = useParams()
  const characterId = Number.parseInt(params.id as string, 10)
  const { character, episodes, isLoading, error } = useCharacterDetail(characterId)
  const { addRecentCharacter } = useRecentlyViewed()

  useEffect(() => {
    if (character) {
      addRecentCharacter(character)
    }
  }, [character, addRecentCharacter])

  if (isLoading) {
    return (
      <main className="container mx-auto px-4 py-8">
        <div className="space-y-4">
          <div className="h-10 w-20 bg-muted rounded animate-pulse" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="aspect-square bg-muted rounded animate-pulse" />
            <div className="md:col-span-2 space-y-4">
              <div className="h-12 bg-muted rounded animate-pulse" />
              <div className="grid grid-cols-2 gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="h-20 bg-muted rounded animate-pulse" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    )
  }

  if (error || !character) {
    return (
      <main className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-2">Error Loading Character</h1>
          <p className="text-muted-foreground mb-4">{error || "Character not found"}</p>
          <a
            href="/"
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:opacity-90"
          >
            ← Back to List
          </a>
        </div>
      </main>
    )
  }

  return (
    <ErrorBoundary>
      <main className="container mx-auto px-4 py-8">
        <CharacterDetailView character={character} episodes={episodes} />
      </main>
    </ErrorBoundary>
  )
}
