export type Role = 'PL' | 'APL';

export type TaskType = 'welcome_call' | 'home_visit' | 'coach_1on1';

export type TaskStatus =
  | 'pending'
  | 'on_hold'
  | 'paused'
  | 'completed'
  | 'cancelled'
  | 'missed';

export type ActionStatus = 'pending' | 'paused' | 'completed';

export type EscalationStatus = 'open' | 'resolved';

export type SessionStatus =
  | 'pending'
  | 'started'
  | 'ended'
  | 'cancelled'
  | 'paused';

export type ActionSource =
  | 'welcome_promise'
  | 'visit_coach_action'
  | 'one_on_one_pl'
  | 'one_on_one_coach'
  | 'form_followup';

export interface Coach {
  id: string;
  name: string;
  role: string;
  phone: string;
  familiesCount: number;
  todaySessions: number;
}

export interface FamilySession {
  id: string;
  sessionNumber: number;
  date: string;
  time: string;
  status: string;
  coachFeedback: string;
  parentRating: string | null;
  parentComment: string | null;
}

export interface FamilyCycleCoach {
  coachId: string;
  coachName: string;
  sessions: FamilySession[];
}

export interface FamilyCycle {
  id: string;
  title: string;
  dates: string;
  coaches: FamilyCycleCoach[];
}

export interface Purchase {
  id: string;
  title: string;
  status: string;
  cycles: FamilyCycle[];
}

export interface Family {
  id: string;
  child: string;
  parent: string;
  parentPhone: string;
  coachId: string;
  coachName: string;
  purchases: Purchase[];
}

export interface Task {
  id: string;
  type: TaskType;
  child: string;
  parent: string;
  parentPhone: string;
  familyId: string | null;
  coachId: string;
  coachName: string;
  coachPhone: string;
  due: string;
  status: TaskStatus;
  ownerId: string;
  ownerName: string;
  sessionId: string | null;
  scheduledAt: string | null;
  track?: string;
  sessionsDone?: string;
  programCycleId?: string | null;
  visitSubtype?: string;
  formResponse: Record<string, string> | null;
}

export interface ActionItem {
  id: string;
  text: string;
  status: ActionStatus;
  due: string;
  ownerId: string;
  ownerName: string;
  ownerRole: Role;
  source: ActionSource;
  sourceTaskId: string;
  sourceTaskLabel: string;
  familyId: string | null;
  coachId: string;
  notes: string;
  completedAt: string | null;
  completedBy: string | null;
}

export interface Escalation {
  id: string;
  category: string;
  severity: 'High' | 'Medium' | 'Low';
  status: EscalationStatus;
  safety: boolean;
  due: string;
  source: string;
  sourceTaskId: string;
  sourceTaskLabel: string;
  parentWords: string;
  ownerId: string;
  ownerName: string;
  familyId: string;
  coachId: string;
  context: string;
  parentConfirmed: boolean;
  actionTaken: boolean;
  timeline: { time: string; text: string }[];
}

export interface Session {
  id: string;
  num: string;
  time: string;
  shortTime: string;
  day: string;
  weekOffset: number;
  preset: string;
  coachId: string;
  coachName: string;
  familyId: string;
  child: string;
  parent: string;
  familyLabel: string;
  status: SessionStatus;
  coachFeedback?: string;
  parentRating?: string | null;
  parentComment?: string | null;
  whoCancelled?: string;
  cancelledAt?: string;
  reason?: string;
  replacementDate?: string | null;
}

export interface RescheduleOption {
  id: string;
  time: string;
  coachName: string;
  familyLabel: string;
}

export const ACTION_TITLES: Record<ActionSource, string> = {
  welcome_promise: 'Welcome promise',
  visit_coach_action: 'Visit · coach action',
  one_on_one_pl: '1:1 · your action',
  one_on_one_coach: '1:1 · coach action',
  form_followup: 'Form follow-up',
};

export const STATUS_META: Record<string, { icon: string; label: string }> = {
  all_open: { icon: 'layers', label: 'Open' },
  open: { icon: 'layers', label: 'Open' },
  overdue: { icon: 'clock-alert', label: 'Overdue' },
  on_hold: { icon: 'pause-circle', label: 'On hold' },
  pending: { icon: 'circle-dot', label: 'Pending' },
  paused: { icon: 'pause', label: 'Paused' },
  scheduled: { icon: 'calendar-check', label: 'Booked' },
  completed: { icon: 'check-circle-2', label: 'Done' },
  cancelled: { icon: 'x-circle', label: 'Canc.' },
  missed: { icon: 'slash', label: 'Missed' },
  started: { icon: 'play-circle', label: 'Started' },
  ended: { icon: 'check-circle-2', label: 'Ended' },
  safety: { icon: 'shield-alert', label: 'Safety' },
  in_progress: { icon: 'loader', label: 'In prog.' },
  waiting_on_parent: { icon: 'clock', label: 'Waiting' },
  resolved: { icon: 'check-circle-2', label: 'Resolved' },
};
