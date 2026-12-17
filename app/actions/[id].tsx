import { useLocalSearchParams, useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { BackHeader } from '../../components/BackHeader';
import { formatDue } from '../../data/helpers';
import { actions } from '../../data/mockData';
import { ACTION_TITLES } from '../../data/types';
import { colors, radii, spacing, typography } from '../../theme/tokens';

export default function ActionDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const a = actions.find((x) => x.id === id);

  if (!a) {
    return (
      <View style={styles.screen}>
        <BackHeader title="Action not found" onBack={() => router.back()} />
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <BackHeader
        title={ACTION_TITLES[a.source]}
        subtitle={a.sourceTaskLabel}
        onBack={() => router.back()}
      />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <Text style={styles.body}>{a.text}</Text>
          <Text style={styles.meta}>Due {formatDue(a.due)} · {a.ownerName}</Text>
          <Text style={styles.meta}>Status · {a.status}</Text>
        </View>
        <Text style={styles.hint}>
          Wire Complete / Pause / Notes actions in AppContext when finishing with v0.
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.light.surface },
  content: { padding: spacing.gutterLg, gap: spacing.gutterMd },
  card: {
    borderRadius: radii.lg,
    backgroundColor: colors.light.surfaceCard,
    borderWidth: 1,
    borderColor: colors.light.border,
    padding: spacing.gutterLg,
    gap: spacing.gutterSm,
  },
  body: { ...typography.bodyMd, color: colors.light.onSurface },
  meta: { ...typography.labelSm, color: colors.light.muted },
  hint: { ...typography.labelSm, color: colors.light.muted },
});
