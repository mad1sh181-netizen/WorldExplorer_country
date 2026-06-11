'use client'

import { useMemo, useState } from 'react'
import { Globe } from 'lucide-react'
import type { Country, Region, SortOption } from '@/types'
import { CountryCard } from './CountryCard'
import { SearchBar } from './SearchBar'
import { RegionFilter } from './RegionFilter'
import { SortDropdown } from './SortDropdown'
import { useDebounce } from '@/hooks/useDebounce'

export function CountriesClient({ countries }: { countries: Country[] }) {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedRegion, setSelectedRegion] = useState<Region>('All')
  const [sortBy, setSortBy] = useState<SortOption>('name-asc')

  const debouncedQuery = useDebounce(searchQuery, 300)

  const filteredCountries = useMemo(() => {
    let result = countries

    // 1. Region bo'yicha filter
    if (selectedRegion !== 'All') {
      result = result.filter((c) => c.region === selectedRegion)
    }

    // 2. Search bo'yicha filter
    const query = debouncedQuery.trim().toLowerCase()
    if (query) {
      result = result.filter(
        (c) =>
          c.name.common.toLowerCase().includes(query) ||
          c.name.official.toLowerCase().includes(query) ||
          c.capital?.some((cap) => cap.toLowerCase().includes(query)),
      )
    }

    // 3. Sort
    const sorted = [...result]
    switch (sortBy) {
      case 'name-asc':
        sorted.sort((a, b) => a.name.common.localeCompare(b.name.common))
        break
      case 'name-desc':
        sorted.sort((a, b) => b.name.common.localeCompare(a.name.common))
        break
      case 'population-desc':
        sorted.sort((a, b) => b.population - a.population)
        break
      case 'population-asc':
        sorted.sort((a, b) => a.population - b.population)
        break
      case 'area-desc':
        sorted.sort((a, b) => (b.area ?? 0) - (a.area ?? 0))
        break
      case 'area-asc':
        sorted.sort((a, b) => (a.area ?? 0) - (b.area ?? 0))
        break
    }

    return sorted
  }, [countries, selectedRegion, debouncedQuery, sortBy])

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-4 sm:flex-row">
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
          <SortDropdown value={sortBy} onChange={setSortBy} />
        </div>
        <RegionFilter selected={selectedRegion} onChange={setSelectedRegion} />
      </div>

      <p className="text-sm text-muted-foreground">
        <span className="font-semibold text-foreground">
          {filteredCountries.length}
        </span>{' '}
        ta davlat topildi
      </p>

      {filteredCountries.length === 0 ? (
        <div className="flex flex-col items-center gap-3 py-20 text-center">
          <Globe className="h-12 w-12 text-muted-foreground" />
          <p className="text-lg font-medium text-foreground">
            Davlat topilmadi
          </p>
          <p className="text-sm text-muted-foreground">
            Boshqa qidiruv yoki region bilan urinib ko&apos;ring.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredCountries.map((country) => (
            <CountryCard key={country.cca3} country={country} />
          ))}
        </div>
      )}
    </div>
  )
}
