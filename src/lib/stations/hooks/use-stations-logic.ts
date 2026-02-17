"use client"
import { useMemo, useState } from "react"
import { useGetStations } from "../api"
import type { Station } from "../types"

export const useStationsLogic = () => {
  const { data: stations = [], isLoading, isError, error } = useGetStations()
  const [cityFilter, setCityFilter] = useState("")
  const [selectedStationId, setSelectedStationId] = useState<number | null>(null)

  const cities = useMemo(() => {
    const set = new Set(stations.map((s) => s.city))
    return Array.from(set).sort()
  }, [stations])

  const filteredStations = useMemo(() => {
    if (!cityFilter.trim()) return stations
    return stations.filter(
      (s) => s.city.toLowerCase() === cityFilter.trim().toLowerCase()
    )
  }, [stations, cityFilter])

  const selectStation = (station: Station | null) => {
    setSelectedStationId(station?.id ?? null)
  }

  return {
    stations: filteredStations,
    allStations: stations,
    isLoading,
    isError,
    error,
    cityFilter,
    setCityFilter,
    cities,
    selectedStationId,
    selectStation,
  }
}
