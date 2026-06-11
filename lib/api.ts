import type { Country } from '@/types'
import countriesData from '@/data/countries.json'

/**
 * Ma'lumot manbai: REST Countries ma'lumotlar to'plamining statik nusxasi.
 * Rasmiy REST Countries API endi API kalit talab qilgani sababli (barcha
 * versiyalar deprecated), bir xil tuzilishdagi ma'lumotlar loyihaga
 * birga joylangan. Funksiya imzolari API bilan bir xil saqlangan.
 */
const ALL_COUNTRIES = countriesData as unknown as Country[]

// Davlatlarni name.common bo'yicha alifbo tartibida saralash
function sortByName(countries: Country[]): Country[] {
  return [...countries].sort((a, b) =>
    a.name.common.localeCompare(b.name.common),
  )
}

// Tarmoq kechikishini taqlid qilish uchun kichik yordamchi (loading holatlari ko'rinishi uchun)
function delay<T>(value: T, ms = 0): Promise<T> {
  if (ms <= 0) return Promise.resolve(value)
  return new Promise((resolve) => setTimeout(() => resolve(value), ms))
}

// Barcha davlatlarni olish
export async function getAllCountries(): Promise<Country[]> {
  return delay(sortByName(ALL_COUNTRIES))
}

// Qisqa kod (cca3) bo'yicha bitta davlat olish
export async function getCountryByCode(code: string): Promise<Country | null> {
  const upper = code.toUpperCase()
  const country = ALL_COUNTRIES.find(
    (c) => c.cca3.toUpperCase() === upper || c.cca2?.toUpperCase() === upper,
  )
  return delay(country ?? null)
}

// Bir nechta kodlar bo'yicha davlatlarni olish (chegaradosh / sevimlilar uchun)
export async function getCountriesByCodes(
  codes: string[],
): Promise<Country[]> {
  if (codes.length === 0) return []
  const set = new Set(codes.map((c) => c.toUpperCase()))
  const matched = ALL_COUNTRIES.filter((c) => set.has(c.cca3.toUpperCase()))
  return delay(sortByName(matched))
}

// Nom bo'yicha qidiruv (common va official nomlar bo'yicha)
export async function searchCountries(name: string): Promise<Country[]> {
  const q = name.trim().toLowerCase()
  if (!q) return delay(sortByName(ALL_COUNTRIES))
  const matched = ALL_COUNTRIES.filter((c) => {
    const common = c.name.common?.toLowerCase() ?? ''
    const official = c.name.official?.toLowerCase() ?? ''
    return common.includes(q) || official.includes(q)
  })
  return delay(sortByName(matched))
}
