import stationsController from "../api/config/controller"

const mockStations = [
  { id: 1, name: "Berlin Hbf", city: "Berlin", lat: 52.5251, lng: 13.3694 },
  { id: 2, name: "Munich Hbf", city: "Munich", lat: 48.1402, lng: 11.5586 },
]

beforeEach(() => {
  global.fetch = jest.fn((url: string) => {
    if (url.includes("gist.githubusercontent.com")) {
      return Promise.resolve({
        ok: true,
        json: () => Promise.resolve(mockStations),
      } as Response)
    }
    return Promise.reject(new Error("Unknown URL"))
  }) as jest.Mock
})

afterEach(() => {
  jest.restoreAllMocks()
})

describe("stationsController.getStations", () => {
  it("fetches and returns station list from API", async () => {
    const result = await stationsController.getStations()
    expect(result).toHaveLength(2)
    expect(result[0]).toEqual({
      id: 1,
      name: "Berlin Hbf",
      city: "Berlin",
      lat: 52.5251,
      lng: 13.3694,
    })
    expect(result[1].city).toBe("Munich")
    expect(global.fetch).toHaveBeenCalledTimes(1)
  })

  it("throws when response is not ok", async () => {
    ;(global.fetch as jest.Mock).mockResolvedValueOnce({ ok: false })
    await expect(stationsController.getStations()).rejects.toThrow(
      "Failed to fetch stations"
    )
  })
})
