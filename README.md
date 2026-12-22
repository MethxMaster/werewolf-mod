# Werewolf Moderator — Mobile v1.0 Beta

A mobile-first, single-device moderator companion with the compact Shark Calculator-style UI. The app runs on GitHub Pages without accounts, servers, or external game-data processing. The original `main` branch is unchanged.

## Run

Open `index.html` beside `rules.js`, or serve this directory with any static server. The app uses a 420px max-width phone layout, supports light/dark/system themes, and does not require a build. System fonts are available if Google Fonts is unavailable.

## Core flow

1. Enter players or load a saved group; select a rules profile (Deluxe, Extreme, The Pact, or Meth's Custom Deck).
2. Pick a 1–30-player recommendation (three levels) or tune the deck, factions, and scores. Validate the card count and assign roles manually or shuffle.
3. Select first-night attack and protection house-rule options. Follow the night checklist; choose targets or explicitly skip. Reorder manual steps before beginning the night. View available protection/potions, checks by the Seer, and the current role's faction.
4. Review the computed Dawn result. Toggle suggested eliminations or manually select casualties, review role changes, and confirm; the app never silently applies a suggested result without the moderator.
5. Resolve on-death Hunter actions, discuss with a timer, count votes with a total cap, handle ties with a runoff or moderator decision, and confirm an elimination or no elimination. Check a suggested winner and explicitly confirm the outcome, or continue to the next night.
6. Keep completed game history and winner counts on the same browser; view events by game or export JSON. Undo recent actions (up to 40 in memory, 20 survive reload).

## Coverage and limitations

This is an **assisted beta, not an exhaustive official rules engine**. The version labels identify profiles, not licenses or official apps. The app has 47 curated Ultimate/Deluxe reference roles (including legacy/expansion references; verify the actual edition), 39 Extreme playable reference headings (excluding the Moderator and Ivory Tower token), 31 Pact reference roles, and the original 11-role Custom set. The library has searchable Thai/English names, faction labels and original brief paraphrases. **The physical inventory, printed scores, every timing exception, and all editions/expansions of the games are not exhaustively verified.** Users may edit factions/scores and add roles with manual descriptions and wake frequencies.

Supported engine paths include standard wolf target, Seer, Bodyguard/Defender, Witch potion records, first-night options, Cupid pair selection and linked deaths in supported profiles, Mason introduction, Cursed, Diseased, Wolf Cub, White Werewolf, Hunter, Prince protection on a vote, and basic victory suggestions. These are assisted defaults and are always subject to the actual rules and moderator review. Advanced independent powers, role changes, variable wake order, special vote mechanics and unusual interactions can require manual decisions. The Pact has different first-night, protection and victory rules from Ultimate. Custom defaults to manual resolution. For roles that lack a modeled action, the screen provides a **Manual** checkpoint; moderator can adjust Dawn results and change role/faction in the player detail screen. Balance values are approximate heuristics unless verified against a physical card; a score is not a probability of winning. Small games of 1–2 are for testing only, and the 3–4 Extreme recommendation follows the small-game example.

## Sources for checking the cards and rule variants

- [Bézier Games – Ultimate Werewolf](https://beziergames.com/products/ultimate-werewolf)
- [Bézier Games – edition differences](https://beziergames.com/blogs/news/differences-among-all-of-the-ultimate-werewolf-editions)
- [Bézier Games – Extreme Moderator App Quick Start](https://beziergames.com/pages/uw-moderator-app-quick-start)
- [Ultimate Werewolf Extreme publisher rulebook transcription](https://www.rulespal.com/ultimate-werewolf-extreme/rulebook), particularly Extreme Role Cards, role variants, and game-end scenarios.
- [Ted Alspach / Bézier Games – older Ultimate Edition rulebook (publisher text mirrored)](https://board-game-rules.com/wp-content/uploads/2025/01/ultimate-werewolf-ultimate-edition_Official-Rules.pdf)
- [Asmodee – The Werewolves of Miller's Hollow: The Pact rules](https://cdn.svc.asmodee.net/production-asmodeeca/uploads/2023/07/WerewolvesThePact_EN_Rules.pdf)

## Data and migration

Groups/decks retain their existing browser keys. Active play uses the prior schema-1 localStorage key `ww-active-session-v1`, with added engine state. On upgrade from v0.7, a game whose current night has no structured actions resumes at manual Dawn review, never inventing lost actions. Game history is stored separately under `ww-completed-games-v1`. Data stays on the current browser/origin. Closing the browser pauses the discussion timer on return, accounting for elapsed time. A storage conflict or unavailable storage produces a warning rather than silently replacing another tab's game. New games archive the previous game if possible; explicit confirmation is required if archive storage fails. Export games before clearing browser data.

## Verification

Run with recent Node.js (no package install required for pure tests):

```sh
node tests/engine.test.cjs
node tests/session.test.cjs
node tests/flow.test.cjs
```

The tests exercise supported rules, 360 combinations of player sizes/versions/levels, reload, selected target/phase, privacy, timers, voting, tie and runoff, Dawn review, victory confirmation, history, undo and v0.7 migration. An optional real Chromium Playwright scenario is in `tests/mobile.test.cjs` (requires Playwright and an installed browser). Manual real-device testing is still advised for all special role combinations.

This beta continues to use the prototype publishing branch; no merge to main or DNS changes.
