import { useLocalSearchParams, useRouter } from 'expo-router';
import { Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { BackHeader } from '../../components/BackHeader';
import { isOpenTask, isOverdue, formatDue } from '../../data/helpers';
import { sessions, tasks } from '../../data/mockData';
import { colors, radii, spacing, typography } from '../../theme/tokens';

const TYPE_LABEL: Record<string, string> = {
  welcome_call: 'Welcome call',
  home_visit: 'Home visit',
  coach_1on1: 'Coach 1:1',
};

export default function TaskDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const t = tasks.find((x) => x.id === id);

  if (!t) {
    return (
      <View style={styles.screen}>
        <BackHeader title="Task not found" onBack={() => router.back()} />
      </View>
    );
  }

  const typeLabel = TYPE_LABEL[t.type];
  const requiresSession = t.type === 'welcome_call' || t.type === 'home_visit';
  const needsBook = requiresSession && (!t.sessionId || t.status === 'on_hold');
  const canChecklist = !requiresSession || (!!t.sessionId && t.status === 'pending');
  const coachSessions = sessions.filter((s) => s.coachId === t.coachId && s.status === 'ended').slice(0, 3);

  return (
    <View style={styles.screen}>
      <BackHeader
        title={`${typeLabel} detail`}
        subtitle={`${typeLabel} › ${t.child}`}
        onBack={() => router.back()}
      />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <View style={styles.rowBetween}>
            <View style={styles.pill}>
              <Text style={styles.pillText}>{typeLabel}</Text>
            </View>
            <Text style={styles.meta}>
              {t.sessionId && isOpenTask(t)
                ? 'Booked'
                : isOverdue(t.due, t.status)
                  ? 'Overdue'
                  : t.status}
            </Text>
          </View>

          <View style={styles.grid}>
            <Field label="Child" value={t.child} />
            <Field label="Parent" value={t.parent} />
            <Field label="Due date" value={`${formatDue(t.due)} 2026`} />
            <Field
              label="Linked session"
              value={t.scheduledAt || (requiresSession ? 'Not booked' : 'Not required')}
              valueColor={t.scheduledAt ? colors.success : colors.light.onDestructiveSoft}
            />
            {t.type !== 'coach_1on1' ? (
              <Field
                label="Parent phone"
                value={t.parentPhone || 'No number'}
                onPress={t.parentPhone ? () => Linking.openURL(`tel:${t.parentPhone}`) : undefined}
              />
            ) : null}
            <Field
              label="Coach phone"
              value={t.coachPhone || 'No number'}
              onPress={t.coachPhone ? () => Linking.openURL(`tel:${t.coachPhone}`) : undefined}
            />
          </View>
        </View>

        <View style={styles.card}>
          <Pressable onPress={() => router.push(`/coaches/${t.coachId}` as never)}>
            <Text style={styles.link}>Coach {t.coachName}</Text>
          </Pressable>
          {t.type !== 'coach_1on1' ? (
            <Pressable onPress={() => router.push(`/session-history?taskId=${t.id}` as never)}>
              <Text style={styles.linkSm}>Session history →</Text>
            </Pressable>
          ) : null}
          {coachSessions.length === 0 ? (
            <Text style={styles.muted}>No ended sessions yet.</Text>
          ) : (
            coachSessions.map((s) => (
              <View key={s.id} style={styles.sessionRow}>
                <Text style={styles.sessionText}>
                  {s.time} · {s.familyLabel}
                </Text>
                <Text style={styles.muted}>{s.parentRating || 'No rating yet'}</Text>
              </View>
            ))
          )}
        </View>

        {['completed', 'cancelled', 'missed'].includes(t.status) ? (
          <View style={styles.doneBanner}>
            <Text style={styles.doneText}>Task {t.status}</Text>
          </View>
        ) : (
          <View style={styles.actions}>
            {needsBook ? (
              <PrimaryButton
                label={t.status === 'on_hold' ? 'Reschedule' : 'Book session'}
                onPress={() => {}}
              />
            ) : null}
            {canChecklist ? (
              <PrimaryButton
                label="Open checklist"
                onPress={() => router.push(`/checklist/${t.id}` as never)}
              />
            ) : (
              <DisabledButton
                label={`Open checklist · ${t.status === 'on_hold' ? 'Reschedule first' : 'Book session first'}`}
              />
            )}
            {requiresSession && t.sessionId ? (
              <SecondaryButton label="Reschedule" onPress={() => {}} />
            ) : null}
            <DangerButton label="Cancel" onPress={() => {}} />
          </View>
        )}
      </ScrollView>
    </View>
  );
}

