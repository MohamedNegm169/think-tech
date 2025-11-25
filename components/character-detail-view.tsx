"use client"

import React from "react"
import Link from "next/link"
import type { Character, Episode } from "@/lib/types"

interface CharacterDetailViewProps {
  character: Character
  episodes: Episode[]
}

export const CharacterDetailView = React.memo(function CharacterDetailView({
  character,
  episodes,
}: CharacterDetailViewProps) {
  const statusColor =
    {
      Alive: "#10b981",
      Dead: "#ef4444",
      unknown: "#6b7280",
    }[character.status] || "#6b7280"

  return (
    <div className="space-y-6">
      {/* Header with back button */}
      <div className="flex items-center gap-2">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-3 py-2 text-sm font-medium border border-input rounded-md bg-background text-foreground hover:bg-muted focus:outline-none focus:ring-2 focus:ring-ring"
          aria-label="Back to character list"
        >
          ← Back
        </Link>
      </div>

      {/* Character Info Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Image */}
        <div className="md:col-span-1">
          <div className="relative rounded-lg overflow-hidden bg-muted aspect-square">
            <img
              src={character.image || "/placeholder.svg"}
              alt={character.name}
              className="w-full h-full object-cover"
            />
            <div
              className="absolute bottom-4 right-4 w-4 h-4 rounded-full border-2 border-white shadow-lg"
              style={{ backgroundColor: statusColor }}
              title={character.status}
              aria-label={`Status: ${character.status}`}
            />
          </div>
        </div>

        {/* Details */}
        <div className="md:col-span-2 space-y-4">
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-2">{character.name}</h1>
            <p className="text-sm text-muted-foreground">{character.type || "N/A"}</p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-card border border-border rounded-lg p-4">
              <p className="text-xs text-muted-foreground mb-1">Status</p>
              <p className="font-semibold text-card-foreground">{character.status}</p>
            </div>
            <div className="bg-card border border-border rounded-lg p-4">
              <p className="text-xs text-muted-foreground mb-1">Gender</p>
              <p className="font-semibold text-card-foreground">{character.gender}</p>
            </div>
            <div className="bg-card border border-border rounded-lg p-4">
              <p className="text-xs text-muted-foreground mb-1">Species</p>
              <p className="font-semibold text-card-foreground">{character.species}</p>
            </div>
            <div className="bg-card border border-border rounded-lg p-4">
              <p className="text-xs text-muted-foreground mb-1">Episodes</p>
              <p className="font-semibold text-card-foreground">{character.episode.length}</p>
            </div>
          </div>

          {/* Origin and Location */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-card border border-border rounded-lg p-4">
              <p className="text-xs text-muted-foreground mb-2 font-medium">Origin</p>
              <p className="text-sm text-card-foreground break-words">{character.origin.name}</p>
            </div>
            <div className="bg-card border border-border rounded-lg p-4">
              <p className="text-xs text-muted-foreground mb-2 font-medium">Last Location</p>
              <p className="text-sm text-card-foreground break-words">{character.location.name}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Episodes Section */}
      {episodes.length > 0 && (
        <div className="bg-card border border-border rounded-lg p-6">
          <h2 className="text-2xl font-bold text-card-foreground mb-4">First Appearances ({episodes.length})</h2>
          <div className="space-y-3">
            {episodes.map((episode) => (
              <div
                key={episode.id}
                className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 p-3 bg-background border border-border rounded-md"
              >
                <div className="min-w-0">
                  <p className="font-medium text-foreground truncate">{episode.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {episode.episode} • {episode.air_date}
                  </p>
                </div>
                <span className="px-3 py-1 text-xs font-semibold bg-primary text-primary-foreground rounded-full whitespace-nowrap">
                  {episode.episode}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
})

CharacterDetailView.displayName = "CharacterDetailView"
