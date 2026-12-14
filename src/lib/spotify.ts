// Server-only. Pure fetch code (no Next imports) so scripts/check-apis.ts can run it too.
export type Track = {
  title: string;
  artist: string;
  album: string;
  cover?: string;
  url: string;
  isPlaying: boolean;
};

type SpotifyTrack = {
  name: string;
  external_urls: { spotify: string };
  artists: { name: string }[];
  album: { name: string; images: { url: string; width: number }[] };
};

const toTrack = (t: SpotifyTrack, isPlaying: boolean): Track => ({
  title: t.name,
  artist: t.artists.map((a) => a.name).join(", "),
  album: t.album.name,
  // smallest image that is still >= 128px wide
  cover: [...t.album.images].sort((a, b) => a.width - b.width).find((i) => i.width >= 128)?.url,
  url: t.external_urls.spotify,
  isPlaying,
});

async function getAccessToken(): Promise<string> {
  const { SPOTIFY_CLIENT_ID: id, SPOTIFY_CLIENT_SECRET: secret, SPOTIFY_REFRESH_TOKEN: refresh } = process.env;
  if (!id || !secret || !refresh) throw new Error("missing env");
  const res = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: {
      Authorization: `Basic ${Buffer.from(`${id}:${secret}`).toString("base64")}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({ grant_type: "refresh_token", refresh_token: refresh }),
  });
  if (!res.ok) throw new Error(`token ${res.status}`);
  return (await res.json()).access_token;
}

/** Now playing, else last played. Throws with a short reason; callers decide to hide. */
export async function fetchSpotifyTrack(): Promise<Track | null> {
  const token = await getAccessToken();
  const headers = { Authorization: `Bearer ${token}` };

  const now = await fetch("https://api.spotify.com/v1/me/player/currently-playing", { headers });
  if (now.status === 200) {
    const data = await now.json();
    // item is null for ads/podcasts in some states; fall through to recently played
    if (data?.item?.type === "track") return toTrack(data.item, Boolean(data.is_playing));
  } else if (now.status !== 204) {
    throw new Error(`currently-playing ${now.status}`);
  }

  const recent = await fetch("https://api.spotify.com/v1/me/player/recently-played?limit=1", { headers });
  if (!recent.ok) throw new Error(`recently-played ${recent.status}`);
  const item = (await recent.json()).items?.[0]?.track;
  return item ? toTrack(item, false) : null;
}
