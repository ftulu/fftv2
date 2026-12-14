// Server-only, no Next imports (also used by scripts/check-apis.ts).
export type ContributionDay = { date: string; count: number };
export type Contributions = { total: number; weeks: ContributionDay[][] };

const QUERY = `query($login: String!) {
  user(login: $login) {
    contributionsCollection {
      contributionCalendar {
        totalContributions
        weeks { contributionDays { date contributionCount } }
      }
    }
  }
}`;

export async function fetchGithubContributions(): Promise<Contributions> {
  const { GITHUB_TOKEN: token, GITHUB_USERNAME: login } = process.env;
  if (!token || !login) throw new Error("missing env");
  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ query: QUERY, variables: { login } }),
  });
  if (!res.ok) throw new Error(`graphql ${res.status}`);
  const json = await res.json();
  const cal = json.data?.user?.contributionsCollection?.contributionCalendar;
  if (!cal) throw new Error(json.errors?.[0]?.message ?? "no data");
  return {
    total: cal.totalContributions,
    weeks: cal.weeks.map((w: { contributionDays: { date: string; contributionCount: number }[] }) =>
      w.contributionDays.map((d) => ({ date: d.date, count: d.contributionCount })),
    ),
  };
}
