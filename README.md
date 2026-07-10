# xboozz

A content strategy dashboard for X (Twitter). It surfaces what's trending right now, cross-references it against live news, and uses Claude to draft tweets, threads, and hashtags in a tone you pick.

Built with Next.js 16 (App Router), React 19, TypeScript, Tailwind v4, shadcn/ui, TanStack Query, and Zustand.

---

## Data sources: what's live and what's simulated

This is a portfolio project, and it runs without any API keys so it can be demoed instantly. That means some panels show simulated data. Rather than hide that, here is exactly where every number comes from.

| Feature | Route | Source |
|---|---|---|
| Trending topics | `/api/trends` | **Live** — X API, with a news-derived fallback |
| News feed | `/api/news` | **Live** — NewsAPI, NewsData, GNews (aggregated) |
| Tweet / thread / hashtag generation | `/api/generate/*` | **Live** — Anthropic Claude API |
| Engagement metrics | `/api/analytics/engagement` | **Live** — X timeline API; renders an empty state when unavailable |
| Upcoming events | `/api/events` | Static calendar of known dates |
| Revenue projection | `/api/analytics/revenue` | **Simulated** — heuristic model, not real earnings |
| Best-time-to-post heatmap | `/api/analytics/schedule` | **Simulated** — general engagement heuristics, not your audience |

The two simulated routes are marked as such in the UI and in their source. They exist to demonstrate the charting and layout work. Wiring them to real data requires historical per-account analytics that the X free tier does not expose.

Engagement metrics deliberately do **not** fall back to invented numbers. With no `X_BEARER_TOKEN`, the route returns `hasData: false` and the dashboard renders an empty state.

---

## Trend discovery

The interesting problem here. X's v1.1 `trends/place` endpoint needs the Basic tier ($200/mo), so on the free tier there is no trends endpoint at all.

`src/lib/api/x-client.ts` works around this:

1. Try v1.1 `trends/place`. If it 403s, fall through.
2. Build up to 10 search queries — six seeded from live news headlines (so trends track real-world events as they break), the rest static per-country seeds.
3. Run them concurrently with `Promise.allSettled`, so one failed query doesn't sink the batch.
4. Pool every returned tweet and hand it to `scoreTrends()`.

`src/lib/api/trend-scoring.ts` is the pure, tested core. It extracts hashtags, `@mentions`, and capitalized proper nouns, then ranks by `frequency × average engagement`. It filters a stop-word list (so "Breaking" and "President" don't trend), a bot-spam hashtag list (`#fyp`, `#viral`), and short acronyms. Hashtags need 2+ mentions to qualify; bare terms need 3+. A hashtag suppresses its duplicate bare-term form.

If every search fails, it degrades to news-derived trends, and only then to a static demo set.

---

## Getting started

```bash
npm install
cp .env.example .env.local   # optional — the app runs without keys
npm run dev
```

Open http://localhost:3000.

With no keys configured, trend discovery serves demo data and the engagement panels render empty states. Everything else works.

### Environment variables

All are optional. Add the ones you have.

| Variable | Enables |
|---|---|
| `ANTHROPIC_API_KEY` | Tweet, thread, and hashtag generation |
| `X_BEARER_TOKEN` | Live trend discovery and engagement metrics |
| `NEWS_API_KEY`, `NEWSDATA_API_KEY`, `GNEWS_API_KEY` | News feed and news-seeded trends (any one works) |

---

## Tests

```bash
npm test
```

Runs on Node's built-in test runner — no framework, no config. Node 22.6+ strips TypeScript types natively.

Coverage focuses on `scoreTrends()`, the one piece with non-obvious logic: mention thresholds, stop-word and spam filtering, engagement-over-frequency ranking, hashtag/term deduplication, and the output cap.

---

## Structure

```
src/
  app/(dashboard)/     Dashboard, trends, generate, calendar, revenue
  app/api/             Route handlers — trends, news, events, generate, analytics
  lib/api/             X, news, and Claude clients + trend scoring
  lib/prompts/         Claude prompt builders
  lib/validators.ts    Zod schemas, validated at the route boundary
  stores/              Zustand stores (drafts, calendar, settings) — localStorage-backed
  components/          UI, split by feature
```

## Known limitations

- **No auth and no database.** Drafts, calendar events, and settings persist to `localStorage` only. They do not sync across devices and are lost when browser data is cleared.
- **Read-only against X.** The app never posts. Scheduled calendar events are reminders, not publish jobs.
- **Revenue and schedule analytics are simulated.** See the table above.
