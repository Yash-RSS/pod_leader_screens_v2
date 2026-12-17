# Pod Leader → v0 / React Native handoff

Converted from Stitch export `../code.html` into an **Expo Router React Native** starter you can feed to **v0 by Vercel**.

## How to give this to v0

1. Open [v0.dev](https://v0.dev)
2. Paste the entire contents of **`V0_PROMPT.md`**
3. Attach / zip-upload this whole `v0-handoff` folder (or at least):
   - `theme/tokens.ts`
   - `data/*`
   - `components/*`
   - `app/*`
   - `SCREENS.md`
4. Ask v0: *“Complete this Expo React Native app from the attached starter.”*

Optional: also attach a screenshot of the Stitch prototype for visual fidelity.

## What’s inside

| Path | What |
|---|---|
| `V0_PROMPT.md` | Paste-ready v0 brief |
| `SCREENS.md` | Full screen / sheet map from Stitch |
| `theme/tokens.ts` | Colors, type, spacing, radii (from Tailwind config) |
| `data/` | Types, mock data, helpers (from `INITIAL_STATE`) |
| `components/` | MetricTile, BackHeader, StatusBanner, ListCard |
| `app/` | Expo Router screens (Today, More, Tasks, Actions, Escalations, Sessions, Coaches, Families) |

## Not fully ported yet (ask v0 to finish)

- Checklist forms (Welcome / Home Visit / 1:1) — field lists are in Stitch / `V0_PROMPT`
- Bottom sheets (book, cancel, raise escalation, filters)
- Action / escalation / coach / family detail screens
- Family purchase drill-down
- Dark mode toggle + AppContext
- Reset demo data

## Local run (after `npx create-expo-app` merge)

This folder is a **source package**, not a full Expo project root. Either:

- Drop `app/`, `components/`, `data/`, `theme/` into a fresh Expo Router app, or
- Let v0 scaffold `package.json` / `app.json` around these files.

```bash
npx create-expo-app@latest pod-leader --template tabs
# then copy v0-handoff contents over, install lucide-react-native, fonts
```
