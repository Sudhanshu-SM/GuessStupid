# Development Plan — Daily Multi-Genre Guessing Game

**Working title:** GuessStupid (config-driven in `lib/config.ts` — rename is a one-line change)
**Date:** 2026-06-10
**Decisions locked:** Next.js + Supabase + Vercel · Claude builds, Sudhanshu reviews · Global audience + India pack · Free-to-play, ad-supported

> **Build status (2026-06-10):** Phases 0–3 are CODE-COMPLETE (daily, practice packs, archive,
> challenge links, realtime rooms, global percentile, streak freeze). Supabase project
> `guessstupid` (ap-south-1) is live with schema applied. NOT yet compile-verified or deployed —
> see README for the deploy guide. Deferred: accounts/auth, leaderboards with names, admin page,
> email reminders, ads (Phase 4). Dataset: 30 figures (target 60 before launch, 365+ over time).

> **Update (2026-06-10, restructure):** The game now has three pillars: **5 daily challenges/day**
> (each from a different genre), **Solo Play** (renamed from Practice — player picks the genre), and
> **Multiplayer Battle rooms** (host picks the genre). The Archive section was removed (old URLs 301).
> Content expanded from historical figures to 14 genres (movies, actors, soaps, incidents, places,
> sports, mythology, cartoons/anime, songs — see `types/genres.ts`), seeded with ~5 subjects each
> (target 15+ per genre before launch). Supabase migration `0002_daily_slots.sql` applied (per-slot results).

---

## 1. The Concept (refined)

Every day, one historical figure. Players get up to 5 hints, vague → precise. Guess in as few hints as possible. Streaks, shareable results, and multiplayer rooms.

### Core loop (solo daily)
1. Hint 1 is shown. Player can guess at any time via a search box with autocomplete.
2. A wrong guess automatically reveals the next hint (so 5 hints = max 5 guesses).
3. Solve → result screen: "Got it in 3 hints", streak update, emoji share grid.
4. Fail after hint 5 → answer reveal, streak breaks.
5. Same figure for everyone worldwide (UTC midnight rollover) → water-cooler effect.

### Scoring
- **Solo daily:** score = hints used (lower is better). Streak = consecutive days solved.
- **Multiplayer:** per round, `points = (6 − hints_used) × 100 + time_bonus`, where `time_bonus = max(0, 60 − seconds_taken)`. Podium after 5–10 rounds.

### Hint ladder (consistent structure players learn)
| # | Type | Example (Einstein) |
|---|------|--------------------|
| 1 | Cryptic / impact, no specifics | "My ideas bent the universe, but I failed my first university entrance exam." |
| 2 | Era + field | "I worked in physics in the early 20th century." |
| 3 | Geography / origin | "Born in Germany, I later became an American citizen." |
| 4 | Signature achievement, no proper nouns | "My most famous equation relates mass and energy." |
| 5 | Near-giveaway | "Theory of relativity. Wild hair. E=mc²." |

**QA rules:** no hint contains the name or a unique title; aliases handled ("Napoleon" = "Napoleon Bonaparte"); no figure repeats within 90 days; categories and regions balanced.

---

## 2. Improvements Over the Original Idea

1. **Shareable emoji result grid** (e.g. `Histle #42 🟥🟥🟩`) — the single biggest growth lever in this genre; it's how Wordle grew. Free marketing every time someone wins.
2. **Wrong guess = next hint revealed** — ties guesses and hints into one clean mechanic instead of tracking them separately.
3. **Autocomplete guess box with alias matching** — spelling "Tchaikovsky" wrong should never cost a streak. Frustration kills dailies.
4. **Server-side answer checking** — the answer never reaches the browser before solving. Daily games with streaks get cheated via dev tools; credible leaderboards need this.
5. **Archive + practice mode with category packs** (scientists, leaders, artists, athletes, **India pack**) — gives players something after the daily, doubles session time and pageviews (= ad revenue).
6. **"You beat X% of players today"** — global percentile on the result screen; a proven retention hook.
7. **Async challenge links before realtime** — "I got it in 3, beat me" link. 80% of multiplayer's viral value at 10% of the build cost.
8. **Streak freeze** — miss one day without losing the streak (1/week, later earnable via rewarded ad). Protects your most retained users.
9. **Answer reveal page with a mini-bio** — educational payoff, SEO surface, and a slot for affiliate book links.
10. **Rewarded ads as a game mechanic** — "watch an ad for one extra hint" monetizes better than banners and feels fair.

