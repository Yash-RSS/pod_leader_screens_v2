import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radii, spacing, typography } from '../theme/tokens';

type Props = {
  title: string;
  subtitle?: string;
  onBack?: () => void;
  right?: React.ReactNode;
};

export function BackHeader({ title, subtitle, onBack, right }: Props) {
  return (
    <View style={styles.header}>
      <Pressable
        onPress={onBack}
        accessibilityLabel="Go back"
        style={({ pressed }) => [styles.backBtn, pressed && { opacity: 0.85 }]}
      >
        <Text style={styles.backIcon}>←</Text>
      </Pressable>
      <View style={styles.textBlock}>
        {subtitle ? <Text style={styles.subtitle} numberOfLines={1}>{subtitle}</Text> : null}
        <Text style={styles.title} numberOfLines={1}>{title}</Text>
      </View>
      {right}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.gutterMd,
    paddingHorizontal: spacing.gutterLg,
    paddingTop: spacing.gutterLg,
    paddingBottom: spacing.gutterMd,
    borderBottomWidth: 1,
    borderBottomColor: colors.light.border,
    backgroundColor: colors.light.surface,
  },
  backBtn: {
    width: 44,
    height: 44,
    borderRadius: radii.default,
    backgroundColor: colors.light.surfaceCard,
    borderWidth: 1,
    borderColor: colors.light.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: { fontSize: 20, color: colors.light.onSurface },
  textBlock: { flex: 1, minWidth: 0 },
  subtitle: { ...typography.labelSm, color: colors.light.muted },
  title: { ...typography.headlineMd, color: colors.light.onSurface },
});
