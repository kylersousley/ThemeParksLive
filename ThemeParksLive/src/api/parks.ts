import { getSavedParkLocations, ParkLocation, saveParkLocations } from "@/storage/parkLocationStorage";

export type ParkData = {
    id: string;
    name: string;
}

type DestinationData = {
    id: string;
    name: string;
    parks: ParkData[];
}

type LocationData = {
    location?: {
        latitude: number,
        longitude: number,
    };
}

const BASE_URL = "https://api.themeparks.wiki/v1"

export async function getAllParks(): Promise<ParkData[]> {
    const response = await fetch(`${BASE_URL}/destinations`)
    if (!response.ok) {
        throw new Error(`Failed to load parks: ${response.status}`)
    }
    const data: { destinations: DestinationData[] } = await response.json()
    return data.destinations.flatMap((destination) => destination.parks)
}

export async function getParkById(id: string) {
    const parks = await getAllParks()
    return parks.find((park) => park.id === id)
}

export async function getParkLocation(id: string): Promise<ParkLocation | null> {
    const response = await fetch(`${BASE_URL}/entity/${id}`)
    if (!response.ok) {
        throw new Error(`Failed to get location: ${response.status}`)
    }
    const data: LocationData = await response.json()
    if (!data.location) return null
    return { id: id, latitude: data.location.latitude, longitude: data.location.longitude }
}

export async function getParkLocations() {
    const saved = await getSavedParkLocations()
    if (saved) {
        return saved
    }
    const parks = await getAllParks()
    const parkLocations = await Promise.all(parks.map((park) => getParkLocation(park.id).catch(() => null)))
    const parkLocationsFiltered = parkLocations.filter((loc) => loc !== null)
    await saveParkLocations(parkLocationsFiltered)
    return parkLocationsFiltered
}