### Competitive landscape
Historydle (clues by era/region/quotes/portraits), Chronogram (chat with a mystery figure, 6 questions), Yeardle/Histodle (dates/events) already exist — demand is proven. **None offer realtime multiplayer rooms or regional packs.** Our edge: progressive-hint design + party multiplayer + India pack + cleaner share loop.

---

## 3. Architecture

### Stack
- **Frontend:** Next.js (App Router, TypeScript, Tailwind CSS)
- **Backend:** Supabase (Postgres, Auth, Realtime, RPC) + Next.js route handlers
- **Hosting:** Vercel (CI from git)
- **Analytics:** Vercel Analytics + GA4 (needed for ad network applications)

### Repo structure (clean segregation)
```
/app            → routes (daily, practice, archive, room/[code], answer/[date], admin)
/components     → UI components (HintCard, GuessBox, ShareGrid, Scoreboard…)
/lib            → game logic (scoring, streaks, share-text, fuzzy match)
/lib/server     → server-only: answer validation, daily selection, rate limiting
/db             → schema migrations, seed scripts
/content        → figure + hint source data (reviewed before seeding)
/types          → shared TypeScript types
```

### Data model (Postgres)
- `figures` — id, canonical_name, aliases[], category, era, region, difficulty, wiki_url, active
- `hints` — figure_id, position (1–5), text
- `daily_puzzles` — date (PK), figure_id, puzzle_number
- `results` — player_id (anon or user), puzzle_date, hints_used, solved, time_ms
- `profiles` — user_id, handle, country, current_streak, best_streak
- `challenges` / `challenge_results` — async challenge links
- `rooms`, `room_players`, `room_rounds` — realtime multiplayer (Supabase Realtime channels)

RLS on everything. Anonymous players get a local ID that upgrades to an account on sign-in (streak carries over).

### Anti-cheat
- Guess validation via server route/RPC; the day's answer is never in the client bundle.
- Autocomplete serves the full figure index, so it leaks nothing.
- Rate-limit guess attempts per player per puzzle.

---

## 4. Phased Roadmap

### Phase 0 — Setup (Days 1–2)
- [ ] Decide game name + check/buy domain (domain availability can be checked right here)
- [ ] Scaffold Next.js + Tailwind + TS; connect Supabase project; deploy hello-world to Vercel
- [ ] Create schema + seed scripts
- [ ] Draft first 60 figures × 5 hints (LLM-drafted, Sudhanshu reviews) — covers 2 months of dailies + practice pool

### Phase 1 — Solo Daily MVP (Weeks 1–2) → public launch
- [ ] Daily puzzle engine (UTC date → figure, deterministic, pre-scheduled)
- [ ] Hint reveal UI + guess box (fuzzy autocomplete, aliases)
- [ ] Server-side guess validation
- [ ] Result screen: hints used, percentile, emoji share grid (Web Share API + clipboard)
- [ ] Streaks + stats in localStorage (no signup required to play — critical)
- [ ] Answer reveal page with mini-bio
- [ ] Landing page, About/Privacy/Contact pages (required for ad approval later)
- [ ] Analytics, OG images for link previews, mobile-first polish
- **Ship it.** Everything after this iterates on a live game.

