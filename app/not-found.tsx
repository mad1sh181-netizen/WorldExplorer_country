import Link from 'next/link'
import { Compass } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col items-center justify-center gap-6 px-4 py-24 text-center sm:px-6">
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-accent text-primary">
        <Compass className="h-10 w-10" />
      </div>
      <div className="space-y-2">
        <h1 className="text-4xl font-bold tracking-tight text-foreground">
          404
        </h1>
        <p className="text-lg font-medium text-foreground">Sahifa topilmadi</p>
        <p className="max-w-md text-pretty text-muted-foreground">
          Siz qidirayotgan sahifa yoki davlat mavjud emas. Bosh sahifaga qaytib,
          davlatlarni kashf etishda davom eting.
        </p>
      </div>
      <Link
        href="/"
        className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
      >
        Bosh sahifaga qaytish
      </Link>
    </div>
  )
}
