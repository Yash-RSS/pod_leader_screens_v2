import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { FlatList, StyleSheet, Text, TextInput, View } from 'react-native';
import { BackHeader } from '../../components/BackHeader';
import { StatusBanner } from '../../components/StatusBanner';
import { coaches, sessions } from '../../data/mockData';
import { colors, radii, spacing, typography } from '../../theme/tokens';

const STATUS_COLORS: Record<string, { bg: string; fg: string; border: string }> = {
  pending: { bg: colors.light.surface2, fg: colors.light.onSurface, border: colors.light.border },
  started: { bg: colors.accentSoft, fg: colors.onAccentSoft, border: colors.accentAmber },
  ended: { bg: colors.successSoft, fg: colors.onSuccessSoft, border: colors.success },
  cancelled: { bg: colors.light.destructiveSoft, fg: colors.light.onDestructiveSoft, border: colors.light.destructive },
  paused: { bg: colors.light.surface2, fg: colors.light.muted, border: colors.light.border },
};

export default function SessionsScreen() {
  const router = useRouter();
  const [status, setStatus] = useState('all');
  const [search, setSearch] = useState('');

  const list = useMemo(() => {
    const q = search.trim().toLowerCase();
    return sessions.filter((s) => {
      const stOk = status === 'all' || s.status === status;
      const qOk =
        !q ||
        s.coachName.toLowerCase().includes(q) ||
        s.familyLabel.toLowerCase().includes(q);
      return stOk && qOk;
    });
  }, [status, search]);

  const sortedCoaches = [...coaches].sort((a, b) => a.name.localeCompare(b.name));
  const segments = [
    { val: 'all', label: 'All', count: sessions.length },
    { val: 'pending', label: 'Pending', count: sessions.filter((s) => s.status === 'pending').length },
    { val: 'started', label: 'Started', count: sessions.filter((s) => s.status === 'started').length },
    {
      val: 'ended',
      label: 'Ended',
      count: sessions.filter((s) => s.status === 'ended').length,
      tone: 'success' as const,
    },
    {
      val: 'cancelled',
      label: 'Canc.',
      count: sessions.filter((s) => s.status === 'cancelled').length,
      tone: 'danger' as const,
    },
  ];

  const rows = sortedCoaches
    .map((c) => ({ coach: c, sessions: list.filter((s) => s.coachId === c.id) }))
    .filter((r) => r.sessions.length > 0);

  return (
    <View style={styles.screen}>
      <BackHeader title="Sessions" subtitle="Pod Andheri · Today" onBack={() => router.back()} />
      <FlatList
        contentContainerStyle={styles.content}
        data={rows}
        keyExtractor={(r) => r.coach.id}
        ListHeaderComponent={
          <View style={styles.headerBlock}>
            <StatusBanner segments={segments} activeVal={status} onSelect={setStatus} />
            <TextInput
              value={search}
              onChangeText={setSearch}
              placeholder="Search coach or family…"
              placeholderTextColor={colors.light.muted}
              style={styles.search}
            />
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.coachName}>{item.coach.name}</Text>
              <Text style={styles.count}>{item.sessions.length} sessions</Text>
            </View>
            <View style={styles.chips}>
              {item.sessions.map((s) => {
                const tone = STATUS_COLORS[s.status] || STATUS_COLORS.pending;
                return (
                  <View
                    key={s.id}
                    style={[styles.chip, { backgroundColor: tone.bg, borderColor: tone.border }]}
                  >
                    <Text style={[styles.chipText, { color: tone.fg }]}>{s.shortTime || s.time}</Text>
                  </View>
                );
              })}
            </View>
          </View>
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
  card: {
    borderRadius: radii.lg,
    backgroundColor: colors.light.surfaceCard,
    borderWidth: 1,
    borderColor: colors.light.border,
    padding: spacing.gutterMd,
    gap: spacing.gutterSm,
  },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  coachName: { ...typography.titleSm, color: colors.light.onSurface },
  count: { ...typography.labelSm, color: colors.light.muted, fontVariant: ['tabular-nums'] },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.gutterXs },
  chip: {
    paddingHorizontal: spacing.gutterSm,
    paddingVertical: 4,
    borderRadius: radii.default,
    borderWidth: 1,
  },
  chipText: { ...typography.labelSm, fontVariant: ['tabular-nums'] },
});
