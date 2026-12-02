import { getAllParks, ParkData } from "@/api/parks";
import LoadingState from "@/components/LoadingState";
import { getVisits, Visit } from "@/storage/visitStorage";
import { useFocusEffect } from "expo-router";
import { useTheme } from '@/contexts/ThemeContext';
import { useCallback, useEffect, useState } from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";
import EmptyState from "@/components/EmptyState";


export default function History() {
    const [visits, setVisits] = useState<Visit[] | null>(null)
    const [parks, setParks] = useState<ParkData[]>([])
    const { colors } = useTheme()

    useFocusEffect(
        useCallback(() => {
            getVisits().then(setVisits)
        }, [])
    )

    useEffect(() => {
        getAllParks().then(setParks).catch(() => {})
    }, [])

    return(
        <View style={[styles.container, { backgroundColor: colors.surface }]}>
            {visits ? ( 
                <FlatList
                    data={visits}
                    keyExtractor={(visit) => `${visit.parkId}-${visit.date}`}
                    contentInsetAdjustmentBehavior="automatic"
                    ListEmptyComponent={
                        <EmptyState icon="map-outline" title="No visits yet" message="Once you visit a park, it will show up here!" />
                    }
                    renderItem={({ item }) => (
                        <View style={[styles.visitContainer, { backgroundColor: colors.surfaceContainer }]}>
                            <Text style={[styles.parkName, { color: colors.onSurface }]}>{parks.find((park) => park.id === item.parkId)?.name ?? "Unknown park"}</Text>
                            <Text style={[styles.date, { color: colors.onSurfaceVariant }]}>{item.date}</Text>
                        </View>
                    )}
                />
            ) : (
                <LoadingState />
            )}
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1
    },
    visitContainer: {
        gap: 4,
        marginHorizontal: 16,
        marginVertical: 10,
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderRadius: 12,
    },
    parkName: {
        fontSize: 16,
    },
    date: {
        fontSize: 14,
    },
})