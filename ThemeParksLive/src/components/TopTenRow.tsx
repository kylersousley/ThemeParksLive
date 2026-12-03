import { StyleSheet, Text, Pressable } from 'react-native';
import * as Haptics from 'expo-haptics';
import { useRouter } from 'expo-router';
import { useReorderableDrag, useIsActive } from 'react-native-reorderable-list';
import Ionicons from '@expo/vector-icons/Ionicons';
import IconButton from './IconButton';
import { useTheme } from '@/contexts/ThemeContext';
import { TopRide } from '@/storage/topTenStorage';

type Props = {
    id: string;
    ride: TopRide | null;
    rank: number;
};

export default function TopTenRow({id, ride, rank}: Props) {
    const { colors } = useTheme()
    const drag = useReorderableDrag();
    const isActive = useIsActive();

    const router = useRouter();
    const sendData = () => {
        Haptics.selectionAsync()
        router.push({
            pathname: '/pick-park',
            params: { slotId: id }
        });
    };

    return (
        <Pressable
            style={[
                styles.rowContainer,
                isActive
                    ? { backgroundColor: colors.primaryContainer }
                    : ride
                    ? { backgroundColor: colors.surfaceContainer }
                    : [styles.emptyRow, { borderColor: colors.outlineVariant }]
            ]}
            onLongPress={drag}
            onPress={ride ? undefined : sendData}
        >
            <Text
                style={[
                    styles.text,
                    styles.rankText,
                    isActive
                        ? { color: colors.onPrimaryContainer }
                        : { color: colors.primary }
                ]}
            >
                {`${rank}.`}
            </Text>
            <Text
                style={[
                    styles.text,
                    styles.nameText,
                    isActive
                        ? { color: colors.onPrimaryContainer }
                        : ride
                        ? { color: colors.onSurface }
                        : { color: colors.onSurfaceVariant }
                ]}
            >
                {ride ? ride.name : (
                    <>
                        <Ionicons name="add" size={20} color={colors.onSurfaceVariant} /> Add a ride
                    </>
                )}
            </Text>
            {ride && (
                <>
                    <IconButton icon="pencil" color={colors.onSurfaceVariant} onPress={sendData} />
                    <Ionicons name="reorder-three-outline" size={26} color={colors.onSurfaceVariant} />
                </>
            )}
        </Pressable>
    )
}

const styles = StyleSheet.create({
    rowContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        height: 75,
        borderRadius: 12,
        marginHorizontal: 10,
        marginVertical: 4,
        paddingHorizontal: 10,
        paddingVertical: 10,
        gap: 12,
    },
    emptyRow: {
        backgroundColor: 'transparent',
        borderWidth: 1,
        borderStyle: 'dashed',
    },
    text: {
        fontSize: 20,
    },
    rankText: {
        width: 36,
        textAlign: 'right',
        fontWeight: 'bold',
        fontVariant: ['tabular-nums'],
    },
    nameText: {
        flex: 1,
    },
});
