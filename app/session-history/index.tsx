import { useLocalSearchParams, useRouter } from 'expo-router';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { BackHeader } from '../../components/BackHeader';
import { ListCard } from '../../components/ListCard';
import { families, sessions, tasks } from '../../data/mockData';
import { colors, spacing, typography } from '../../theme/tokens';

export default function SessionHistoryScreen() {
  const router = useRouter();
  const { taskId } = useLocalSearchParams<{ taskId: string }>();
  const t = tasks.find((x) => x.id === taskId);
  const fam = families.find((f) => f.id === t?.familyId);

  let rows: { id: string; title: string; subtitle: string; rating?: string | null }[] = [];
  let scopeNote = '';

  if (fam && fam.purchases[0]?.cycles[0]) {
    rows = fam.purchases[0].cycles[0].coaches.flatMap((co) =>
      co.sessions.map((s) => ({
        id: s.id,
        title: `${s.date} · ${s.time}`,
        subtitle: co.coachName,
        rating: s.parentRating,
      })),
    );
  } else if (t) {
    rows = sessions
      .filter((s) => s.familyId === t.familyId)
      .map((s) => ({
        id: s.id,
        title: `${s.time} · ${s.familyLabel}`,
        subtitle: s.coachName,
        rating: s.parentRating,
      }));
  }

  if (t?.type === 'welcome_call') {
    rows = rows.slice(0, 3);
    scopeNote = `Last 3 sessions · ${t.child}`;
  } else if (t) {
    scopeNote = t.programCycleId
      ? `Cycle ${t.programCycleId.toUpperCase()} · ${t.child}`
      : `Past sessions · ${t.child}`;
  }

  return (
    <View style={styles.screen}>
      <BackHeader title="Session history" subtitle={scopeNote} onBack={() => router.back()} />
      <FlatList
        contentContainerStyle={styles.content}
        data={rows}
        keyExtractor={(r) => r.id}
        renderItem={({ item }) => (
          <ListCard
            title={item.title}
            subtitle={item.subtitle}
            badge={item.rating ? `${item.rating} ★` : 'No rating yet'}
          />
        )}
        ItemSeparatorComponent={() => <View style={{ height: spacing.gutterSm }} />}
        ListEmptyComponent={<Text style={styles.empty}>No sessions yet.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.light.surface },
  content: { padding: spacing.gutterLg, paddingBottom: 40 },
  empty: { ...typography.labelMd, color: colors.light.muted, textAlign: 'center', marginTop: 24 },
});
