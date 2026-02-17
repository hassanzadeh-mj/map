"use client"

import React, { useEffect, useRef } from "react"
import type { Station } from "../types"
import type { Map as LeafletMap, Marker } from "leaflet"

const GERMANY_CENTER: [number, number] = [51.1657, 10.4515]
const DEFAULT_ZOOM = 6
const MARKER_ZOOM = 14

interface StationsMapProps {
  stations: Station[]
  selectedStationId: number | null
}

export function StationsMap({ stations, selectedStationId }: StationsMapProps) {
  const mapRef = useRef<HTMLDivElement>(null)
  const mapInstanceRef = useRef<LeafletMap | null>(null)
  const markersRef = useRef<Map<number, Marker>>(new Map())

  useEffect(() => {
    if (typeof window === "undefined" || !mapRef.current) return
    const L = require("leaflet")
    // Fix default marker icons in Next.js (relative paths break with bundler)
    const iconUrl = "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png"
    const iconRetinaUrl =
      "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png"
    const shadowUrl =
      "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png"
    L.Icon.Default.mergeOptions({
      iconUrl,
      iconRetinaUrl,
      shadowUrl,
      iconSize: [25, 41],
      iconAnchor: [12, 41],
      shadowSize: [41, 41],
    })
    const map = L.map(mapRef.current).setView(GERMANY_CENTER, DEFAULT_ZOOM)
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(map)
    mapInstanceRef.current = map
    return () => {
      map.remove()
      mapInstanceRef.current = null
      markersRef.current.clear()
    }
  }, [])

  useEffect(() => {
    const map = mapInstanceRef.current
    if (!map) return
    const L = require("leaflet")
    markersRef.current.forEach((m) => m.remove())
    markersRef.current.clear()
    stations.forEach((station) => {
      const marker = L.marker([station.lat, station.lng]).addTo(map)
      markersRef.current.set(station.id, marker)
    })
  }, [stations])

  useEffect(() => {
    const map = mapInstanceRef.current
    if (!map || selectedStationId == null) return
    const station = stations.find((s) => s.id === selectedStationId)
    if (!station) return
    map.setView([station.lat, station.lng], MARKER_ZOOM)
  }, [selectedStationId, stations])

  return (
    <div
      ref={mapRef}
      className="h-full min-h-[400px] w-full rounded-lg border border-zinc-200 bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800"
      style={{ zIndex: 0 }}
    />
  )
}
