import { View, StyleSheet, FlatList } from "react-native";
import { useFocusEffect, useLocalSearchParams, useRouter } from 'expo-router';

import Ride from "@/components/Ride"
import ParkTitle from "@/components/ParkTitle"
import EmptyState from "@/components/EmptyState"
import { getRidesByParkId, RideData } from "@/api/rides";
import { useTheme } from '@/contexts/ThemeContext';
import { getParkById, ParkData } from "@/api/parks";
import { useCallback, useEffect, useState } from "react";
import LoadingState from "@/components/LoadingState";
import { getAlerts, RideAlert } from "@/storage/alertStorage";

export default function Index() {
  const { colors } = useTheme()
  const { parkId } = useLocalSearchParams<{ parkId: string }>();
  const [park, setPark] = useState<ParkData>()
  const [parkRides, setParkRides] = useState<RideData[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)
  const [rideAlerts, setRideAlerts] = useState<RideAlert[]>([])
  const router = useRouter()

  useFocusEffect(
    useCallback(() => {
      getAlerts().then(setRideAlerts)
    }, [])
  );

  useEffect(() => {
    Promise.all([ getParkById(parkId), getRidesByParkId(parkId) ])
      .then(([ parkResult, rides ]) => {
        setPark(parkResult)
        setParkRides(rides)
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [parkId])

  const sendData = (ride: RideData) => {
    router.push({
      pathname: '/set-alert',
      params: { rideId: ride.id, rideName: ride.name, parkId: parkId }
  });
  };

  if (loading) {
    return (
      <View style={[styles.container, { backgroundColor: colors.surface }]}>
        <LoadingState />
      </View>
    );
  }

  if (error) {
    return(
      <View style={[styles.container, { backgroundColor: colors.surface }]}>
        <EmptyState icon="alert-circle-outline" title="Couldn't load park" message={error} />
      </View>      
    )
  }

  if (!park) {
    return (
      <View style={[styles.container, { backgroundColor: colors.surface }]}>
        <EmptyState icon="help" title="Not found" message={`Park could not be found`} />
      </View>      
    )
  }

  if (park) {
    return (
      <View style={[styles.container, { backgroundColor: colors.surface }]}>
        <ParkTitle parkID={park.id} parkName={park.name} />
        <FlatList
          data={parkRides}
          keyExtractor={(ride) => ride.id}
          renderItem={({ item }) => (
            <Ride rideName={item.name} status={item.status} waitTime={item.queue?.STANDBY?.waitTime} onAlertPress={() => sendData(item)} hasAlert={rideAlerts.some((alert) => alert.rideId === item.id)} />
          )}
          ListEmptyComponent={
            <EmptyState icon="time-outline" title="No ride data available" message="Live wait times aren't available for this park yet." />
          }
        />
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});