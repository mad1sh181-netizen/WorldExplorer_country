'use client'

import { useMemo } from 'react'
import { Heart, Trash2 } from 'lucide-react'
import type { Country } from '@/types'
import { useFavorites } from '@/hooks/useFavorites'
import { CountryCard } from '@/components/CountryCard'
import { Loading } from '@/components/Loading'

interface FavoritesClientProps {
  allCountries: Country[]
}

export function FavoritesClient({ allCountries }: FavoritesClientProps) {
  const { favorites, clearFavorites, isLoaded } = useFavorites()

  // Sevimli kodlarga mos davlatlarni mahalliy ma'lumotlardan filtrlash
  const countries = useMemo(() => {
    const set = new Set(favorites)
    return allCountries
      .filter((c) => set.has(c.cca3))
      .sort((a, b) => a.name.common.localeCompare(b.name.common))
  }, [favorites, allCountries])

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-col gap-2">
          <h1 className="flex items-center gap-2 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            <Heart className="h-7 w-7 text-destructive" />
            Sevimli Davlatlar
          </h1>
          <p className="text-muted-foreground">
            Siz saqlagan davlatlar bu yerda koʻrinadi.
          </p>
        </div>
        {isLoaded && favorites.length > 0 && (
          <button
            type="button"
            onClick={clearFavorites}
            className="inline-flex items-center gap-2 rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-2 text-sm font-medium text-destructive transition-colors hover:bg-destructive/20"
          >
            <Trash2 className="h-4 w-4" />
            Hammasini tozalash
          </button>
        )}
      </div>

      {!isLoaded ? (
        <Loading count={4} />
      ) : countries.length === 0 ? (
        <div className="flex flex-col items-center gap-3 py-20 text-center">
          <Heart className="h-12 w-12 text-muted-foreground" />
          <p className="text-lg font-medium text-foreground">
            Hali sevimli davlat qoʻshilmagan
          </p>
          <p className="max-w-md text-sm text-muted-foreground">
            Davlat sahifasiga kiring va yurak tugmasini bosib, uni shu yerga
            qoʻshing.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {countries.map((country) => (
            <CountryCard key={country.cca3} country={country} />
          ))}
        </div>
      )}
    </div>
  )
}
