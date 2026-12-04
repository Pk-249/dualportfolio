"use client";

import { useCallback, useEffect, useState } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  Code2,
  FolderGit2,
  GitBranch,
  GitCommitHorizontal,
  RefreshCw,
  Star,
} from "lucide-react";
import { ViewportReveal } from "./MotionPrimitives";

type Profile = {
  login: string;
  name: string | null;
  avatar_url: string;
  bio: string | null;
  html_url: string;
  public_repos: number;
  followers: number;
  following: number;
};

type Repository = {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
};

type Activity = {
  id: string;
  repository: string;
  message: string;
  sha: string;
  date: string;
  url: string;
};

type ContributionDay = {
  date: string;
  count: number;
  level: number;
};

type Language = {
  name: string;
  bytes: number;
  percentage: number;
};

type GitHubData = {
  profile: Profile;
  repos: Repository[];
  activity: Activity[];
  analytics: {
    commits: number;
    repositoriesAnalyzed: number;
    contributionDays: ContributionDay[];
    languages: Language[];
  };
  updatedAt: string;
};

function formatDate(date: string) {
  return new Date(date).toLocaleDateString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function formatBytes(bytes: number) {
  if (bytes >= 1000000) return `${(bytes / 1000000).toFixed(1)} MB`;
  if (bytes >= 1000) return `${(bytes / 1000).toFixed(1)} KB`;
  return `${bytes} B`;
}

function ContributionGraph({ days }: { days: ContributionDay[] }) {
  const monthLabels = days.map((day, index) => {
    if (index === 0) return "";
    const current = new Date(`${day.date}T00:00:00Z`);
    const previous = new Date(`${days[index - 1].date}T00:00:00Z`);
    return current.getUTCMonth() !== previous.getUTCMonth()
      ? current.toLocaleDateString(undefined, {
          month: "short",
          timeZone: "UTC",
        })
      : "";
  });

  return (
    <div className="github-contribution-chart">
      <div className="github-contribution-months">
        {monthLabels.map((label, index) => (
          <span key={index}>{label}</span>
        ))}
      </div>

      <div className="github-contribution-grid">
        {days.map((day) => (
          <span
            key={day.date}
            className={`github-contribution-cell level-${day.level}`}
            title={`${day.count} retrieved commit${day.count === 1 ? "" : "s"} · ${day.date}`}
          />
        ))}
      </div>

      <div className="github-contribution-legend">
        <span>LESS</span>
        {[0, 1, 2, 3, 4].map((level) => (
          <span
            key={level}
            className={`github-contribution-cell level-${level}`}
          />
        ))}
        <span>MORE</span>
      </div>
    </div>
  );
}

export default function GitHubShowcase() {
  const [data, setData] = useState<GitHubData | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const fetchGitHub = useCallback(async (isInitial: boolean) => {
    if (isInitial) setLoading(true);
    else setRefreshing(true);

    try {
      const response = await fetch("/api/github");
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "GitHub information is unavailable.");
      }

      setData(result);
      setError("");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "GitHub connection unavailable."
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    let active = true;

    async function loadInitial() {
      try {
        const response = await fetch("/api/github");
        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.error || "GitHub information is unavailable.");
        }

        if (active) {
          setData(result);
          setError("");
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error ? err.message : "GitHub connection unavailable."
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadInitial();

    const interval = window.setInterval(() => {
      fetchGitHub(false);
    }, 900000);

    return () => {
      active = false;
      window.clearInterval(interval);
    };
  }, [fetchGitHub]);

  const profile = data?.profile;
  const analytics = data?.analytics;

  return (
    <ViewportReveal>
      <section className="home-github">
        <div className="home-github-heading">
          <div>
            <span className="section-kicker">OPEN SOURCE / GITHUB</span>
            <h2>
              Building in public<span>.</span>
            </h2>
            <p>
              A live window into my code, experiments and ongoing development.
            </p>
          </div>

          <a
            href="https://github.com/Pk-249"
            target="_blank"
            rel="noopener noreferrer"
            className="home-github-link"
          >
            <span>GITHUB PROFILE</span>
            <ArrowUpRight size={14} />
          </a>
        </div>

        {loading && (
          <div className="home-github-state">
            <span className="status-dot" />
            <span>CONNECTING TO GITHUB...</span>
          </div>
        )}

        {!loading && error && !data && (
          <div className="home-github-state github-error-state">
            <AlertCircle size={18} />
            <div>
              <strong>GITHUB DATA UNAVAILABLE</strong>
              <p>{error}</p>
              <button type="button" onClick={() => fetchGitHub(true)}>
                <span>RETRY</span>
                <ArrowUpRight size={13} />
              </button>
            </div>
          </div>
        )}

        {profile && data && analytics && (
          <>
            <div className="home-github-profile">
              <div className="home-github-identity">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={profile.avatar_url} alt="GitHub avatar" />
                <div>
                  <span>DEVELOPER PROFILE</span>
                  <h3>{profile.name || profile.login}</h3>
                  <p>@{profile.login}</p>
                </div>
                <a
                  href={profile.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit GitHub profile"
                  className="github-ext-btn"
                >
                  <ArrowUpRight size={16} />
                </a>
              </div>

              <p className="home-github-bio">
                {profile.bio || "Exploring, building and learning."}
              </p>

              <div className="home-github-stats">
                <div>
                  <strong>{profile.public_repos}</strong>
                  <span>PUBLIC REPOSITORIES</span>
                </div>
                <div>
                  <strong>{profile.followers}</strong>
                  <span>FOLLOWERS</span>
                </div>
                <div>
                  <strong>{profile.following}</strong>
                  <span>FOLLOWING</span>
                </div>
              </div>
            </div>

            <div className="github-analytics">
              <div className="github-analytics-heading">
                <span className="section-kicker">CODE INTELLIGENCE</span>
                <h3>Development analytics.</h3>
                <p>
                  Activity and code statistics retrieved from public
                  repositories.
                </p>
              </div>

              <div className="github-analytics-stats">
                <div className="github-analytics-card">
                  <GitCommitHorizontal size={17} />
                  <strong>{analytics.commits}</strong>
                  <small>COMMITS RETRIEVED</small>
                </div>

                <div className="github-analytics-card">
                  <FolderGit2 size={17} />
                  <strong>{analytics.repositoriesAnalyzed}</strong>
                  <small>REPOS ANALYZED</small>
                </div>

                <div className="github-analytics-card">
                  <Code2 size={17} />
                  <strong>{analytics.languages.length}</strong>
                  <small>LANGUAGES DETECTED</small>
                </div>
              </div>

              <div className="github-analytics-panel">
                <div className="github-panel-heading">
                  <div>
                    <span className="section-kicker">365 DAY WINDOW</span>
                    <h4>Commit activity.</h4>
                  </div>
                  <span className="github-panel-badge">PUBLIC REPOS</span>
                </div>

                <ContributionGraph days={analytics.contributionDays} />

                <p className="github-graph-note">
                  Based on up to 100 recent commits per repository retrieved
                  from the GitHub API. This is not GitHub&apos;s official
                  contribution calendar.
                </p>
              </div>

              <div className="github-analytics-panel">
                <div className="github-panel-heading">
                  <div>
                    <span className="section-kicker">CODE COMPOSITION</span>
                    <h4>Languages.</h4>
                  </div>
                  <span className="github-panel-badge">
                    {analytics.languages.length} TYPES
                  </span>
                </div>

                {analytics.languages.length > 0 ? (
                  <>
                    <div className="github-language-track">
                      {analytics.languages.map((language, index) => (
                        <span
                          key={language.name}
                          className={`github-language-segment language-segment-${index % 6}`}
                          style={{ width: `${language.percentage}%` }}
                          title={`${language.name} ${language.percentage.toFixed(1)}%`}
                        />
                      ))}
                    </div>

                    <div className="github-language-list">
                      {analytics.languages.map((language, index) => (
                        <div
                          className="github-language-item"
                          key={language.name}
                        >
                          <div className="github-language-label">
                            <span
                              className={`github-language-dot language-dot-${index % 6}`}
                            />
                            <strong>{language.name}</strong>
                          </div>

                          <div className="github-language-details">
                            <span>{language.percentage.toFixed(1)}%</span>
                            <span>{formatBytes(language.bytes)}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                ) : (
                  <div className="github-analytics-empty">
                    Language statistics are not available yet.
                  </div>
                )}

                <p className="github-graph-note">
                  Percentages are based on GitHub&apos;s language byte totals
                  across the repositories analyzed.
                </p>
              </div>
            </div>

            <div className="home-github-repo-heading">
              <div>
                <span className="section-kicker">CODE ARCHIVE</span>
                <h3>Latest repositories.</h3>
              </div>
              <span>{data.repos.length} SHOWN</span>
            </div>

            <div className="home-github-repos">
              {data.repos.map((repo) => (
                <a
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="home-github-repo"
                  key={repo.id}
                >
                  <div className="home-github-repo-top">
                    <FolderGit2 size={15} />
                    <ArrowUpRight size={15} />
                  </div>

                  <h4>{repo.name}</h4>
                  <p>{repo.description || "No description provided yet."}</p>

                  <div className="home-github-repo-meta">
                    <span>{repo.language || "Other"}</span>
                    <span>
                      <Star size={11} /> {repo.stargazers_count}
                    </span>
                    <span>
                      <GitBranch size={11} /> {repo.forks_count}
                    </span>
                  </div>
                </a>
              ))}
            </div>

            <div className="home-github-activity">
              <div className="home-github-repo-heading">
                <div>
                  <span className="section-kicker">DEVELOPMENT LOG</span>
                  <h3>Recent public activity.</h3>
                </div>
                <span>LATEST COMMITS</span>
              </div>

              {data.activity.length > 0 ? (
                <div className="home-github-activity-list">
                  {data.activity.map((item) => (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="home-github-activity-item"
                      key={item.id}
                    >
                      <span className="home-github-activity-icon">
                        <GitCommitHorizontal size={14} />
                      </span>
                      <div className="home-github-activity-content">
                        <strong>{item.message.split("\n")[0]}</strong>
                        <span>{item.repository}</span>
                      </div>
                      <time>{formatDate(item.date)}</time>
                    </a>
                  ))}
                </div>
              ) : (
                <div className="home-github-empty">
                  No public commits are currently available.
                </div>
              )}
            </div>

            <div className="home-github-foot">
              <span className="status-dot" />
              {refreshing ? (
                <span>REFRESHING GITHUB DATA...</span>
              ) : (
                <span>LIVE DATA · LAST SYNC {formatDate(data.updatedAt)}</span>
              )}

              <button
                type="button"
                onClick={() => fetchGitHub(false)}
                disabled={refreshing}
                aria-label="Refresh GitHub information"
                title="Refresh GitHub data"
              >
                <RefreshCw
                  size={13}
                  className={refreshing ? "spin-icon" : ""}
                />
              </button>
            </div>

            {error && (
              <p className="home-github-warning">
                Refresh failed. Showing the last successfully loaded data.
              </p>
            )}
          </>
        )}
      </section>
    </ViewportReveal>
  );
}
