import { useLocalSearchParams, useRouter } from 'expo-router';
import { View, StyleSheet, Text } from 'react-native';
import { BackHeader } from '../../components/BackHeader';
import { MetricTile } from '../../components/MetricTile';
import {
  actions,
  coaches,
  escalations,
  families,
  sessions,
  tasks,
} from '../../data/mockData';
import { isOpenTask } from '../../data/helpers';
import { colors, spacing, typography } from '../../theme/tokens';

export default function CoachHubScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const c = coaches.find((x) => x.id === id);

  if (!c) {
    return (
      <View style={styles.screen}>
        <BackHeader title="Coach not found" onBack={() => router.back()} />
      </View>
    );
  }

  const tiles = [
    {
      label: 'Sessions',
      count: sessions.filter((s) => s.coachId === id).length,
      href: `/sessions?coachId=${id}`,
    },
    {
      label: 'Families',
      count: families.filter((f) => f.coachId === id).length,
      href: `/families?coachId=${id}`,
    },
    {
      label: 'Tasks',
      count: tasks.filter((t) => t.coachId === id && isOpenTask(t)).length,
      href: `/tasks?type=all&coachId=${id}`,
    },
    {
      label: 'Escalations',
      count: escalations.filter((e) => e.coachId === id && e.status !== 'resolved').length,
      href: `/escalations?coachId=${id}`,
    },
    {
      label: 'Actions',
      count: actions.filter((a) => a.coachId === id && ['pending', 'paused'].includes(a.status)).length,
      href: `/actions?coachId=${id}`,
    },
  ];

  return (
    <View style={styles.screen}>
      <BackHeader
        title={c.name}
        subtitle={`${c.role} · ${c.phone || 'No number'}`}
        onBack={() => router.back()}
      />
      <View style={styles.grid}>
        {tiles.map((t) => (
          <View key={t.label} style={styles.item}>
            <MetricTile label={t.label} count={t.count} onPress={() => router.push(t.href as never)} />
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.light.surface },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.gutterMd,
    padding: spacing.gutterLg,
  },
  item: { width: '47%', flexGrow: 1 },
});
