'use client'

import { useCallback, useEffect, useState } from 'react'

const STORAGE_KEY = 'world-explorer-favorites'

// localStorage yordamida sevimli davlatlarni boshqarish
export function useFavorites() {
  const [favorites, setFavorites] = useState<string[]>([])
  const [isLoaded, setIsLoaded] = useState(false)

  // Sahifa yuklanganda localStorage'dan o'qish
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        setFavorites(JSON.parse(stored))
      }
    } catch (error) {
      console.log('[v0] useFavorites read error:', error)
    } finally {
      setIsLoaded(true)
    }
  }, [])

  // favorites o'zgarganda localStorage'ga saqlash
  useEffect(() => {
    if (!isLoaded) return
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites))
    } catch (error) {
      console.log('[v0] useFavorites write error:', error)
    }
  }, [favorites, isLoaded])

  const toggleFavorite = useCallback((cca3: string) => {
    setFavorites((prev) =>
      prev.includes(cca3)
        ? prev.filter((code) => code !== cca3)
        : [...prev, cca3],
    )
  }, [])

  const isFavorite = useCallback(
    (cca3: string) => favorites.includes(cca3),
    [favorites],
  )

  const clearFavorites = useCallback(() => setFavorites([]), [])

  return { favorites, toggleFavorite, isFavorite, clearFavorites, isLoaded }
}
