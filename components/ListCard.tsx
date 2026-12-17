import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radii, spacing, typography } from '../theme/tokens';

type Props = {
  title: string;
  subtitle?: string;
  badge?: string;
  trailing?: React.ReactNode;
  onPress?: () => void;
};

export function ListCard({ title, subtitle, badge, trailing, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <View style={styles.body}>
        <Text style={styles.title}>{title}</Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
        {badge ? (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{badge}</Text>
          </View>
        ) : null}
      </View>
      {trailing}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.gutterSm,
    padding: spacing.gutterMd,
    borderRadius: radii.default,
    backgroundColor: colors.light.surfaceCard,
    borderWidth: 1,
    borderColor: colors.light.border,
  },
  pressed: { transform: [{ scale: 0.98 }] },
  body: { flex: 1, minWidth: 0 },
  title: { ...typography.titleSm, color: colors.light.onSurface },
  subtitle: {
    ...typography.labelSm,
    color: colors.light.muted,
    marginTop: 2,
    fontVariant: ['tabular-nums'],
  },
  badge: {
    alignSelf: 'flex-start',
    marginTop: 4,
    paddingHorizontal: spacing.gutterSm,
    paddingVertical: 2,
    borderRadius: radii.full,
    backgroundColor: colors.accentSoft,
  },
  badgeText: { ...typography.labelSm, color: colors.onAccentSoft },
});
