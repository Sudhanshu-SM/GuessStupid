# GuessStupid

Daily multi-genre guessing game. Five hints per puzzle, vague → precise; wrong guesses and skips reveal the next hint. Five challenges a day — each from a different genre — same for everyone worldwide, rolling over at midnight UTC. See `PLAN.md` for the roadmap and design decisions.

## Game modes

| Mode | Route | How it works |
|------|-------|--------------|
| Daily Challenges | `/` | 5 puzzles/day, each from a different genre; streaks + stats (localStorage), emoji share grid (per-puzzle + day summary), "you beat X% of N players" via Supabase |
| Solo Play | `/solo` | Unlimited rounds — player picks the genre (or "Everything") |
| Challenge | `/c/[token]` | Share a link — friend plays the same subject, results compared |
| Battle Rooms | `/room` | Realtime multiplayer: host picks the genre, 5 rounds, hints reveal every 20s, score = hints + speed (Supabase Realtime) |

## Genres

14 genres, defined in `types/genres.ts` with one content file each in `content/genres/`:
famous people · Bollywood movies · Hollywood movies · Bollywood actors · Hollywood actors ·
Indian daily soaps · show characters · famous incidents · famous places · cricketers & sports stars ·
Indian mythology · cartoons & anime · Hindi songs & singers · English songs & singers.

Daily rotation (`lib/server/daily.ts`): a seeded permutation of the genre list is read in
windows of 5 that slide by 5 each day — every day gets 5 distinct genres, evenly rotated.
The subject within a genre comes from a per-genre seeded permutation indexed by day.

## Run locally

```bash
npm install
npm run dev    # http://localhost:3000
```

`.env.local` is already configured with the Supabase project (`guessstupid`, ap-south-1) and a dev `GAME_SECRET`.

## Deploy (Vercel)

1. Push this folder to a GitHub repo.
2. Vercel → New Project → import the repo (framework auto-detected: Next.js).
3. Add the three env vars from `.env.local` (Settings → Environment Variables). **Rotate `GAME_SECRET` to a fresh random string first.**
4. Deploy. The Supabase schema is already applied (`db/0001_results.sql` + `db/0002_daily_slots.sql` are the source of truth).

## SEO checklist (after buying the domain)

1. Set `GAME_URL` in `lib/config.ts` to the real domain — sitemap, robots, canonicals, OG tags, and share links all derive from it.
2. Google Search Console: verify the domain, submit `/sitemap.xml`.
3. Bing Webmaster Tools: same (free Yandex/DuckDuckGo coverage comes via Bing).
4. Already built: dynamic sitemap (grows daily with answer pages), robots.txt (blocks `/api/` and `/c/` token URLs), per-page titles/descriptions/canonicals, OG image, JSON-LD, crawlable home copy + FAQ, and `/answers/[date]` pages (all five answers per day) targeting "puzzle #N answer" searches. Old `/practice` and `/archive` URLs 301-redirect.
5. The `/answers` pages are the long-term traffic engine — every day adds an indexable page. They only pay off once the game has players searching for it, so launch promotion (directories, Reddit, share grid) still comes first.

## Structure

```
/app             routes: daily hub (/), /solo, /room, /c/[token], /answers, /about, /privacy
/app/api         guess (daily slots), round/{new,hint,guess}, figures (?genre=), aggregate (?slot=)
/components      UI components (client) — DailyHub, Game, RoundBoard, GuessBox, …
/lib             shared pure logic: config, dates, matching, share, stats, dayState, percentile, round client
/lib/server      server-only: daily selection, HMAC progress tokens, AES round tokens, pool, Supabase
/content         content registry (index.ts) + one pool per genre in /content/genres (server-only import)
/db              SQL migrations (already applied to the Supabase project)
/types           shared TypeScript types incl. the genre catalogue (types/genres.ts)
```

## Key design points

- **Anti-cheat:** answers never reach the client. Daily progress rides an HMAC-signed token (scoped to date + slot); solo/challenge/room rounds ride an AES-256-GCM-encrypted token. All validation is server-side.
- **Host-authoritative rooms:** the host picks the genre and broadcasts encrypted round tokens over Supabase Realtime; each client validates its own guesses against the server, which also computes scores (hints + time).
- **Graceful degradation:** without Supabase env vars, dailies/solo/challenges all still work — only rooms and global stats switch off.
- **Privacy:** no accounts; global stats use an anonymous per-browser UUID, aggregates only.
- **Streaks:** a streak day = at least one of the five dailies solved; solving all five unlocks the "Clean Sweep" achievement.
- **Rename-safe:** the game name lives in `lib/config.ts` only.

## Adding subjects

Add to the matching file in `content/genres/`. Rules: exactly 5 first-person hints following the ladder (cryptic → era/domain → origin/setting → signature detail without proper nouns → near-giveaway); no hint may contain the answer's name; add alias spellings; include a 4-digit year in `era` where sensible (drives the "earlier/later" proximity chip); real Wikipedia link. For famous people: deceased figures only; tag Indian figures with `tags: ["india"]`. New genres: add the id + label to `types/genres.ts`, create `content/genres/<id>.ts`, register it in `content/index.ts`.
