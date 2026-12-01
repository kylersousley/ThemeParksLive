import { ParkLocation } from "@/storage/parkLocationStorage"

const EARTH_RADIUS_KM = 6371
const PARK_RADIUS_KM = 2

function toRadians(degrees: number) {
    return degrees * Math.PI / 180
}

export function getDistanceKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
    const dLat = toRadians(lat2 - lat1)
    const dLon = toRadians(lon2 - lon1)
    const a = Math.sin(dLat / 2) ** 2
        + Math.cos(toRadians(lat1)) * Math.cos(toRadians(lat2)) * Math.sin(dLon / 2) ** 2
    return 2 * EARTH_RADIUS_KM * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
}

export function findCurrentPark(lat: number, long: number, parkLocations: ParkLocation[]): ParkLocation | null {
    let closest = null
    let closestDistance = Infinity
    for (const park of parkLocations) {
        const distance = getDistanceKm(lat, long, park.latitude, park.longitude)
        if (distance < closestDistance) {
            closestDistance = distance
            closest = park
        }
    }
    if (closestDistance <= PARK_RADIUS_KM) {
        return closest
    }
    return null
}