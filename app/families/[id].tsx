import { useLocalSearchParams, useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { BackHeader } from '../../components/BackHeader';
import { MetricTile } from '../../components/MetricTile';
import { actions, escalations, families, tasks } from '../../data/mockData';
import { isOpenTask } from '../../data/helpers';
import { colors, spacing } from '../../theme/tokens';

export default function Family360Screen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const f = families.find((x) => x.id === id);

  if (!f) {
    return (
      <View style={styles.screen}>
        <BackHeader title="Family not found" onBack={() => router.back()} />
      </View>
    );
  }

  const tiles = [
    { label: 'Purchases', count: f.purchases.length, href: `/families/${id}/purchases` },
    {
      label: 'Tasks',
      count: tasks.filter((t) => t.familyId === id && isOpenTask(t)).length,
      href: `/tasks?type=all&familyId=${id}`,
    },
    {
      label: 'Escalations',
      count: escalations.filter((e) => e.familyId === id && e.status !== 'resolved').length,
      href: `/escalations?familyId=${id}`,
    },
    {
      label: 'Actions',
      count: actions.filter((a) => a.familyId === id && ['pending', 'paused'].includes(a.status)).length,
      href: `/actions?familyId=${id}`,
    },
  ];

  return (
    <View style={styles.screen}>
      <BackHeader
        title={f.child}
        subtitle={`Pod Andheri › ${f.child} · Parent: ${f.parent}`}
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
