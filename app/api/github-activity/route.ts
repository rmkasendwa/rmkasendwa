import { NextResponse } from 'next/server';

export async function GET() {
  const token = process.env.GITHUB_ACTIVITY_TOKEN;
  if (!token) return NextResponse.json({ unavailable: true }, { status: 503 });

  try {
    const response = await fetch('https://api.github.com/graphql', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        query: `{ user(login: "rmkasendwa") { repositories(privacy: PUBLIC, ownerAffiliations: OWNER) { totalCount } contributionsCollection { totalPullRequestContributions contributionCalendar { totalContributions weeks { contributionDays { date contributionCount contributionLevel } } } } } }`,
      }),
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error('GitHub unavailable');

    const payload = await response.json();
    const user = payload.data?.user;
    const collection = user?.contributionsCollection;

    if (payload.errors || !collection?.contributionCalendar)
      throw new Error('Invalid GitHub response');

    return NextResponse.json(
      {
        calendar: collection.contributionCalendar,
        repositories: user.repositories.totalCount,
        pullRequests: collection.totalPullRequestContributions,
      },
      { headers: { 'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=600' } },
    );
  } catch {
    return NextResponse.json({ unavailable: true }, { status: 503 });
  }
}
