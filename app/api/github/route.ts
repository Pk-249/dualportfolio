import { NextResponse } from "next/server";

export const revalidate = 900;

const headers = {
  Accept: "application/vnd.github+json",
  "X-GitHub-Api-Version": "2022-11-28",
  "User-Agent": "DualPortfolio",
};

type GitHubRepo = {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  default_branch: string;
  fork: boolean;
  archived: boolean;
};

type GitHubCommit = {
  sha: string;
  html_url: string;
  commit: {
    message: string;
    author: { date: string } | null;
    committer: { date: string } | null;
  };
};

export async function GET() {
  try {
    const [profileResponse, reposResponse] = await Promise.all([
      fetch("https://api.github.com/users/Pk-249", {
        headers,
        next: { revalidate: 900 },
      }),
      fetch(
        "https://api.github.com/users/Pk-249/repos?sort=updated&per_page=100",
        { headers, next: { revalidate: 900 } }
      ),
    ]);

    if (!profileResponse.ok || !reposResponse.ok) {
      const response = !profileResponse.ok
        ? profileResponse
        : reposResponse;

      return NextResponse.json(
        {
          error:
            response.status === 403 || response.status === 429
              ? "GitHub API rate limit reached. Please try again later."
              : "GitHub profile data is temporarily unavailable.",
        },
        { status: response.status === 429 || response.status === 403 ? 429 : 502 }
      );
    }

    const profile = await profileResponse.json();
    const allRepos: GitHubRepo[] = await reposResponse.json();

    const repos = allRepos
      .filter((repo) => !repo.fork && !repo.archived)
      .sort(
        (a, b) =>
          new Date(b.updated_at).getTime() -
          new Date(a.updated_at).getTime()
      )
      .slice(0, 6);

    const since = new Date();
    since.setUTCDate(since.getUTCDate() - 365);
    const sinceISO = since.toISOString();

    const repoAnalytics = await Promise.all(
      repos.map(async (repo) => {
        const [commitResponse, languageResponse] = await Promise.all([
          fetch(
            `https://api.github.com/repos/${encodeURIComponent(profile.login)}/${encodeURIComponent(repo.name)}/commits?per_page=100&since=${encodeURIComponent(sinceISO)}`,
            { headers, next: { revalidate: 900 } }
          ),
          fetch(
            `https://api.github.com/repos/${encodeURIComponent(profile.login)}/${encodeURIComponent(repo.name)}/languages`,
            { headers, next: { revalidate: 900 } }
          ),
        ]);

        let commits: GitHubCommit[] = [];
        let languages: Record<string, number> = {};

        if (commitResponse.ok) {
          const result = await commitResponse.json();
          if (Array.isArray(result)) commits = result;
        }

        if (languageResponse.ok) {
          const result = await languageResponse.json();
          if (result && typeof result === "object") languages = result;
        }

        return { repo, commits, languages };
      })
    );

    const activity = repoAnalytics
      .flatMap(({ repo, commits }) =>
        commits.map((commit) => {
          const date =
            commit.commit.author?.date ||
            commit.commit.committer?.date ||
            repo.updated_at;

          return {
            id: commit.sha,
            repository: repo.full_name,
            message: commit.commit.message || "Updated repository",
            sha: commit.sha,
            date,
            url: commit.html_url,
          };
        })
      )
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    const latestActivity = activity.slice(0, 6);

    const dailyCounts: Record<string, number> = {};

    for (const commit of activity) {
      const day = new Date(commit.date).toISOString().slice(0, 10);
      dailyCounts[day] = (dailyCounts[day] || 0) + 1;
    }

    const contributionDays = [];
    const today = new Date();
    const maxCount = Math.max(1, ...Object.values(dailyCounts));

    for (let i = 364; i >= 0; i--) {
      const date = new Date(today);
      date.setUTCDate(date.getUTCDate() - i);
      const key = date.toISOString().slice(0, 10);
      const count = dailyCounts[key] || 0;

      contributionDays.push({
        date: key,
        count,
        level:
          count === 0
            ? 0
            : count >= maxCount
              ? 4
              : count >= maxCount * 0.75
                ? 3
                : count >= maxCount * 0.5
                  ? 2
                  : 1,
      });
    }

    const languageTotals: Record<string, number> = {};

    for (const { languages } of repoAnalytics) {
      for (const [language, bytes] of Object.entries(languages)) {
        languageTotals[language] = (languageTotals[language] || 0) + bytes;
      }
    }

    const totalBytes = Object.values(languageTotals).reduce(
      (sum, bytes) => sum + bytes,
      0
    );

    const languageStats = Object.entries(languageTotals)
      .sort((a, b) => b[1] - a[1])
      .map(([name, bytes]) => ({
        name,
        bytes,
        percentage: totalBytes > 0 ? (bytes / totalBytes) * 100 : 0,
      }));

    return NextResponse.json(
      {
        profile: {
          ...profile,
          avatar_url: "/api/github/avatar",
        },
        repos,
        activity: latestActivity,
        analytics: {
          commits: activity.length,
          repositoriesAnalyzed: repos.length,
          contributionDays,
          languages: languageStats,
        },
        updatedAt: new Date().toISOString(),
      },
      {
        headers: {
          "Cache-Control": "public, s-maxage=900, stale-while-revalidate=1800",
        },
      }
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to connect to GitHub." },
      { status: 500 }
    );
  }
}
