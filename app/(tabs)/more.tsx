import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radii, spacing, typography } from '../../theme/tokens';

export default function MoreScreen() {
  const router = useRouter();

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.title}>More</Text>
        <Text style={styles.subtitle}>Pod Andheri · Tools & mode</Text>
      </View>

      <View style={styles.card}>
        <Pressable style={styles.row} onPress={() => router.push('/sessions')}>
          <Text style={styles.rowTitle}>Sessions board</Text>
          <Text style={styles.chevron}>›</Text>
        </Pressable>
        <View style={styles.divider} />
        <Pressable style={styles.row} onPress={() => {}}>
          <Text style={[styles.rowTitle, { color: colors.light.destructive }]}>Raise escalation</Text>
          <Text style={styles.chevron}>›</Text>
        </Pressable>
      </View>

      <View style={[styles.card, styles.controls]}>
        <Text style={styles.sectionTitle}>Prototype Controls</Text>
        <Text style={styles.meta}>Leader role · PL Amulya (Full pod)</Text>
        <Text style={styles.meta}>Appearance · Light mode</Text>
        <Text style={styles.meta}>Wire role/dark toggles + reset in AppContext when expanding with v0.</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.light.surface,
    paddingHorizontal: spacing.gutterLg,
    paddingTop: spacing.gutterXl,
    gap: spacing.gutterMd,
  },
  header: { marginBottom: spacing.gutterMd },
  title: { ...typography.headlineLg, color: colors.light.onSurface },
  subtitle: { ...typography.labelSm, color: colors.light.muted, marginTop: 4 },
  card: {
    borderRadius: radii.lg,
    backgroundColor: colors.light.surfaceCard,
    borderWidth: 1,
    borderColor: colors.light.border,
    overflow: 'hidden',
  },
  controls: { padding: spacing.gutterLg, gap: spacing.gutterSm },
  row: {
    minHeight: 52,
    paddingHorizontal: spacing.gutterLg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  rowTitle: { ...typography.titleSm, color: colors.light.onSurface },
  chevron: { fontSize: 22, color: colors.light.muted },
  divider: { height: 1, backgroundColor: colors.light.border },
  sectionTitle: { ...typography.titleSm, color: colors.light.onSurface },
  meta: { ...typography.labelSm, color: colors.light.muted },
});
