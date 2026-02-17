import Link from "next/link"

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 p-6">
      <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100">
        PANTOhealth — Train Stations
      </h1>
      <Link
        href="/stations"
        className="rounded-lg bg-zinc-900 px-4 py-2 font-medium text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
      >
        Open stations map
      </Link>
    </div>
  )
}
