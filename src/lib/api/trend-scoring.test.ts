import { test } from "node:test";
import assert from "node:assert/strict";
import { scoreTrends, type PooledTweet } from "./trend-scoring.ts";

const tweet = (text: string, likes = 0): PooledTweet => ({
  tweet: {
    text,
    public_metrics: {
      like_count: likes,
      retweet_count: 0,
      reply_count: 0,
      impression_count: 0,
    },
  },
  seedCategory: "tech",
});

const names = (pooled: PooledTweet[]) => scoreTrends(pooled).map((t) => t.name);

test("a hashtag needs 2+ mentions to become a trend", () => {
  assert.deepEqual(names([tweet("#solo appears once")]), []);
  assert.deepEqual(names([tweet("#twice here"), tweet("#twice again")]), ["#twice"]);
});

test("hashtags are matched case-insensitively", () => {
  assert.deepEqual(names([tweet("#NextJS rocks"), tweet("#nextjs ships")]), ["#nextjs"]);
});

test("bot-spam hashtags are dropped even when frequent", () => {
  const spam = [tweet("#fyp"), tweet("#fyp"), tweet("#fyp"), tweet("#fyp")];
  assert.deepEqual(names(spam), []);
});

test("stop-words never become trends, real proper nouns do", () => {
  // "Breaking" is a stop-word; "Anthropic" is not. Both appear 3x (the term threshold).
  const pooled = [
    tweet("Breaking Anthropic news"),
    tweet("Breaking Anthropic update"),
    tweet("Breaking Anthropic report"),
  ];
  const result = names(pooled);
  assert.ok(result.includes("Anthropic"), "expected Anthropic to trend");
  assert.ok(!result.includes("Breaking"), "expected Breaking to be filtered as a stop-word");
});

test("short proper nouns (<=3 chars) are ignored", () => {
  const pooled = [tweet("IBM wins"), tweet("IBM again"), tweet("IBM thrice")];
  assert.ok(!names(pooled).includes("IBM"));
});

test("a term needs 3+ mentions, one more than a hashtag", () => {
  const twice = [tweet("Anthropic ships"), tweet("Anthropic again")];
  assert.deepEqual(names(twice), []);
});

test("engagement outranks raw frequency", () => {
  // #quiet is mentioned more often, but #loud carries far more engagement per tweet.
  const pooled = [
    tweet("#quiet", 0),
    tweet("#quiet", 0),
    tweet("#quiet", 0),
    tweet("#loud", 5000),
    tweet("#loud", 5000),
  ];
  assert.deepEqual(names(pooled)[0], "#loud");
});

test("a hashtag suppresses its duplicate bare-term form", () => {
  // #anthropic qualifies as a hashtag; the bare "Anthropic" term must not be listed twice.
  const pooled = [
    tweet("#anthropic Anthropic ships"),
    tweet("#anthropic Anthropic again"),
    tweet("#anthropic Anthropic thrice"),
  ];
  const result = names(pooled);
  assert.ok(result.includes("#anthropic"));
  assert.ok(!result.includes("Anthropic"), "bare term should be suppressed by its hashtag");
});

test("output is capped at 20 trends", () => {
  const pooled = Array.from({ length: 30 }, (_, i) => [
    tweet(`#tag${i} one`),
    tweet(`#tag${i} two`),
  ]).flat();
  assert.equal(scoreTrends(pooled).length, 20);
});

test("empty pool yields no trends", () => {
  assert.deepEqual(scoreTrends([]), []);
});
