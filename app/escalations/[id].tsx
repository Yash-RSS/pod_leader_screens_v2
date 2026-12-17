import { useLocalSearchParams, useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { BackHeader } from '../../components/BackHeader';
import { escalations } from '../../data/mockData';
import { colors, radii, spacing, typography } from '../../theme/tokens';

export default function EscalationDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const e = escalations.find((x) => x.id === id);

  if (!e) {
    return (
      <View style={styles.screen}>
        <BackHeader title="Escalation not found" onBack={() => router.back()} />
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <BackHeader
        title={`${e.category} · ${e.severity}`}
        subtitle={e.sourceTaskLabel}
        onBack={() => router.back()}
      />
      <ScrollView contentContainerStyle={styles.content}>
        {e.safety ? (
          <View style={styles.safety}>
            <Text style={styles.safetyText}>Safety escalation</Text>
          </View>
        ) : null}
        <View style={styles.card}>
          <Text style={styles.label}>Parent words</Text>
          <Text style={styles.body}>{e.parentWords}</Text>
          <Text style={styles.meta}>{e.context}</Text>
          <Text style={styles.meta}>Owner · {e.ownerName}</Text>
        </View>
        <View style={styles.card}>
          <Text style={styles.label}>Timeline</Text>
          {e.timeline.map((t, i) => (
            <View key={`${t.time}-${i}`} style={styles.timelineRow}>
              <Text style={styles.meta}>{t.time}</Text>
              <Text style={styles.body}>{t.text}</Text>
            </View>
          ))}
        </View>
        <Text style={styles.hint}>
          Wire Confirm parent / Add note / Resolve sheet actions with v0.
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.light.surface },
  content: { padding: spacing.gutterLg, gap: spacing.gutterMd },
  safety: {
    borderRadius: radii.default,
    backgroundColor: colors.light.destructiveSoft,
    padding: spacing.gutterMd,
  },
  safetyText: { ...typography.labelMd, color: colors.light.onDestructiveSoft },
  card: {
    borderRadius: radii.lg,
    backgroundColor: colors.light.surfaceCard,
    borderWidth: 1,
    borderColor: colors.light.border,
    padding: spacing.gutterLg,
    gap: spacing.gutterSm,
  },
  label: { ...typography.labelSm, color: colors.light.muted },
  body: { ...typography.bodyMd, color: colors.light.onSurface },
  meta: { ...typography.labelSm, color: colors.light.muted },
  timelineRow: { gap: 2, paddingTop: spacing.gutterSm, borderTopWidth: 1, borderTopColor: colors.light.border },
  hint: { ...typography.labelSm, color: colors.light.muted },
});
