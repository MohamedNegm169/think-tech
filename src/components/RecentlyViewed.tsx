"use client"

import React from "react"
import { CharacterCard } from "./CharacterCard"
import type { Character } from "../lib/types"
import "./RecentlyViewed.css"

interface RecentlyViewedProps {
  characters: Character[]
}

export const RecentlyViewed = React.memo(function RecentlyViewed({ characters }: RecentlyViewedProps) {
  if (characters.length === 0) {
    return null
  }

  return (
    <div className="recently-viewed-container">
      <h2 className="recently-viewed-title">Recently Viewed</h2>
      <div className="recently-viewed-grid">
        {characters.map((character) => (
          <CharacterCard key={character.id} character={character} onClick={() => {}} />
        ))}
      </div>
    </div>
  )
})
