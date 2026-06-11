// Raqamlarni formatlash uchun yordamchi funksiyalar

// 36000000 -> "36,000,000"
export function formatNumber(value: number): string {
  if (typeof value !== 'number' || Number.isNaN(value)) return '0'
  return value.toLocaleString('en-US')
}

// 36000000 -> "36M", 1500 -> "1.5K"
export function formatCompact(value: number): string {
  if (typeof value !== 'number' || Number.isNaN(value)) return '0'
  if (value >= 1_000_000_000) return `${(value / 1_000_000_000).toFixed(1)}B`
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`
  if (value >= 1_000) return `${(value / 1_000).toFixed(1)}K`
  return String(value)
}

// Maydonni formatlash: 447400 -> "447,400 km²"
export function formatArea(value: number): string {
  return `${formatNumber(value)} km²`
}

// Tillarni vergul bilan birlashtirish: {uzb: "Uzbek"} -> "Uzbek"
export function formatLanguages(languages?: Record<string, string>): string {
  if (!languages) return '—'
  return Object.values(languages).join(', ')
}

// Valyutalarni formatlash: {UZS: {name, symbol}} -> "Uzbekistani soʻm (лв)"
export function formatCurrencies(
  currencies?: Record<string, { name: string; symbol: string }>,
): string {
  if (!currencies) return '—'
  return Object.values(currencies)
    .map((c) => (c.symbol ? `${c.name} (${c.symbol})` : c.name))
    .join(', ')
}
