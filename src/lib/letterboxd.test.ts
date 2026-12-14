import { test } from "node:test";
import assert from "node:assert/strict";
import { parseLetterboxd } from "./letterboxd.ts";

const feed = `<rss><channel>
<item><title>Dune, 2021 - ★★★★</title><link>https://letterboxd.com/u/film/dune-2021/</link>
  <letterboxd:watchedDate>2026-03-02</letterboxd:watchedDate><letterboxd:rewatch>Yes</letterboxd:rewatch>
  <letterboxd:filmTitle>Dune</letterboxd:filmTitle><letterboxd:filmYear>2021</letterboxd:filmYear></item>
<item><title>Dune, 2021</title><link>https://letterboxd.com/u/film/dune-2021/1/</link>
  <letterboxd:watchedDate>2026-01-10</letterboxd:watchedDate>
  <letterboxd:filmTitle>Dune</letterboxd:filmTitle><letterboxd:filmYear>2021</letterboxd:filmYear></item>
<item><title>My list</title><link>https://letterboxd.com/u/list/x/</link><description>list</description></item>
<item><title>Tom &amp; Jerry</title><link>https://letterboxd.com/u/film/tj/</link>
  <letterboxd:watchedDate>2026-05-01</letterboxd:watchedDate>
  <letterboxd:filmTitle><![CDATA[Tom & Jerry]]></letterboxd:filmTitle><letterboxd:filmYear>2021</letterboxd:filmYear></item>
<item><title>Babel</title><link>https://letterboxd.com/u/film/babel/</link>
  <letterboxd:filmTitle>Babel</letterboxd:filmTitle><letterboxd:filmYear>2006</letterboxd:filmYear></item>
</channel></rss>`;

test("keeps diary films only, drops rewatches and lists, newest first", () => {
  assert.deepEqual(parseLetterboxd(feed), [
    { title: "Tom & Jerry", year: 2021, watched: "2026-05-01", href: "https://letterboxd.com/u/film/tj/" },
    { title: "Dune", year: 2021, watched: "2026-03-02", href: "https://letterboxd.com/u/film/dune-2021/" },
  ]);
});

test("empty feed gives empty list", () => {
  assert.deepEqual(parseLetterboxd("<rss></rss>"), []);
});
