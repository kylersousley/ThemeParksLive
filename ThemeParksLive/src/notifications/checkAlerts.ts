import { getRidesByParkId } from "@/api/rides";
import { getAlerts, removeAlert } from "@/storage/alertStorage";
import * as Notifications from "expo-notifications";

export async function checkAlerts() {
    const alerts = await getAlerts()
    if (alerts.length === 0) {
        return
    }
    for (const alert of alerts) {
        try {
            const allRides = await getRidesByParkId(alert.parkId)
            const ride = allRides.find((r) => r.id === alert.rideId)
            const waitTime = ride?.queue?.STANDBY?.waitTime
            if (ride && ride.status === "OPERATING" && waitTime != null && waitTime < alert.limit) {
                await Notifications.scheduleNotificationAsync({
                    content: { title: ride.name, body: `Wait is now ${waitTime} min` },
                    trigger: null,
                })
                await removeAlert(ride.id)
            }
        } catch { }
    }
}
