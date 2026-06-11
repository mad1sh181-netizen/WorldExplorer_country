export default function CountryLoading() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="mb-8 flex items-center justify-between">
        <div className="h-10 w-28 animate-pulse rounded-lg bg-muted" />
        <div className="h-10 w-44 animate-pulse rounded-lg bg-muted" />
      </div>
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="aspect-[3/2] w-full animate-pulse rounded-2xl bg-muted" />
        <div className="flex flex-col justify-center gap-3">
          <div className="h-6 w-32 animate-pulse rounded-full bg-muted" />
          <div className="h-10 w-3/4 animate-pulse rounded bg-muted" />
          <div className="h-5 w-2/3 animate-pulse rounded bg-muted" />
        </div>
      </div>
      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="h-20 animate-pulse rounded-xl bg-muted" />
        ))}
      </div>
    </div>
  )
}
