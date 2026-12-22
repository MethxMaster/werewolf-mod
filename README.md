# Werewolf Moderator — Mobile UI prototype v0.7

This branch is a design and interaction prototype, not a production release. The original `main` branch is unchanged.

## Run

Open `index.html` directly in a modern browser, or serve this directory as a static website. Designed for a mobile-width screen (420px max). No build, backend, or login is required. Font files may load from Google Fonts; system fonts are available offline.

## Included

- Shark Calculator-style light, dark and system themes, plus faction color tags
- Four starter game presets, defaulting to Ultimate Werewolf Deluxe (TH)
- Empty player roster with manual/bulk entry and reusable groups
- Deck recommendations for 1–30 participants (1–4 is a custom/test-only size), three levels, manual counts, custom roles and editable balance values
- Role assignment, moderator checklist, player status, day timer, votes, undo and session event export
- Auto-save active game or setup (roles, stable player IDs, round, phase, current night step, target, votes, history, role visibility and recent undo actions) and restore on reload
- Countdown uses a real-time deadline; if the browser closes while running, remaining time is recalculated and paused on restore. Warns on storage failure or a conflicting tab; locks roster and deck edits during a game.

## Scope and limitations

Role inventories and night sequences are starter prototypes, not complete official editions or a full rules engine. Special abilities, faction changes and victory conditions must be adjudicated by the moderator. Suggested balance scores are estimates, not win probabilities; The Pact has no official Ultimate-style balance score. Groups, decks, and the current session are stored in this browser/origin only; no account or sync. v0.7 preserves the existing prototype roster/deck/group keys and adds a separate versioned session key `ww-active-session-v1`. Pre-v0.7 active games cannot be recovered because they were not saved. Starting a new game explicitly clears the current session events; separate completed-game history is planned. The original main app's localStorage data is not migrated or overwritten.

## Verification

- 360 recommendation combinations checked for exact card counts and nonnegative integer counts.
- Browser tests covered version selection, adding and loading player groups, custom card balance calculation and applying a recommendation, theme changes, and the moderator flow.
- v0.7 adds session regression tests (`node tests/session.test.cjs`) with a DOM/storage mock covering setup migration, night/day reload, vote/target, undo, hidden roles, timer, corrupt data, multiple tabs and reset. Physical mobile/browser UI tests are still needed.
- Further rulebook coverage and production review are needed before merging into `main`.

## Roadmap

1. v0.7: Game state, auto-save, recovery (implemented).
2. v0.8: Night action engine and morning summary; preserve moderator override.
3. v0.9: Day voting, triggered abilities, and win conditions.
4. v0.9.1: Version-specific role library and rules; manual custom-role fallback.
5. v0.9.2: Improve deck recommendations and balance validation for 1–30 players.
6. v0.9.3: Completed-game history and export.
7. v1.0: End-to-end QA and mobile release.
