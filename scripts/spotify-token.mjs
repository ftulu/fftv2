// One-time: prints a Spotify refresh token.
// 1) Put SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET in .env.local
// 2) In the Spotify app settings add the redirect URI http://127.0.0.1:8888/callback
// 3) node --env-file=.env.local scripts/spotify-token.mjs   and open the printed URL
import http from "node:http";

const { SPOTIFY_CLIENT_ID: id, SPOTIFY_CLIENT_SECRET: secret } = process.env;
if (!id || !secret) {
  console.error("SPOTIFY_CLIENT_ID / SPOTIFY_CLIENT_SECRET missing in .env.local");
  process.exit(1);
}
const redirect = "http://127.0.0.1:8888/callback";
const auth = new URL("https://accounts.spotify.com/authorize");
auth.search = new URLSearchParams({
  client_id: id,
  response_type: "code",
  redirect_uri: redirect,
  scope: "user-read-currently-playing user-read-recently-played",
}).toString();

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, redirect);
  if (url.pathname !== "/callback") return res.writeHead(404).end();
  const code = url.searchParams.get("code");
  if (!code) {
    res.end(`Authorization failed: ${url.searchParams.get("error")}`);
    return server.close();
  }
  const tokenRes = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: {
      Authorization: `Basic ${Buffer.from(`${id}:${secret}`).toString("base64")}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({ grant_type: "authorization_code", code, redirect_uri: redirect }),
  });
  const json = await tokenRes.json();
  if (!json.refresh_token) {
    console.error("Token exchange failed:", json);
    res.end("Token exchange failed, see terminal.");
  } else {
    console.log("\nSPOTIFY_REFRESH_TOKEN=" + json.refresh_token + "\n");
    console.log("Add this line to .env.local and to Vercel (mark it Sensitive).");
    res.end("Done. You can close this tab and go back to the terminal.");
  }
  server.close();
});

server.listen(8888, "127.0.0.1", () => console.log("Open this URL in your browser:\n\n" + auth.toString() + "\n"));
