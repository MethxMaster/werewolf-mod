# Werewolf Moderator — Mobile UI prototype v0.6

This branch is a design and interaction prototype, not a production release. The original `main` branch is unchanged.

## Run

Open `index.html` directly in a modern browser, or serve this directory as a static website. Designed for a mobile-width screen (420px max). No build, backend, or login is required. Font files may load from Google Fonts; system fonts are available offline.

## Included

- Shark Calculator-style light, dark and system themes
- Four starter game presets, defaulting to Ultimate Werewolf Deluxe (TH)
- Empty player roster with manual/bulk entry and reusable groups
- Deck recommendations for 1–30 participants (1–4 is a custom/test-only size), three levels, manual counts, custom roles and editable balance values
- Role assignment, moderator checklist, player status, day timer, votes, undo and session event export

## Scope and limitations

Role inventories and night sequences are starter prototypes, not complete official editions or a full rules engine. Special abilities, faction changes and victory conditions must be adjudicated by the moderator. Suggested balance scores are estimates, not win probabilities; The Pact has no official Ultimate-style balance score. Groups and decks are stored in this browser only; no sync. Active game events are not persisted across refresh. The original app's localStorage data is not migrated or overwritten.

## Verification

- 360 recommendation combinations checked for exact card counts and nonnegative integer counts.
- Browser tests covered version selection, adding and loading player groups, custom card balance calculation and applying a recommendation, theme changes, and the moderator flow.
- Further rulebook coverage, automated regression tests and production review are needed before merging into `main`.
