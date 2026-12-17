import { useLocalSearchParams, useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { FlatList, StyleSheet, Text, TextInput, View } from 'react-native';
import { BackHeader } from '../../components/BackHeader';
import { ListCard } from '../../components/ListCard';
import { StatusBanner } from '../../components/StatusBanner';
import { formatDue, isOpenTask, isOverdue, scopeWork } from '../../data/helpers';
import { tasks as allTasks } from '../../data/mockData';
import type { TaskType } from '../../data/types';
import { colors, radii, spacing, typography } from '../../theme/tokens';

const TITLES: Record<string, string> = {
  welcome_call: 'Welcome calls',
  home_visit: 'Home visits',
  coach_1on1: 'Coach 1:1s',
  all: 'Tasks',
};

export default function TasksScreen() {
  const router = useRouter();
  const { type = 'all', coachId, familyId } = useLocalSearchParams<{
    type?: string;
    coachId?: string;
    familyId?: string;
  }>();
  const [status, setStatus] = useState('all_open');
  const [search, setSearch] = useState('');

  const list = useMemo(() => {
    let items = scopeWork(allTasks, 'PL');
    if (type && type !== 'all') items = items.filter((t) => t.type === (type as TaskType));
    if (coachId) items = items.filter((t) => t.coachId === coachId);
    if (familyId) items = items.filter((t) => t.familyId === familyId);
    return items;
  }, [type, coachId, familyId]);

  const filtered = list.filter((t) => {
    const statusOk =
      status === 'all_open'
        ? isOpenTask(t)
        : status === 'overdue'
          ? isOverdue(t.due, t.status)
          : status === 'scheduled'
            ? isOpenTask(t) && !!t.sessionId
            : t.status === status;
    const q = search.trim().toLowerCase();
    const qOk =
      !q ||
      t.child.toLowerCase().includes(q) ||
      t.parent.toLowerCase().includes(q) ||
      t.coachName.toLowerCase().includes(q);
    return statusOk && qOk;
  });

  const segments = [
    { val: 'all_open', label: 'Open', count: list.filter(isOpenTask).length },
    {
      val: 'overdue',
      label: 'Overdue',
      count: list.filter((t) => isOverdue(t.due, t.status)).length,
      tone: 'danger' as const,
    },
    { val: 'on_hold', label: 'On hold', count: list.filter((t) => t.status === 'on_hold').length },
    { val: 'pending', label: 'Pending', count: list.filter((t) => t.status === 'pending').length },
    {
      val: 'completed',
      label: 'Done',
      count: list.filter((t) => t.status === 'completed').length,
      tone: 'success' as const,
    },
  ];

  return (
    <View style={styles.screen}>
      <BackHeader
        title={TITLES[type] || 'Tasks'}
        subtitle="Pod Andheri · As of today"
        onBack={() => router.back()}
      />
      <FlatList
        contentContainerStyle={styles.content}
        data={filtered}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={
          <View style={styles.headerBlock}>
            <StatusBanner segments={segments} activeVal={status} onSelect={setStatus} />
            <TextInput
              value={search}
              onChangeText={setSearch}
              placeholder="Search child, parent, coach…"
              placeholderTextColor={colors.light.muted}
              style={styles.search}
            />
          </View>
        }
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyText}>No tasks match this filter.</Text>
          </View>
        }
        renderItem={({ item }) => {
          const overdue = isOverdue(item.due, item.status);
          return (
            <ListCard
              title={`${item.child} · ${item.parent}`}
              subtitle={`Due ${formatDue(item.due)} · ${item.coachName}`}
              badge={item.ownerId === 'apl_priya' ? 'Owner: APL Priya' : undefined}
              trailing={
                <View
                  style={[
                    styles.statusDot,
                    overdue
                      ? styles.overdue
                      : item.sessionId
                        ? styles.booked
                        : styles.neutral,
                  ]}
                />
              }
              onPress={() => router.push(`/tasks/${item.id}`)}
            />
          );
        }}
        ItemSeparatorComponent={() => <View style={{ height: spacing.gutterSm }} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.light.surface },
  content: { padding: spacing.gutterLg, gap: spacing.gutterSm, paddingBottom: 40 },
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
  empty: {
    borderRadius: radii.lg,
    backgroundColor: colors.light.surface2,
    borderWidth: 1,
    borderColor: colors.light.border,
    padding: spacing.gutterLg,
    alignItems: 'center',
  },
  emptyText: { ...typography.labelMd, color: colors.light.muted },
  statusDot: {
    width: 36,
    height: 36,
    borderRadius: 18,
  },
  overdue: { backgroundColor: colors.light.destructiveSoft },
  booked: { backgroundColor: colors.successSoft },
  neutral: { backgroundColor: colors.light.surface2 },
});
