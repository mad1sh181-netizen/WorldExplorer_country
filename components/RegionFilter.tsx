'use client'

import type { Region } from '@/types'

interface RegionFilterProps {
  selected: string
  onChange: (region: Region) => void
}

const REGIONS: Region[] = [
  'All',
  'Africa',
  'Americas',
  'Asia',
  'Europe',
  'Oceania',
]

const LABELS: Record<Region, string> = {
  All: 'Hammasi',
  Africa: 'Afrika',
  Americas: 'Amerika',
  Asia: 'Osiyo',
  Europe: 'Yevropa',
  Oceania: 'Okeaniya',
}

export function RegionFilter({ selected, onChange }: RegionFilterProps) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Region filtri">
      {REGIONS.map((region) => {
        const isActive = selected === region
        return (
          <button
            key={region}
            type="button"
            onClick={() => onChange(region)}
            aria-pressed={isActive}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              isActive
                ? 'bg-primary text-primary-foreground shadow-sm'
                : 'border border-border bg-card text-muted-foreground hover:bg-accent hover:text-accent-foreground'
            }`}
          >
            {LABELS[region]}
          </button>
        )
      })}
    </div>
  )
}
