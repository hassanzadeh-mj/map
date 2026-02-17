import type { GetStationsResult } from "../../types"
import stationsEndpoints from "./endpoints"

const stationsController = {
  async getStations(): Promise<GetStationsResult> {
    const res = await fetch(stationsEndpoints.getStations)
    if (!res.ok) throw new Error("Failed to fetch stations")
    return res.json()
  },
}
export default stationsController
