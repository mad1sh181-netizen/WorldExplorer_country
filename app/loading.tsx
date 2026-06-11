import { Loading } from '@/components/Loading'

export default function HomeLoading() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="mb-8 space-y-2">
        <div className="h-9 w-64 animate-pulse rounded bg-muted" />
        <div className="h-5 w-96 max-w-full animate-pulse rounded bg-muted" />
      </div>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row">
        <div className="h-11 flex-1 animate-pulse rounded-lg bg-muted" />
        <div className="h-11 w-full animate-pulse rounded-lg bg-muted sm:w-64" />
      </div>
      <Loading />
    </div>
  )
}
