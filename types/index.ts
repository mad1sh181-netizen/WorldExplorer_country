// REST Countries API javob obyektlari uchun TypeScript type'lari

export interface Name {
  common: string
  official: string
  nativeName?: {
    [key: string]: {
      official: string
      common: string
    }
  }
}

export interface Flags {
  png: string
  svg: string
  alt?: string
}

export interface CurrencyInfo {
  name: string
  symbol: string
}

export interface Currencies {
  [key: string]: CurrencyInfo
}

export interface Languages {
  [key: string]: string
}

// API dan keladigan bitta davlat obyekti
export interface Country {
  name: Name
  flags: Flags
  population: number
  area: number
  region: string
  subregion?: string
  capital?: string[]
  languages?: Languages
  currencies?: Currencies
  borders?: string[]
  latlng?: number[]
  cca3: string
  cca2?: string
  tld?: string[]
  timezones?: string[]
  continents?: string[]
}

export type SortOption =
  | 'name-asc'
  | 'name-desc'
  | 'population-desc'
  | 'population-asc'
  | 'area-desc'
  | 'area-asc'

export type Region =
  | 'All'
  | 'Africa'
  | 'Americas'
  | 'Asia'
  | 'Europe'
  | 'Oceania'
