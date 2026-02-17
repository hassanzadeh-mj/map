import { Suspense } from "react"
import { StationsPage } from "lib/stations"

export default function Page() {
  return (
    <Suspense fallback={<div className="flex min-h-screen items-center justify-center">Loading…</div>}>
      <StationsPage />
    </Suspense>
  )
}
