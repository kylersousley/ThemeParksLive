import AsyncStorage from "@react-native-async-storage/async-storage"

const VISITS_KEY = "visits"

export interface Visit {
    parkId: string;
    date: string;
}

export async function getVisits(): Promise<Visit[]> {
    const json = await AsyncStorage.getItem(VISITS_KEY)
    return json ? JSON.parse(json) : []
}

export async function logVisit(parkId: string) {
    const date = new Date().toLocaleDateString('en-CA')
    const currentVisits = await getVisits()
    if (currentVisits.some((visit) => visit.parkId === parkId && visit.date === date)) return
    const newVisit: Visit = { parkId, date }
    await AsyncStorage.setItem(VISITS_KEY, JSON.stringify([newVisit, ...currentVisits]))
}