# Forma Open

A local-first personal planner designed around your goals rather than a generic calendar. MIT licensed. This is an early, working MVP, not a hosted service.

## Run
Install Node.js 20+ and run `npm start` from the repository. Open http://localhost:4173. No dependency installation or account required. Run `npm test` for the core tests. A static HTTPS host can also serve index.html, style.css, app.js, core.js, and slots.js.

## Features
- Paste your goals, training split, recurring schedule and due dates; interpret locally and review editable goals/commitments.
- Daily priorities, conflict-aware time-block planning, tasks and due dates, weekly training, sleep/steps/energy log.
- Goal-aware study, strength, recovery and meal-prep suggestions; classic meal ideas. Suggestions are rule-based, not medical advice or a hormone prediction.
- English, Spanish and French UI, with user-entered content unchanged. Some technical errors and integration labels remain English.
- Local JSON backup/restore and simple iCalendar import. Recurring, all-day, multi-day and named-TZ ICS records are intentionally skipped rather than guessed.
- Optional Google Calendar read-only sync of timed, same-day events from the primary calendar for a rolling 30-day window. On the [hosted app](https://evdooky.github.io/forma-open/), use Settings → Connect Google Calendar. Google may restrict access to approved test users until the OAuth app is published and verified. For self-hosting, create a Google Cloud project, enable Calendar API, configure OAuth consent, create a Web OAuth client, and add your exact serving origin (e.g. http://localhost:4173) as an authorized JavaScript origin. Paste its public client ID in Settings. Google access tokens live in memory only.
- Optional Canvas read-only assignments: enter your institution's HTTPS Canvas origin and a user-generated access token, if your institution permits it. Sends requests directly to your institution. Some Canvas deployments restrict browser CORS; use a calendar export if blocked. Fetches up to 30 active courses; supports pagination when Canvas exposes the Link header. Canvas and Google refresh every five minutes while the tab is open and session authorization remains valid. Google token expiration requires reconnecting. Never put tokens in GitHub issues.
- Local storage is not encryption. Export contains personal calendar/goal data: keep private. Disconnect removes imported source records. No cloud sync, push notifications, server OAuth or external LLM yet.

## Onboarding format
The interpreter accepts free-text goal lines plus structured lines such as:
```
Goals: Earn strong grades; improve strength; manage recovery
Split: Push, Pull, Legs, Rest, Upper, Lower, Rest
Mon Wed 09:00-10:15 Class
Tue Thu 14:00-15:30 Work
Task: Research paper due 2027-01-15
```
Review everything. Ambiguous times are not inferred; use 24-hour clocks. Unrecognized timed lines are flagged.

## Contribute
See CONTRIBUTING.md. High-value work: robust multilingual brief parsing, iCalendar recurrence/timezone support, accessible charts, institutional Canvas OAuth/proxy integration, timezone-aware scheduling, accessibility, and private cross-device sync. No fake activity or trivial count-farming. See LICENSE.
