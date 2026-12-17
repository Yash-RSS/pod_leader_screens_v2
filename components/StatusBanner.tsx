import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radii, spacing, typography } from '../theme/tokens';

export type BannerSegment = {
  val: string;
  label: string;
  count: number;
  tone?: 'danger' | 'success';
};

type Props = {
  segments: BannerSegment[];
  activeVal: string;
  onSelect: (val: string) => void;
};

export function StatusBanner({ segments, activeVal, onSelect }: Props) {
  return (
    <View style={styles.wrap}>
      {segments.map((seg) => {
        const active = activeVal === seg.val;
        return (
          <Pressable
            key={seg.val}
            onPress={() => onSelect(seg.val)}
            style={[styles.seg, active && styles.segActive]}
          >
            <Text style={[styles.count, active && styles.onActive]}>{seg.count}</Text>
            <Text
              style={[
                styles.label,
                active && styles.onActive,
                !active && seg.tone === 'danger' && { color: colors.light.onDestructiveSoft },
                !active && seg.tone === 'success' && { color: colors.success },
              ]}
            >
              {seg.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    gap: spacing.gutterXs,
    padding: spacing.gutterXs,
    borderRadius: radii.lg,
    backgroundColor: colors.light.surfaceCard,
    borderWidth: 1,
    borderColor: colors.light.border,
  },
  seg: {
    flex: 1,
    minHeight: 56,
    borderRadius: radii.default,
    paddingVertical: spacing.gutterXs,
    paddingHorizontal: 4,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  segActive: {
    backgroundColor: colors.light.accent,
  },
  count: {
    ...typography.titleSm,
    color: colors.light.onSurface,
    fontVariant: ['tabular-nums'],
  },
  label: {
    ...typography.labelSm,
    color: colors.light.muted,
  },
  onActive: {
    color: colors.light.onAccent,
  },
});
