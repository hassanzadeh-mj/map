"use client"

import React from "react"

interface CityFilterProps {
  value: string
  onChange: (city: string) => void
  options: string[]
  disabled?: boolean
}

export function CityFilter({
  value,
  onChange,
  options,
  disabled,
}: CityFilterProps) {
  return (
    <div className="flex flex-col gap-1">
      <label
        htmlFor="city-filter"
        className="text-sm font-medium text-zinc-700 dark:text-zinc-300"
      >
        City
      </label>
      <select
        id="city-filter"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-zinc-900 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 disabled:bg-zinc-100 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-100 dark:disabled:bg-zinc-700"
      >
        <option value="">All cities</option>
        {options.map((city) => (
          <option key={city} value={city}>
            {city}
          </option>
        ))}
      </select>
    </div>
  )
}
