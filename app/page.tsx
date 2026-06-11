import { Globe } from 'lucide-react'
import type { Country } from '@/types'
import { getAllCountries } from '@/lib/api'
import { CountriesClient } from '@/components/CountriesClient'
import { ErrorMessage } from '@/components/ErrorMessage'

export default async function HomePage() {
  let countries: Country[] = []
  let hasError = false

  try {
    countries = await getAllCountries()
  } catch {
    hasError = true
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="mb-8 flex flex-col gap-2">
        <h1 className="flex items-center gap-2 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          <Globe className="h-8 w-8 text-primary" />
          Dunyo Davlatlari
        </h1>
        <p className="max-w-2xl text-pretty text-muted-foreground">
          Butun dunyo davlatlarini kashf eting — qidiring, filtrlang va har bir
          davlat haqida batafsil maʼlumot oling.
        </p>
      </div>

      {hasError ? (
        <ErrorMessage message="Davlatlar roʻyxatini yuklab boʻlmadi. Internet aloqangizni tekshiring." />
      ) : (
        <CountriesClient countries={countries} />
      )}
    </div>
  )
}
