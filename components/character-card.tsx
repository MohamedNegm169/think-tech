"use client"

import React from "react"
import Link from "next/link"
import type { Character } from "@/lib/types"

interface CharacterCardProps {
  character: Character
}

// Memoized to prevent unnecessary re-renders when list updates
export const CharacterCard = React.memo(function CharacterCard({ character }: CharacterCardProps) {
  const statusColor =
    {
      Alive: "#10b981",
      Dead: "#ef4444",
      unknown: "#6b7280",
    }[character.status] || "#6b7280"

  return (
    <Link href={`/character/${character.id}`}>
      <div className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-shadow cursor-pointer h-full">
        <div className="relative w-full h-48 bg-muted">
          <img
            src={character.image || "/placeholder.svg"}
            alt={character.name}
            className="w-full h-full object-cover"
            loading="lazy"
          />
          <div
            className="absolute top-2 right-2 w-3 h-3 rounded-full"
            style={{ backgroundColor: statusColor }}
            title={character.status}
            aria-label={`Status: ${character.status}`}
          />
        </div>
        <div className="p-4">
          <h3 className="font-semibold text-card-foreground truncate mb-1">{character.name}</h3>
          <p className="text-sm text-muted-foreground mb-2">{character.species}</p>
          <p className="text-xs text-muted-foreground line-clamp-2">{character.location.name}</p>
        </div>
      </div>
    </Link>
  )
})

CharacterCard.displayName = "CharacterCard"
