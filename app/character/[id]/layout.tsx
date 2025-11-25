import type React from "react"
import { Suspense } from "react"

export default function CharacterLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <Suspense fallback={<div className="container mx-auto px-4 py-8">Loading...</div>}>{children}</Suspense>
}
