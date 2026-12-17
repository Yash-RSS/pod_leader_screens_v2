import { useLocalSearchParams, useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { BackHeader } from '../../components/BackHeader';
import { tasks } from '../../data/mockData';
import { colors, radii, spacing, typography } from '../../theme/tokens';

/**
 * Checklist screens — field schemas live in Stitch code.html renderChecklist().
 * Ask v0 to fully implement Welcome Call / Home Visit / Coach 1:1 forms.
 */
export default function ChecklistScreen() {
  const router = useRouter();
  const { id, readOnly } = useLocalSearchParams<{ id: string; readOnly?: string }>();
  const t = tasks.find((x) => x.id === id);
  const isReadOnly = readOnly === '1' || readOnly === 'true';

  if (!t) {
    return (
      <View style={styles.screen}>
        <BackHeader title="Checklist" onBack={() => router.back()} />
      </View>
    );
  }

  if (isReadOnly) {
    return (
      <View style={styles.screen}>
        <BackHeader title="Submitted form" subtitle={`${t.child} · ${t.coachName}`} onBack={() => router.back()} />
        <ScrollView contentContainerStyle={styles.content}>
          {!t.formResponse ? (
            <Text style={styles.muted}>No form submitted yet</Text>
          ) : (
            <View style={styles.card}>
              {Object.entries(t.formResponse).map(([k, v]) => (
                <View key={k} style={styles.row}>
                  <Text style={styles.label}>{k}</Text>
                  <Text style={styles.value}>{v}</Text>
                </View>
              ))}
            </View>
          )}
        </ScrollView>
      </View>
    );
  }

  const titles: Record<string, string> = {
    welcome_call: 'Welcome Call – Pod Leader (short form)',
    home_visit: 'Home Visit – Pod Leader (short form)',
    coach_1on1: 'Coach One-to-One – Pod Leader (short form)',
  };

  return (
    <View style={styles.screen}>
      <BackHeader title={titles[t.type] || 'Checklist'} subtitle={t.child} onBack={() => router.back()} />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <Text style={styles.value}>
            Implement full {t.type} form fields from Stitch (selects, multi-select chips, required validation, sticky Submit).
          </Text>
          <Text style={styles.muted}>Coach: {t.coachName} · Track: {t.track || '—'}</Text>
        </View>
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
  row: {
    paddingBottom: spacing.gutterXs,
    borderBottomWidth: 1,
    borderBottomColor: colors.light.border,
    gap: 2,
  },
  label: { ...typography.labelSm, color: colors.light.muted },
  value: { ...typography.bodyMd, color: colors.light.onSurface },
  muted: { ...typography.labelSm, color: colors.light.muted },
});
