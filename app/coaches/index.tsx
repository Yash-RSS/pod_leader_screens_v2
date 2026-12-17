import { useRouter } from 'expo-router';
import { useState } from 'react';
import { FlatList, StyleSheet, TextInput, View } from 'react-native';
import { BackHeader } from '../../components/BackHeader';
import { ListCard } from '../../components/ListCard';
import { coaches } from '../../data/mockData';
import { colors, radii, spacing, typography } from '../../theme/tokens';

export default function CoachesScreen() {
  const router = useRouter();
  const [search, setSearch] = useState('');
  const q = search.trim().toLowerCase();
  const filtered = coaches.filter((c) => !q || c.name.toLowerCase().includes(q));

  return (
    <View style={styles.screen}>
      <BackHeader
        title="Coaches"
        subtitle={`Pod Andheri · ${coaches.length} coaches`}
        onBack={() => router.back()}
      />
      <FlatList
        contentContainerStyle={styles.content}
        data={filtered}
        keyExtractor={(c) => c.id}
        ListHeaderComponent={
          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Search coaches"
            placeholderTextColor={colors.light.muted}
            style={styles.search}
          />
        }
        renderItem={({ item }) => (
          <ListCard
            title={item.name}
            subtitle={`${item.familiesCount} families · ${item.todaySessions} sessions today`}
            trailing={null}
            onPress={() => router.push(`/coaches/${item.id}` as never)}
          />
        )}
        ItemSeparatorComponent={() => <View style={{ height: spacing.gutterSm }} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.light.surface },
  content: { padding: spacing.gutterLg, gap: spacing.gutterSm, paddingBottom: 40 },
  search: {
    minHeight: 44,
    borderRadius: radii.default,
    borderWidth: 1,
    borderColor: colors.light.border,
    backgroundColor: colors.light.surfaceCard,
    paddingHorizontal: spacing.gutterMd,
    marginBottom: spacing.gutterMd,
    ...typography.bodyMd,
    color: colors.light.onSurface,
  },
});
