import Image from 'next/image'
import Link from 'next/link'
import { MapPin, Users } from 'lucide-react'
import type { Country } from '@/types'
import { formatCompact } from '@/utils/formatters'

export function CountryCard({ country }: { country: Country }) {
  const capital = country.capital?.[0] ?? '—'

  return (
    <Link
      href={`/country/${country.cca3}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/5"
    >
      <div className="relative aspect-[3/2] w-full overflow-hidden bg-muted">
        <Image
          src={country.flags.png || '/placeholder.svg'}
          alt={country.flags.alt || `${country.name.common} bayrog'i`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <h2 className="text-balance text-base font-semibold leading-tight text-card-foreground">
          {country.name.common}
        </h2>

        <dl className="mt-auto space-y-1.5 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 shrink-0 text-primary" />
            <dt className="sr-only">Aholi</dt>
            <dd>{formatCompact(country.population)}</dd>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 shrink-0 text-primary" />
            <dt className="sr-only">Poytaxt</dt>
            <dd className="truncate">{capital}</dd>
          </div>
        </dl>

        <span className="mt-1 inline-flex w-fit rounded-full bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground">
          {country.region}
        </span>
      </div>
    </Link>
  )
}
