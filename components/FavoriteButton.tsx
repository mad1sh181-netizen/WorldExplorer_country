'use client'

import { Heart } from 'lucide-react'
import { useFavorites } from '@/hooks/useFavorites'

interface FavoriteButtonProps {
  cca3: string
  countryName: string
}

export function FavoriteButton({ cca3, countryName }: FavoriteButtonProps) {
  const { isFavorite, toggleFavorite, isLoaded } = useFavorites()
  const active = isFavorite(cca3)

  return (
    <button
      type="button"
      onClick={() => toggleFavorite(cca3)}
      aria-pressed={active}
      aria-label={
        active
          ? `${countryName}ni sevimlilardan olib tashlash`
          : `${countryName}ni sevimlilarga qo'shish`
      }
      className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium transition-all duration-200 ${
        active
          ? 'border-destructive/30 bg-destructive/10 text-destructive'
          : 'border-border bg-card text-card-foreground hover:bg-accent hover:text-accent-foreground'
      }`}
    >
      <Heart
        className={`h-4 w-4 transition-transform duration-200 ${
          active ? 'scale-110 fill-current' : ''
        }`}
      />
      {!isLoaded
        ? 'Sevimlilar'
        : active
          ? 'Sevimlida'
          : "Sevimlilarga qo'shish"}
    </button>
  )
}
