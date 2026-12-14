import { test } from "node:test";
import assert from "node:assert/strict";
import { mergeReading } from "./merge-reading.ts";

const hand = [
  { year: 2025, films: [{ title: "Conclave" }], series: [], books: [] },
  { year: 2026, films: [{ title: "Hand film" }], series: [], books: [{ title: "A book" }] },
];

test("adds 2026+ films, skips older and duplicates, sorts years desc", () => {
  const out = mergeReading(hand, [
    { title: "New", watched: "2027-01-02", href: "n" },
    { title: "Hand film", watched: "2026-04-01", href: "h" },
    { title: "Old", watched: "2025-12-31", href: "o" },
  ]);
  assert.deepEqual(out.map((y) => y.year), [2027, 2026, 2025]);
  assert.deepEqual(out[0].films, [{ title: "New", href: "n" }]);
  assert.equal(out[1].films.length, 1);
  assert.equal(out[2].films.length, 1);
  assert.equal(hand[1].films.length, 1, "input not mutated");
});
