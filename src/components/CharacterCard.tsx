"use client"

import React from "react"
import type { Character } from "../lib/types"
import "./CharacterCard.css"

interface CharacterCardProps {
  character: Character
  onClick: () => void
}

function getStatusColor(status: string): string {
  const statusMap: Record<string, string> = {
    Alive: "#52b788",
    Dead: "#d62828",
    unknown: "#a0a0a0",
  }
  return statusMap[status] || "#a0a0a0"
}

export const CharacterCard = React.memo(function CharacterCard({ character, onClick }: CharacterCardProps) {
  return (
    <div
      className="character-card"
      onClick={onClick}
      role="button"
      tabIndex={0}
      aria-label={`View details for ${character.name}`}
    >
      <div className="character-image-container">
        <img
          src={character.image || "/placeholder.svg"}
          alt={character.name}
          className="character-image"
          loading="lazy"
        />
        <div
          className="status-indicator"
          style={{ backgroundColor: getStatusColor(character.status) }}
          title={character.status}
          aria-label={`Status: ${character.status}`}
        />
      </div>
      <div className="character-info">
        <h3 className="character-name">{character.name}</h3>
        <p className="character-meta">
          <span>{character.species}</span>
          {character.type && <span> • {character.type}</span>}
        </p>
        <p className="character-location">{character.location.name}</p>
      </div>
    </div>
  )
})