### Phase 2 — Retention & Accounts (Weeks 3–5)
- [ ] Optional Google sign-in (Supabase Auth) → cross-device streak sync
- [ ] Archive (play past dailies, no streak credit) + practice mode with packs (incl. India pack, 100+ figures)
- [ ] Global daily leaderboard (fewest hints, fastest)
- [ ] Streak freeze (1/week)
- [ ] Admin page for content entry/review; grow pool to 365+ figures
- [ ] Daily reminder via email opt-in or push

### Phase 3 — Multiplayer (Weeks 6–9)
- [ ] **3a. Challenge links (async):** solve → "challenge a friend" → link with a random non-daily figure → recipient plays same hints → comparison screen. Viral, cheap, no realtime infra.
- [ ] **3b. Realtime rooms (Supabase Realtime):** room codes, lobby, 5–10 rounds, hints reveal on a synced timer (e.g. every 20s), race to guess, live scoreboard, podium + share. Private rooms first; public matchmaking only if demand shows up.

### Phase 4 — Monetization (start at ~5–10k pageviews/month)
See §5.

### Phase 5 — Growth (ongoing from launch)
- [ ] Submit to dle-game directories (listdle.com etc.) — free targeted traffic
- [ ] Reddit (r/history, r/wordle-likes), Discord communities
- [ ] Short-form video: "Can you guess in 5 hints?" reels — this format performs well
- [ ] SEO: answer/archive pages capture "today's [game] answer" queries
- [ ] Teacher/classroom angle — history games get adopted by schools; a "classroom room code" is the same feature as multiplayer

---

## 5. Monetization Plan

You're right that a subscription paywall would kill it — this genre must be free. Realistic, sequenced approach:

**Stage 1 — AdSense (from ~launch+1 month).** No traffic minimum. Expect RPM ~$3–10 (lower on India-heavy traffic — your global-first choice is also the right revenue choice). Tasteful placements only: below the game and on answer/archive pages. Never interrupt the guess flow.

**Stage 2 — Better ad networks as traffic grows.** Monumetric at 10k pageviews/month (RPMs ~$10–14 reported), Mediavine/Raptive at ~50–100k (RPM $15–40). Same traffic, 2–4× the money — this is why ad-network graduation matters more than ad placement tweaks.

**Stage 3 — Rewarded ads.** "Watch an ad → 1 extra hint" or "repair yesterday's streak." Highest-RPM ad format, opt-in, feels fair.

**Stage 4 — Supporter purchase (one-time $3–5).** Removes ads, unlocks full archive + lifetime stats, name flair. Not a paywall — a tip jar with perks.

**Minor:** affiliate links to biographies on answer pages.

**Reality check:** at 100k pageviews/month, ads yield roughly $300–1,000/mo (AdSense) or $1.5–4k/mo (Mediavine-tier). Revenue follows retention and shares — the share grid and streaks ARE the monetization strategy.

**Compliance needed for ads:** Privacy policy, GDPR consent banner (Google CMP), ads.txt.

---

## 6. Risks & Open Questions

| Risk | Mitigation |
|------|-----------|
| Crowded genre, day-1 traffic cliff | Differentiate: multiplayer + India pack; directories + share loop from day one |
| Hint ambiguity ("which Roosevelt?") | Alias table + review pass; accept both where fair |
| Content treadmill (365+/year) | LLM-drafted, human-reviewed pipeline; admin page makes review 5 min/day |
| Cheating undermines leaderboards | Server-side validation from day one (Phase 1, not later) |
| Ad approval rejection | About/Privacy/Contact pages + original content before applying |

**Open questions for Sudhanshu:** final game name + domain · visual identity (playful vs classic-history aesthetic) · figure list review cadence.

---

## 7. Decision Log

| Date | Decision |
|------|----------|
| 2026-06-10 | Stack: Next.js + Supabase + Vercel |
| 2026-06-10 | Roadmap covers everything, phased; solo daily ships first |
| 2026-06-10 | Claude builds, Sudhanshu reviews |
| 2026-06-10 | Global audience + India category pack |
| 2026-06-10 | Free-to-play; ads + rewarded ads + optional supporter purchase |
