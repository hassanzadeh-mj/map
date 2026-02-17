import { useQuery } from "@tanstack/react-query"
import stationsController from "./config/controller"
import { TQ_GET_STATIONS } from "./config/keys"

export const useGetStations = () => {
  return useQuery({
    queryKey: TQ_GET_STATIONS(),
    queryFn: () => stationsController.getStations(),
  })
}
