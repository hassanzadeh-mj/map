"use client"

import React from "react"
import { useStationsLogic } from "./hooks"
import { CityFilter, StationsList, StationsMap } from "./components"

export function StationsPage() {
  const {
    stations,
    isLoading,
    isError,
    error,
    cityFilter,
    setCityFilter,
    cities,
    selectedStationId,
    selectStation,
  } = useStationsLogic()

  return (
    <div className="flex h-full min-h-screen flex-col gap-4 p-4 md:flex-row md:gap-6 md:p-6">
      <aside className="flex w-full shrink-0 flex-col gap-4 md:w-80">
        <CityFilter
          value={cityFilter}
          onChange={setCityFilter}
          options={cities}
          disabled={isLoading}
        />
        <StationsList
          stations={stations}
          selectedStationId={selectedStationId}
          onSelectStation={selectStation}
          isLoading={isLoading}
        />
      </aside>
      <main className="min-h-0 flex-1">
        {isError && (
          <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-800 dark:border-red-900 dark:bg-red-950 dark:text-red-200">
            {error?.message ?? "Failed to load stations"}
          </div>
        )}
        {!isError && (
          <StationsMap
            stations={stations}
            selectedStationId={selectedStationId}
          />
        )}
      </main>
    </div>
  )
}
