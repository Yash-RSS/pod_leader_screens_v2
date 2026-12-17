import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radii, spacing, typography } from '../theme/tokens';

type Props = {
  label: string;
  count: number;
  icon?: React.ReactNode;
  safetyCount?: number;
  onPress?: () => void;
};

export function MetricTile({ label, count, icon, safetyCount = 0, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.tile, pressed && styles.pressed]}
      accessibilityRole="button"
    >
      {safetyCount > 0 ? (
        <View style={styles.safetyBadge}>
          <Text style={styles.safetyText}>{safetyCount} safety</Text>
        </View>
      ) : null}
      {icon}
      <Text style={[styles.count, count === 0 && styles.countMuted]}>{count}</Text>
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  tile: {
    flex: 1,
    aspectRatio: 1,
    borderRadius: radii.lg,
    backgroundColor: colors.light.surfaceCard,
    borderWidth: 1,
    borderColor: colors.light.border,
    padding: spacing.gutterLg,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.gutterXs,
  },
  pressed: { transform: [{ scale: 0.98 }] },
  safetyBadge: {
    position: 'absolute',
    top: spacing.gutterSm,
    right: spacing.gutterSm,
    paddingHorizontal: spacing.gutterSm,
    paddingVertical: 2,
    borderRadius: radii.full,
    backgroundColor: colors.light.destructiveSoft,
  },
  safetyText: {
    ...typography.labelSm,
    color: colors.light.onDestructiveSoft,
    fontVariant: ['tabular-nums'],
  },
  count: {
    ...typography.heroMetric,
    color: colors.light.onSurface,
    fontVariant: ['tabular-nums'],
  },
  countMuted: { color: colors.light.muted },
  label: {
    ...typography.labelSm,
    color: colors.light.muted,
    textAlign: 'center',
  },
});
