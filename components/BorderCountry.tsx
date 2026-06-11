import Link from 'next/link'

interface BorderCountryProps {
  code: string
  name?: string
}

// Chegaradosh davlat uchun link badge
export function BorderCountry({ code, name }: BorderCountryProps) {
  return (
    <Link
      href={`/country/${code}`}
      className="inline-flex items-center rounded-md border border-border bg-card px-3 py-1.5 text-sm font-medium text-card-foreground shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground"
    >
      {name ?? code}
    </Link>
  )
}
