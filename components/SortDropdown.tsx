'use client'

import { ArrowUpDown } from 'lucide-react'
import type { SortOption } from '@/types'

interface SortDropdownProps {
  value: SortOption
  onChange: (value: SortOption) => void
}

const OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'name-asc', label: 'Nomi (A → Z)' },
  { value: 'name-desc', label: 'Nomi (Z → A)' },
  { value: 'population-desc', label: 'Aholi (ko\u02bbpdan kamga)' },
  { value: 'population-asc', label: 'Aholi (kamdan ko\u02bbpga)' },
  { value: 'area-desc', label: 'Maydoni (kattadan kichikka)' },
  { value: 'area-asc', label: 'Maydoni (kichikdan kattaga)' },
]

export function SortDropdown({ value, onChange }: SortDropdownProps) {
  return (
    <div className="relative">
      <ArrowUpDown className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as SortOption)}
        aria-label="Saralash"
        className="h-11 w-full cursor-pointer appearance-none rounded-lg border border-border bg-card pl-10 pr-8 text-sm text-card-foreground shadow-sm outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20 sm:w-64"
      >
        {OPTIONS.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  )
}
