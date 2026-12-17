# Paste this into v0 (v0.dev) — Expo React Native

Build an **Expo Router (React Native)** mobile app called **Pod Leader Mobile Ops Hub** from the attached starter in this folder.

## Product

Ops hub for Pod Leaders (PL) / Assistant Pod Leaders (APL) at an early-years coaching org (“Pathway”). Pod: **Andheri · POD-AND-04**. Primary user: Amulya Dubey (PL). APL mode locks lists to owner `apl_priya`.

Mobile-first **390×884**. Soft cream/amber light theme + navy dark theme. Fonts: **Plus Jakarta Sans** + **JetBrains Mono**. Icons: lucide-react-native.

## Stack (required)

- Expo SDK 52+ / Expo Router
- TypeScript
- StyleSheet (or NativeWind if you prefer — match tokens in `theme/tokens.ts`)
- React Context for app state (role, darkMode, filters, sheets, toast, draftChecklist)
- Use attached `data/mockData.ts`, `data/types.ts`, `theme/tokens.ts`, and existing screens as the source of truth

## Navigation

**Tabs:** Today | More

**Stack screens:**
- `/tasks?type=welcome_call|home_visit|coach_1on1|all` (+ optional coachId/familyId)
- `/tasks/[id]` — book/reschedule/cancel sheets; checklist gated until session booked (WC/HV)
- `/session-history?taskId=`
- `/checklist/[id]?readOnly=` — Welcome Call / Home Visit / Coach 1:1 forms
- `/actions`, `/actions/[id]`
- `/escalations`, `/escalations/[id]` — confirm parent / add note / resolve
- `/sessions` — status chips by coach; week/month presets; legend sheet
- `/coaches`, `/coaches/[id]` hub (Sessions/Families/Tasks/Escalations/Actions tiles)
- `/families`, `/families/[id]` hub → purchases → cycles → coaches → sessions drill-down

Bottom sheets: filter_*, book_session, miss_cancel, raise_escalation, session detail/legend.

## Today home

Header: “Pod Andheri” + PL/APL pill + “As of today · 16 Dec” + user name + POD-AND-04.

**2×4 metric tiles** (square cards): Welcome call, Home Visits, 1:1, Actions, Escalations (safety badge), Sessions, Coaches, Families. Counts from scoped open work.

## Key rules

1. **APL role** filters tasks/actions/escalations to `ownerId === 'apl_priya'`.
2. Welcome call & Home visit: must **Book session** before checklist; on_hold → Reschedule first.
3. Checklist submit can spawn Action items / Escalations (match Stitch prototype behavior).
4. Status banner segments are tappable filters; search + filter sheet.
5. Soft amber cards on cream (`#FFF6EB` / `#FFFDF8` / `#FCA028`), 8–16 radius, 44–48 tap targets.
6. Keep demo mock data editable; add Reset on More tab.

## Complete / flesh out

Starter already has Today, More, Tasks list/detail, Actions, Escalations, Sessions, Coaches, Families shells. Finish:

1. Remaining detail screens + checklist forms (WC / HV / 1:1 fields from Stitch)
2. Bottom sheets (book, cancel, raise escalation, filters)
3. AppContext with role / dark / filters / toast
4. Family purchase drill-down
5. Dark mode using `colors.dark.*`
6. Polish to production-ready Expo app

Do **not** invent a different product. Preserve labels, flows, and data model from the attached files.
