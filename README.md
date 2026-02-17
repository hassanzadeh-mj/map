# PANTOhealth — German Train Stations Map

Frontend app that visualizes train stations in Germany on a Leaflet map. Data is loaded from the provided API; stations can be filtered by city. Clicking a station in the list zooms the map to that marker.

## Stack

- **React** + **Next.js** (App Router)
- **Leaflet** for the map
- **TanStack Query** for data fetching and cache
- **Tailwind CSS** for styling
- **TypeScript**

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000), then go to **Open stations map** or `/stations`.

## Scripts

- `npm run dev` — development server
- `npm run build` — production build
- `npm run start` — run production build
- `npm run test` — run tests
- `npm run lint` — run ESLint

## Features

- **Data**: Fetches stations from the GitHub Gist API; loading and error states are handled.
- **Map**: All stations as markers; map centered on Germany; filtering updates markers; selecting a station zooms to it.
- **List**: Station name and city; filtered by selected city; click to zoom/highlight on map.
- **City filter**: Dropdown to filter by city; “All cities” clears the filter.

## Project structure

```
src/lib/stations/
├── api/              # API config, controller, React Query hooks
├── components/       # CityFilter, StationsList, StationsMap
├── hooks/           # useStationsLogic
├── types/           # Station, API types
├── stations-page.tsx
└── index.ts
app/
├── stations/page.tsx   # /stations route
├── providers.tsx       # React Query provider
├── layout.tsx
└── globals.css
```

## Deployment

Deploy to **Vercel** (or Netlify):

1. Push the repo to GitHub.
2. In Vercel, import the project and deploy (default Next.js settings).
3. Or with Vercel CLI: `npx vercel`.

## API

Stations data: [GitHub Gist](https://gist.github.com/neysidev/bbd40032f0f4e167a1e6a8b3e99a490c) (raw JSON).
