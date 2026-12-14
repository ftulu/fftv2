// npm run check:apis : test each API with the keys in .env.local (or the shell env).
import { fetchSpotifyTrack } from "../src/lib/spotify.ts";
import { fetchLetterboxdFilms } from "../src/lib/letterboxd.ts";
import { fetchGithubContributions } from "../src/lib/github.ts";

const checks: [string, () => Promise<string>][] = [
  ["spotify", async () => {
    const t = await fetchSpotifyTrack();
    return t ? `${t.isPlaying ? "now playing" : "last played"}: ${t.title} · ${t.artist}` : "no recent track";
  }],
  ["letterboxd", async () => `${(await fetchLetterboxdFilms()).length} diary films in feed`],
  ["github", async () => `${(await fetchGithubContributions()).total} contributions in the last year`],
];

let failed = 0;
for (const [name, run] of checks) {
  try {
    console.log(`${name.padEnd(11)} OK    ${await run()}`);
  } catch (e) {
    failed++;
    console.log(`${name.padEnd(11)} HIDDEN ${(e as Error).message}`);
  }
}
process.exitCode = failed ? 1 : 0;
