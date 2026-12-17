import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { MetricTile } from '../../components/MetricTile';
import { actions, coaches, escalations, families, sessions, tasks } from '../../data/mockData';
import { getTodayCounts } from '../../data/helpers';
import { colors, radii, spacing, typography } from '../../theme/tokens';

const ROLE: 'PL' | 'APL' = 'PL';

export default function TodayScreen() {
  const router = useRouter();
  const c = getTodayCounts(
    tasks,
    actions,
    escalations,
    sessions.length,
    coaches.length,
    families.length,
    ROLE,
  );

  const tiles = [
    { key: 'welcome', label: 'Welcome call', count: c.welcome, href: '/tasks?type=welcome_call' },
    { key: 'visits', label: 'Home Visits', count: c.visits, href: '/tasks?type=home_visit' },
    { key: '1on1', label: '1:1', count: c.oneOnOne, href: '/tasks?type=coach_1on1' },
    { key: 'actions', label: 'Actions', count: c.openActions, href: '/actions' },
    {
      key: 'escalations',
      label: 'Escalations',
      count: c.openEscs,
      href: '/escalations',
      safety: c.safetyCount,
    },
    { key: 'sessions', label: 'Sessions', count: c.sessions, href: '/sessions' },
    { key: 'coaches', label: 'Coaches', count: c.coaches, href: '/coaches' },
    { key: 'families', label: 'Families', count: c.families, href: '/families' },
  ] as const;

  const allZero =
    c.welcome === 0 && c.visits === 0 && c.oneOnOne === 0 && c.openActions === 0 && c.openEscs === 0;

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={styles.titleRow}>
            <Text style={styles.title}>Pod Andheri</Text>
            <View style={styles.rolePill}>
              <Text style={styles.roleText}>{ROLE === 'APL' ? 'APL · My work' : 'PL'}</Text>
            </View>
          </View>
          <Text style={styles.asOf}>As of today · 16 Dec</Text>
        </View>
        <View style={styles.headerRight}>
          <Text style={styles.userName}>{ROLE === 'APL' ? 'Priya' : 'Amulya Dubey'}</Text>
          <Text style={styles.podId}>POD-AND-04</Text>
        </View>
      </View>

      <View style={styles.grid}>
        {tiles.map((t) => (
          <View key={t.key} style={styles.gridItem}>
            <MetricTile
              label={t.label}
              count={t.count}
              safetyCount={'safety' in t ? t.safety : 0}
              onPress={() => router.push(t.href as never)}
            />
          </View>
        ))}
      </View>

      {allZero ? (
        <View style={styles.emptyBanner}>
          <Text style={styles.emptyText}>Nothing due — check Coaches or Families.</Text>
        </View>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.light.surface },
  content: {
    paddingHorizontal: spacing.gutterLg,
    paddingTop: spacing.gutterXl,
    paddingBottom: 32,
    gap: spacing.gutterMd,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: spacing.gutterSm,
    marginBottom: spacing.gutterMd,
  },
  headerLeft: { flex: 1, gap: 2 },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.gutterSm },
  title: { ...typography.headlineLg, color: colors.light.onSurface },
  rolePill: {
    paddingHorizontal: spacing.gutterSm,
    paddingVertical: 2,
    borderRadius: radii.full,
    backgroundColor: colors.light.surface2,
    borderWidth: 1,
    borderColor: colors.light.border,
  },
  roleText: { ...typography.labelSm, color: colors.light.onSurface },
  asOf: { ...typography.labelMd, color: colors.light.muted, fontVariant: ['tabular-nums'] },
  headerRight: { alignItems: 'flex-end' },
  userName: { ...typography.labelSm, color: colors.light.muted },
  podId: { ...typography.monoId, color: colors.light.muted, fontFamily: 'monospace' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.gutterMd },
  gridItem: { width: '47%', flexGrow: 1 },
  emptyBanner: {
    borderRadius: radii.default,
    backgroundColor: colors.light.surface2,
    borderWidth: 1,
    borderColor: colors.light.border,
    paddingHorizontal: spacing.gutterLg,
    paddingVertical: spacing.gutterMd,
  },
  emptyText: { ...typography.labelMd, color: colors.light.onSurface },
});
