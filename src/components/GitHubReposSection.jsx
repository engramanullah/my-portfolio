import { useCallback, useEffect, useState } from 'react';
import { FiArrowUpRight, FiGithub, FiLock, FiRefreshCw } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import Tag from './ui/Tag';
import {
  REPO_CACHE_KEY,
  REPO_CACHE_TTL_MS,
  fallbackRepositories,
  githubAccounts,
} from '../data/repositories';

function normalizeApiRepos(apiList, staticList) {
  const staticByName = new Map(
    (staticList || []).map((item) => [item.name.toLowerCase(), item])
  );

  const normalizedPublic = (apiList || []).map((repo) => {
    const matchedStatic = staticByName.get(repo.name.toLowerCase());
    return {
      name: repo.name,
      description:
        repo.description ||
        matchedStatic?.description ||
        'Public GitHub repository.',
      language: repo.language || matchedStatic?.language || null,
      stars: typeof repo.stargazers_count === 'number' ? repo.stargazers_count : 0,
      visibility: 'public',
      url: repo.html_url,
      projectSlug: matchedStatic?.projectSlug || null,
    };
  });

  const privateExtras = (staticList || []).filter(
    (item) => item.visibility === 'private'
  );

  return [...normalizedPublic, ...privateExtras];
}

function readCachedRepositories() {
  try {
    const raw = window.sessionStorage.getItem(REPO_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (
      parsed?.timestamp &&
      Date.now() - parsed.timestamp < REPO_CACHE_TTL_MS &&
      parsed?.data
    ) {
      return parsed;
    }
  } catch {
    // Ignore blocked or malformed sessionStorage
  }
  return null;
}

async function fetchLiveRepositories(signal) {
  const results = await Promise.all(
    githubAccounts.map(async (account) => {
      const res = await fetch(account.apiUrl, {
        signal,
        headers: { Accept: 'application/vnd.github+json' },
      });
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      const json = await res.json();
      return [
        account.id,
        normalizeApiRepos(json, fallbackRepositories[account.id]),
      ];
    })
  );

  const merged = Object.fromEntries(results);
  const now = Date.now();
  try {
    window.sessionStorage.setItem(
      REPO_CACHE_KEY,
      JSON.stringify({ timestamp: now, data: merged })
    );
  } catch {
    // Ignore sessionStorage quota errors
  }

  return { data: merged, timestamp: now };
}

export default function GitHubReposSection() {
  const [initialCache] = useState(() => readCachedRepositories());
  const [activeAccount, setActiveAccount] = useState(githubAccounts[0].id);
  const [repoMap, setRepoMap] = useState(
    () => initialCache?.data || fallbackRepositories
  );
  const [sourceMode, setSourceMode] = useState(() =>
    initialCache ? 'cached' : 'loading'
  );
  const [cachedAt, setCachedAt] = useState(
    () => initialCache?.timestamp || null
  );

  useEffect(() => {
    if (initialCache) return undefined;

    let cancelled = false;
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 5500);

    fetchLiveRepositories(controller.signal)
      .then((result) => {
        if (cancelled) return;
        setRepoMap(result.data);
        setCachedAt(result.timestamp);
        setSourceMode('live');
      })
      .catch(() => {
        if (cancelled) return;
        setRepoMap(fallbackRepositories);
        setSourceMode('fallback');
      })
      .finally(() => {
        window.clearTimeout(timer);
      });

    return () => {
      cancelled = true;
      controller.abort();
      window.clearTimeout(timer);
    };
  }, [initialCache]);

  const handleManualRefresh = useCallback(async () => {
    setSourceMode('loading');
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 5500);
    try {
      const result = await fetchLiveRepositories(controller.signal);
      setRepoMap(result.data);
      setCachedAt(result.timestamp);
      setSourceMode('live');
    } catch {
      setRepoMap(fallbackRepositories);
      setSourceMode('fallback');
    } finally {
      window.clearTimeout(timer);
    }
  }, []);

  const currentAccountMeta =
    githubAccounts.find((a) => a.id === activeAccount) || githubAccounts[0];
  const currentRepos = repoMap[activeAccount] || [];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border border-[var(--border)] bg-[var(--bg)] p-4 sm:p-5">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="GitHub accounts">
          {githubAccounts.map((acc) => {
            const isActive = activeAccount === acc.id;
            return (
              <button
                key={acc.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveAccount(acc.id)}
                className={`min-h-[42px] px-4 inline-flex items-center gap-2 font-mono text-xs border transition-colors cursor-pointer ${
                  isActive
                    ? 'border-[var(--accent)] bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)]'
                    : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--accent)]'
                }`}
              >
                <FiGithub size={14} aria-hidden="true" />
                <span>{acc.displayHandle}</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-[11px] text-[var(--text-muted)]">
            {sourceMode === 'loading'
              ? 'Loading GitHub API...'
              : sourceMode === 'live'
              ? 'Live GitHub API (cached 10m)'
              : sourceMode === 'cached'
              ? `Session cache (${new Date(cachedAt).toLocaleTimeString()})`
              : 'Static fallback data (API unavailable or rate-limited)'}
          </span>

          <button
            type="button"
            onClick={handleManualRefresh}
            aria-label="Refresh repository list"
            className="min-h-[40px] px-3 inline-flex items-center gap-1.5 border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] font-mono text-[11px] text-[var(--text)] transition-colors cursor-pointer"
          >
            <FiRefreshCw size={12} aria-hidden="true" />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--text-muted)]">
        <p>{currentAccountMeta.note}</p>
        <a
          href={currentAccountMeta.profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-mono text-[var(--accent-text)] hover:underline"
        >
          <span>Open {currentAccountMeta.id} on GitHub</span>
          <FiArrowUpRight size={13} aria-hidden="true" />
        </a>
      </div>

      {sourceMode === 'loading' ? (
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
          aria-label="Loading repositories"
        >
          {[1, 2, 3, 4, 5, 6].map((idx) => (
            <div
              key={idx}
              className="border border-[var(--border)] bg-[var(--bg)] p-5 space-y-3 animate-pulse"
            >
              <div className="h-4 w-1/2 bg-[var(--border)]" />
              <div className="h-3 w-full bg-[var(--border)]" />
              <div className="h-3 w-4/5 bg-[var(--border)]" />
              <div className="h-6 w-1/3 bg-[var(--border)] mt-2" />
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {currentRepos.map((repo) => (
            <article
              key={`${activeAccount}-${repo.name}`}
              className="border border-[var(--border)] hover:border-[var(--accent)] bg-[var(--bg)] hover:bg-[var(--surface-hover)] p-5 flex flex-col justify-between gap-4 transition-colors"
            >
              <div className="space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-mono text-sm font-semibold text-[var(--text)] break-words">
                    {repo.name}
                  </h3>
                  <Tag tone={repo.visibility === 'private' ? 'default' : 'accent'}>
                    {repo.visibility === 'private' ? 'Private Org' : 'Public'}
                  </Tag>
                </div>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                  {repo.description}
                </p>
              </div>

              <div className="pt-3 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                  {repo.language ? <Tag tone="surface">{repo.language}</Tag> : null}
                  {typeof repo.stars === 'number' && repo.stars > 0 ? (
                    <Tag tone="surface">Stars: {repo.stars}</Tag>
                  ) : null}
                </div>

                <div className="flex items-center gap-2">
                  {repo.projectSlug ? (
                    <Link
                      to={`/projects/${repo.projectSlug}`}
                      className="min-h-[36px] px-2.5 inline-flex items-center border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] font-mono text-[11px] text-[var(--text)] hover:text-[var(--accent-text)] transition-colors"
                    >
                      Case Study
                    </Link>
                  ) : null}
                  {repo.url ? (
                    <a
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[36px] px-2.5 inline-flex items-center gap-1 bg-[var(--btn-primary-bg)] hover:bg-[var(--btn-primary-hover)] text-[var(--btn-primary-text)] font-mono text-[11px] transition-colors"
                    >
                      <span>Repo</span>
                      <FiArrowUpRight size={12} aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--text-muted)]">
                      <FiLock size={11} aria-hidden="true" />
                      <span>Private</span>
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
