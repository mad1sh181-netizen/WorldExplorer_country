import Link from 'next/link'
import { Globe, Heart } from 'lucide-react'
import { ThemeToggle } from './ThemeToggle'

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2 text-lg font-semibold tracking-tight text-foreground"
        >
          <Globe className="h-6 w-6 text-primary" />
          <span>
            World<span className="text-primary">Explorer</span>
          </span>
        </Link>

        <nav className="flex items-center gap-1 sm:gap-2">
          <Link
            href="/"
            className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
          >
            Bosh sahifa
          </Link>
          <Link
            href="/favorites"
            className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
          >
            <Heart className="h-4 w-4" />
            <span className="hidden sm:inline">Sevimlilar</span>
          </Link>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  )
}
