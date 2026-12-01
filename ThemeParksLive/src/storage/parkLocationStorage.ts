import AsyncStorage from "@react-native-async-storage/async-storage";

const LOCATIONS_KEY = "parkLocations"

export interface ParkLocation {
    id: string;
    latitude: number;
    longitude: number;
}

export async function getSavedParkLocations(): Promise<ParkLocation[] | null> {
    const json = await AsyncStorage.getItem(LOCATIONS_KEY)
    return json ? JSON.parse(json) : null
}

export async function saveParkLocations(parkLocations: ParkLocation[]) {
    await AsyncStorage.setItem(LOCATIONS_KEY, JSON.stringify(parkLocations))
}
