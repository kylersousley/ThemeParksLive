import AsyncStorage from '@react-native-async-storage/async-storage';

const ALERTS_KEY = "alerts"

export interface RideAlert {
    rideId: string;
    rideName: string;
    parkId: string;
    limit: number;
}

export async function getAlerts(): Promise<RideAlert[]> {
    const json = await AsyncStorage.getItem(ALERTS_KEY);
    return json ? JSON.parse(json) : [];
}

export async function saveAlerts(alerts: RideAlert[]) {
    await AsyncStorage.setItem(ALERTS_KEY, JSON.stringify(alerts))
}

export async function setAlert(alert: RideAlert) {
    const currentAlerts = await getAlerts()
    const filteredAlerts = currentAlerts.filter((existingAlert) => existingAlert.rideId !== alert.rideId)
    const newAlerts = [...filteredAlerts, alert]
    await saveAlerts(newAlerts)
}

export async function removeAlert(rideId: string) {
    const alerts = await getAlerts()
    const updatedAlerts = alerts.filter((alert) => alert.rideId !== rideId)
    await saveAlerts(updatedAlerts)
}
