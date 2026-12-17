import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { FlatList, StyleSheet, Text, TextInput, View } from 'react-native';
import { BackHeader } from '../../components/BackHeader';
import { ListCard } from '../../components/ListCard';
import { StatusBanner } from '../../components/StatusBanner';
import { formatDue, isOverdue, scopeWork } from '../../data/helpers';
import { actions as allActions } from '../../data/mockData';
import { ACTION_TITLES } from '../../data/types';
import { colors, radii, spacing, typography } from '../../theme/tokens';

export default function ActionsScreen() {
  const router = useRouter();
  const [status, setStatus] = useState('open');
  const [search, setSearch] = useState('');
  const list = useMemo(() => scopeWork(allActions, 'PL'), []);

  const filtered = list.filter((a) => {
    const sOk =
      status === 'open'
        ? ['pending', 'paused'].includes(a.status)
        : status === 'overdue'
          ? isOverdue(a.due, a.status)
          : a.status === status;
    const title = ACTION_TITLES[a.source] || a.source;
    const q = search.trim().toLowerCase();
    const qOk = !q || title.toLowerCase().includes(q) || a.ownerName.toLowerCase().includes(q);
    return sOk && qOk;
  });

  const segments = [
    {
      val: 'open',
      label: 'Open',
      count: list.filter((a) => ['pending', 'paused'].includes(a.status)).length,
    },
    {
      val: 'overdue',
      label: 'Overdue',
      count: list.filter((a) => isOverdue(a.due, a.status)).length,
      tone: 'danger' as const,
    },
    { val: 'paused', label: 'Paused', count: list.filter((a) => a.status === 'paused').length },
    {
      val: 'completed',
      label: 'Done',
      count: list.filter((a) => a.status === 'completed').length,
      tone: 'success' as const,
    },
  ];

  return (
    <View style={styles.screen}>
      <BackHeader title="Actions" subtitle="Pod Andheri · As of today" onBack={() => router.back()} />
      <FlatList
        contentContainerStyle={styles.content}
        data={filtered}
        keyExtractor={(i) => i.id}
        ListHeaderComponent={
          <View style={styles.headerBlock}>
            <StatusBanner segments={segments} activeVal={status} onSelect={setStatus} />
            <TextInput
              value={search}
              onChangeText={setSearch}
              placeholder="Search actions…"
              placeholderTextColor={colors.light.muted}
              style={styles.search}
            />
          </View>
        }
        renderItem={({ item }) => (
          <ListCard
            title={ACTION_TITLES[item.source] || item.source}
            subtitle={`Due ${formatDue(item.due)} · ${item.ownerName}`}
            onPress={() => router.push(`/actions/${item.id}` as never)}
          />
        )}
        ItemSeparatorComponent={() => <View style={{ height: spacing.gutterSm }} />}
        ListEmptyComponent={<Text style={styles.empty}>No actions match this filter.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.light.surface },
  content: { padding: spacing.gutterLg, paddingBottom: 40 },
  headerBlock: { gap: spacing.gutterMd, marginBottom: spacing.gutterMd },
  search: {
    minHeight: 44,
    borderRadius: radii.default,
    borderWidth: 1,
    borderColor: colors.light.border,
    backgroundColor: colors.light.surfaceCard,
    paddingHorizontal: spacing.gutterMd,
    ...typography.bodyMd,
    color: colors.light.onSurface,
  },
  empty: { ...typography.labelMd, color: colors.light.muted, textAlign: 'center', marginTop: 24 },
});
