import { TODAY } from './mockData';
import type { Role, Task } from './types';

export function isOpenTask(t: { status: string }): boolean {
  return ['pending', 'on_hold', 'paused'].includes(t.status);
}

export function scopeWork<T extends { ownerId: string }>(items: T[], role: Role): T[] {
  return role === 'APL' ? items.filter((i) => i.ownerId === 'apl_priya') : items;
}

export function formatDue(d?: string | null): string {
  if (!d) return 'No due';
  const [, m, day] = d.split('-');
  const months: Record<string, string> = { '12': 'Dec', '11': 'Nov', '01': 'Jan' };
  return `${parseInt(day, 10)} ${months[m] || m}`;
}

export function isOverdue(d: string | null | undefined, status: string): boolean {
  return !!d && d < TODAY && !['completed', 'missed', 'cancelled', 'resolved'].includes(status);
}

export function getTodayCounts(
  tasks: Task[],
  actions: { ownerId: string; status: string }[],
  escalations: { ownerId: string; status: string; safety: boolean }[],
  sessionsCount: number,
  coachesCount: number,
  familiesCount: number,
  role: Role,
) {
  const scopedTasks = scopeWork(tasks, role);
  const scopedActions = scopeWork(actions, role);
  const scopedEscs = scopeWork(escalations, role);
  const openTasks = scopedTasks.filter(isOpenTask);
  const openEscs = scopedEscs.filter((e) => e.status !== 'resolved');

  return {
    welcome: openTasks.filter((t) => t.type === 'welcome_call').length,
    visits: openTasks.filter((t) => t.type === 'home_visit').length,
    oneOnOne: openTasks.filter((t) => t.type === 'coach_1on1').length,
    openActions: scopedActions.filter((a) => ['pending', 'paused'].includes(a.status)).length,
    openEscs: openEscs.length,
    safetyCount: openEscs.filter((e) => e.safety).length,
    sessions: sessionsCount,
    coaches: coachesCount,
    families: familiesCount,
  };
}
