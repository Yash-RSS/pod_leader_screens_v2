import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { FlatList, StyleSheet, Text, TextInput, View } from 'react-native';
import { BackHeader } from '../../components/BackHeader';
import { ListCard } from '../../components/ListCard';
import { StatusBanner } from '../../components/StatusBanner';
import { formatDue, scopeWork } from '../../data/helpers';
import { escalations as allEscalations } from '../../data/mockData';
import { colors, radii, spacing, typography } from '../../theme/tokens';

export default function EscalationsScreen() {
  const router = useRouter();
  const [status, setStatus] = useState('open');
  const [search, setSearch] = useState('');
  const list = useMemo(() => scopeWork(allEscalations, 'PL'), []);

  const filtered = list.filter((e) => {
    const sOk = status === 'open' ? e.status !== 'resolved' : e.status === status;
    const q = search.trim().toLowerCase();
    const qOk =
      !q ||
      e.category.toLowerCase().includes(q) ||
      e.parentWords.toLowerCase().includes(q) ||
      e.ownerName.toLowerCase().includes(q);
    return sOk && qOk;
  });

  const segments = [
    { val: 'open', label: 'Open', count: list.filter((e) => e.status !== 'resolved').length },
    {
      val: 'safety',
      label: 'Safety',
      count: list.filter((e) => e.safety && e.status !== 'resolved').length,
      tone: 'danger' as const,
    },
    {
      val: 'resolved',
      label: 'Resolved',
      count: list.filter((e) => e.status === 'resolved').length,
      tone: 'success' as const,
    },
  ];

  const display =
    status === 'safety'
      ? filtered.filter((e) => e.safety)
      : filtered;

  return (
    <View style={styles.screen}>
      <BackHeader title="Escalations" subtitle="Pod Andheri · As of today" onBack={() => router.back()} />
      <FlatList
        contentContainerStyle={styles.content}
        data={display}
        keyExtractor={(i) => i.id}
        ListHeaderComponent={
          <View style={styles.headerBlock}>
            <StatusBanner segments={segments} activeVal={status} onSelect={setStatus} />
            <TextInput
              value={search}
              onChangeText={setSearch}
              placeholder="Search escalations…"
              placeholderTextColor={colors.light.muted}
              style={styles.search}
            />
          </View>
        }
        renderItem={({ item }) => (
          <ListCard
            title={`${item.category} · ${item.severity}`}
            subtitle={`${formatDue(item.due)} · ${item.sourceTaskLabel}`}
            badge={item.safety ? 'Safety' : undefined}
            onPress={() => router.push(`/escalations/${item.id}` as never)}
          />
        )}
        ItemSeparatorComponent={() => <View style={{ height: spacing.gutterSm }} />}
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
});
