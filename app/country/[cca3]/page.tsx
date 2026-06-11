import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import {
  ArrowLeft,
  Building2,
  Clock,
  Globe2,
  Languages as LanguagesIcon,
  Map,
  MapPin,
  Ruler,
  Users,
  Wallet,
} from 'lucide-react'
import { getCountryByCode, getCountriesByCodes } from '@/lib/api'
import { StatCard } from '@/components/StatCard'
import { BorderCountry } from '@/components/BorderCountry'
import { FavoriteButton } from '@/components/FavoriteButton'
import {
  formatArea,
  formatCurrencies,
  formatLanguages,
  formatNumber,
} from '@/utils/formatters'

interface PageProps {
  params: Promise<{ cca3: string }>
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { cca3 } = await params
  const country = await getCountryByCode(cca3)
  if (!country) return { title: 'Davlat topilmadi' }
  const name = country.name.common
  return {
    title: name,
    description: `${name} haqida maʼlumot — aholi, poytaxt, tillar, valyutalar va boshqalar.`,
  }
}

export default async function CountryDetailPage({ params }: PageProps) {
  const { cca3 } = await params

  let country
  try {
    country = await getCountryByCode(cca3)
  } catch {
    notFound()
  }

  if (!country) notFound()

  // Chegaradosh davlatlar nomlarini olish
  let borderCountries: { code: string; name: string }[] = []
  if (country.borders && country.borders.length > 0) {
    try {
      const data = await getCountriesByCodes(country.borders)
      borderCountries = data.map((c) => ({
        code: c.cca3,
        name: c.name.common,
      }))
    } catch {
      borderCountries = country.borders.map((code) => ({ code, name: code }))
    }
  }

  const capital = country.capital?.[0] ?? '—'

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 text-sm font-medium text-card-foreground shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Orqaga
        </Link>
        <FavoriteButton cca3={country.cca3} countryName={country.name.common} />
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="relative aspect-[3/2] w-full overflow-hidden rounded-2xl border border-border bg-muted shadow-sm">
          <Image
            src={country.flags.svg || country.flags.png || '/placeholder.svg'}
            alt={country.flags.alt || `${country.name.common} bayrog'i`}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
            priority
          />
        </div>

        <div className="flex flex-col justify-center gap-3">
          <span className="inline-flex w-fit rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground">
            {country.region}
            {country.subregion ? ` • ${country.subregion}` : ''}
          </span>
          <h1 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {country.name.common}
          </h1>
          <p className="text-pretty text-muted-foreground">
            {country.name.official}
          </p>
        </div>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        <StatCard icon={Building2} label="Poytaxt" value={capital} />
        <StatCard icon={Users} label="Aholi" value={formatNumber(country.population)} />
        <StatCard icon={Globe2} label="Region" value={country.region} />
        <StatCard
          icon={MapPin}
          label="Quyi mintaqa"
          value={country.subregion ?? '—'}
        />
        <StatCard icon={Ruler} label="Maydon" value={formatArea(country.area)} />
        <StatCard
          icon={LanguagesIcon}
          label="Tillar"
          value={formatLanguages(country.languages)}
        />
        <StatCard
          icon={Wallet}
          label="Valyutalar"
          value={formatCurrencies(country.currencies)}
        />
        <StatCard
          icon={Map}
          label="Top-level domen"
          value={country.tld?.join(', ') ?? '—'}
        />
        {country.timezones && country.timezones.length > 0 && (
          <StatCard
            icon={Clock}
            label="Vaqt mintaqalari"
            value={country.timezones.join(', ')}
          />
        )}
      </div>

      <div className="mt-10">
        <h2 className="mb-4 text-lg font-semibold text-foreground">
          Chegaradosh davlatlar
        </h2>
        {borderCountries.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {borderCountries.map((b) => (
              <BorderCountry key={b.code} code={b.code} name={b.name} />
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">
            Bu davlatning quruqlikdagi chegarasi yo&apos;q (orol davlat yoki
            maʼlumot mavjud emas).
          </p>
        )}
      </div>
    </div>
  )
}
