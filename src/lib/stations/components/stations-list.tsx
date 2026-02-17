"use client"

import React from "react"
import type { Station } from "../types"

interface StationsListProps {
  stations: Station[]
  selectedStationId: number | null
  onSelectStation: (station: Station | null) => void
  isLoading?: boolean
}

export function StationsList({
  stations,
  selectedStationId,
  onSelectStation,
  isLoading,
}: StationsListProps) {
  if (isLoading) {
    return (
      <div className="flex items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 p-8 dark:border-zinc-700 dark:bg-zinc-800">
        <span className="text-zinc-500">Loading stations…</span>
      </div>
    )
  }

  return (
    <ul className="flex max-h-[400px] flex-col gap-0 overflow-auto rounded-lg border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900">
      {stations.length === 0 ? (
        <li className="p-4 text-center text-zinc-500">No stations</li>
      ) : (
        stations.map((station) => (
          <li key={station.id}>
            <button
              type="button"
              onClick={() => onSelectStation(station)}
              className={`w-full border-b border-zinc-100 px-4 py-3 text-left last:border-b-0 hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-800 ${
                selectedStationId === station.id
                  ? "bg-blue-50 font-medium text-blue-700 dark:bg-blue-950 dark:text-blue-300"
                  : "text-zinc-800 dark:text-zinc-200"
              }`}
            >
              <span className="block font-medium">{station.name}</span>
              <span className="block text-sm text-zinc-500 dark:text-zinc-400">
                {station.city}
              </span>
            </button>
          </li>
        ))
      )}
    </ul>
  )
}
