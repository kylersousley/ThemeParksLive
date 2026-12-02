import { useCallback, useState } from 'react';
import { ListRenderItemInfo, StyleSheet, View } from 'react-native';
import { useFocusEffect } from 'expo-router';
import ReorderableList, { ReorderableListReorderEvent, reorderItems } from 'react-native-reorderable-list';

import TopTenRow from '@/components/TopTenRow';
import { useTheme } from '@/contexts/ThemeContext';
import { Slot, getTopTen, saveTopTen } from '@/storage/topTenStorage';

export default function TopTen() {
  const { colors } = useTheme()
  const [data, setData] = useState<Slot[]>([]);

  useFocusEffect(
    useCallback(() => {
      getTopTen().then(setData)
    }, [])
  );

  const handleReorder = ({from, to}: ReorderableListReorderEvent) => {
    const reorderedList = reorderItems(data, from, to)
    setData(reorderedList)
    saveTopTen(reorderedList)
  };

  const renderItem = ({item, index}: ListRenderItemInfo<Slot>) => (
    <TopTenRow {...item} rank={index + 1} />
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.surface }]}>
      <ReorderableList
        data={data}
        onReorder={handleReorder}
        shouldUpdateActiveItem={true}
        renderItem={renderItem}
        // IMPORTANT: Do not use the current index as key.
        // Always use a stable and unique key for each item.
        keyExtractor={item => item.id}
        contentInsetAdjustmentBehavior='automatic'
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
});