function Field({
  label,
  value,
  valueColor,
  onPress,
}: {
  label: string;
  value: string;
  valueColor?: string;
  onPress?: () => void;
}) {
  return (
    <View style={styles.field}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <Text
        onPress={onPress}
        style={[styles.fieldValue, valueColor ? { color: valueColor } : null, onPress ? styles.link : null]}
      >
        {value}
      </Text>
    </View>
  );
}

function PrimaryButton({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} style={styles.primaryBtn}>
      <Text style={styles.primaryBtnText}>{label}</Text>
    </Pressable>
  );
}

function SecondaryButton({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} style={styles.secondaryBtn}>
      <Text style={styles.secondaryBtnText}>{label}</Text>
    </Pressable>
  );
}

function DangerButton({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} style={styles.dangerBtn}>
      <Text style={styles.dangerBtnText}>{label}</Text>
    </Pressable>
  );
}

function DisabledButton({ label }: { label: string }) {
  return (
    <View style={styles.disabledBtn}>
      <Text style={styles.disabledBtnText}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.light.surface },
  content: { padding: spacing.gutterLg, gap: spacing.gutterMd, paddingBottom: 40 },
  card: {
    borderRadius: radii.lg,
    backgroundColor: colors.light.surfaceCard,
    borderWidth: 1,
    borderColor: colors.light.border,
    padding: spacing.gutterLg,
    gap: spacing.gutterMd,
  },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  pill: {
    paddingHorizontal: spacing.gutterSm,
    paddingVertical: 2,
    borderRadius: radii.full,
    backgroundColor: colors.light.surface2,
  },
  pillText: { ...typography.labelSm, color: colors.light.onSurface },
  meta: { ...typography.labelSm, color: colors.light.muted },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.gutterSm },
  field: { width: '47%', gap: 2 },
  fieldLabel: { ...typography.labelSm, color: colors.light.muted },
  fieldValue: { ...typography.titleSm, color: colors.light.onSurface },
  link: { ...typography.titleSm, color: colors.light.primary, textDecorationLine: 'underline' },
  linkSm: { ...typography.labelSm, color: colors.light.primary },
  muted: { ...typography.labelSm, color: colors.light.muted },
  sessionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.gutterXs,
    borderTopWidth: 1,
    borderTopColor: colors.light.border,
  },
  sessionText: { ...typography.labelSm, color: colors.light.onSurface, fontVariant: ['tabular-nums'] },
  actions: { gap: spacing.gutterSm },
  primaryBtn: {
    minHeight: 48,
    borderRadius: radii.default,
    backgroundColor: colors.light.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryBtnText: { ...typography.labelMd, color: colors.light.onAccent },
  secondaryBtn: {
    minHeight: 48,
    borderRadius: radii.default,
    backgroundColor: colors.light.surfaceCard,
    borderWidth: 1,
    borderColor: colors.light.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryBtnText: { ...typography.labelMd, color: colors.light.onSurface },
  dangerBtn: {
    minHeight: 48,
    borderRadius: radii.default,
    backgroundColor: colors.light.destructiveSoft,
    borderWidth: 1,
    borderColor: colors.light.destructive,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dangerBtnText: { ...typography.labelMd, color: colors.light.onDestructiveSoft },
  disabledBtn: {
    minHeight: 48,
    borderRadius: radii.default,
    backgroundColor: colors.light.surface2,
    borderWidth: 1,
    borderColor: colors.light.border,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.gutterMd,
  },
  disabledBtnText: { ...typography.labelMd, color: colors.light.muted, textAlign: 'center' },
  doneBanner: {
    borderRadius: radii.default,
    backgroundColor: colors.light.surface2,
    padding: spacing.gutterMd,
    alignItems: 'center',
  },
  doneText: { ...typography.labelMd, color: colors.light.onSurface },
});
