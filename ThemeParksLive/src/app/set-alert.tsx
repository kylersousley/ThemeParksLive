import { View, StyleSheet, FlatList, Text, Alert } from "react-native";
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useTheme } from '@/contexts/ThemeContext';
import PickerRow from "@/components/PickerRow";
import * as Notifications from "expo-notifications";
import { setAlert } from "@/storage/alertStorage";

const LIMITS = Array.from({ length: Math.floor((60 - 5) / 5) + 1 }, (_,i) => 5 + i * 5)

export default function SetAlert() {
  const { colors } = useTheme();
  const { rideId, rideName, parkId } = useLocalSearchParams<{ rideId: string, rideName: string, parkId: string }>();
  const router = useRouter();

  const saveLimit = async (limit: number) => {
    const permission = await Notifications.requestPermissionsAsync()
    if (permission.status !== 'granted') {
      Alert.alert("Permission request denied", "Turn on notifications in Settings to get alerts.")
      return
    }
    await setAlert({ rideId, rideName, parkId, limit })
    router.back()
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.surface }]}>
      <Text style={[styles.title, { color: colors.onSurface }]}>{rideName}</Text>
      <FlatList 
        data={LIMITS}
        keyExtractor={(limit) => limit.toString()}
        renderItem={({ item }) => (
          <PickerRow name={`Under ${item} min`} onPress={() => saveLimit(item)} />
        )}
        contentInsetAdjustmentBehavior="automatic"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginHorizontal: 16,
    marginVertical: 12,
  },
});
