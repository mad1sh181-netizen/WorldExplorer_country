# WorldExplorer

Dunyo davlatlari haqida maʼlumot beruvchi Next.js platformasi. [REST Countries API](https://restcountries.com/v3.1) asosida qurilgan.

## Imkoniyatlar

- **Bosh sahifa** — barcha davlatlar grid koʻrinishida, qidiruv, region filtri va saralash bilan
- **Davlat detali** (`/country/[cca3]`) — bayroq, aholi, poytaxt, tillar, valyutalar, chegaradosh davlatlar
- **Sevimlilar** (`/favorites`) — `localStorage`da saqlanadigan sevimli davlatlar
- Dark mode, debounce'li qidiruv, loading va error holatlari, responsive dizayn

## Texnologiyalar

- Next.js (App Router) + TypeScript
- Tailwind CSS
- REST Countries API (auth kerak emas)
- lucide-react (ikonlar), next-themes (dark mode)

## Ishga tushirish

\`\`\`bash
pnpm install
pnpm dev
\`\`\`

Brauzerda [http://localhost:3000](http://localhost:3000) ni oching.

## Build

\`\`\`bash
pnpm build
\`\`\`

## Loyiha tuzilmasi

\`\`\`
app/            # Sahifalar (bosh, detail, favorites) + loading/error/not-found
components/     # UI komponentlar (CountryCard, SearchBar, RegionFilter, ...)
hooks/          # useFavorites, useDebounce
lib/            # API funksiyalari
types/          # TypeScript type'lari
utils/          # Formatlash funksiyalari
\`\`\`
