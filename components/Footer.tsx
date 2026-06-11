export function Footer() {
  return (
    <footer className="mt-16 border-t border-border">
      <div className="mx-auto max-w-6xl px-4 py-8 text-center text-sm text-muted-foreground sm:px-6">
        <p>
          REST Countries API &bull; Next.js bilan qurilgan &bull;{' '}
          {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  )
}
