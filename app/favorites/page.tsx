import type { Metadata } from 'next'
import { getAllCountries } from '@/lib/api'
import { FavoritesClient } from '@/components/FavoritesClient'

export const metadata: Metadata = {
  title: 'Sevimli Davlatlar',
  description: 'Siz saqlagan sevimli davlatlar roʻyxati.',
}

export default async function FavoritesPage() {
  const countries = await getAllCountries()
  return <FavoritesClient allCountries={countries} />
}
