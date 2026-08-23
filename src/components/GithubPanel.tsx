import { GitFork, RefreshCw, Star } from 'lucide-react';
import { Github } from './BrandIcons';
import { profile } from '../data/portfolio';
import { useGithub } from '../hooks';

const langColor: Record<string, string> = {
  TypeScript: 'bg-blue-500',
  JavaScript: 'bg-yellow-400',
  HTML: 'bg-orange-500',
  CSS: 'bg-purple-500',
  Python: 'bg-emerald-500',
  Java: 'bg-red-500',
};

function relative(iso: string) {
  const diff = Date.now() - new Date(iso).getTime();
  const days = Math.floor(diff / 86_400_000);
  if (days < 1) return 'today';
  if (days === 1) return 'yesterday';
  if (days < 30) return `${days} days ago`;
  const months = Math.floor(days / 30);
  return months < 12 ? `${months} mo ago` : `${Math.floor(months / 12)} yr ago`;
}

export default function GithubPanel() {
  const { status, user, repos, error, reload } = useGithub(profile.githubUser);

  return (
    <div className="container-x pb-4">
      <div className="reveal grad-ring glass overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line/70 p-5">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-surface2 text-ink">
              <Github className="h-5 w-5" />
            </span>
            <div>
              <h3 className="font-display text-lg font-semibold leading-tight">
                Live from GitHub
              </h3>
              <p className="text-xs text-muted">
                Pulled from the GitHub API when this page loads —{' '}
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand hover:underline"
                >
                  @{profile.githubUser}
                </a>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {status === 'ready' && user && (
              <dl className="flex gap-5 text-center">
                {[
                  { label: 'Repos', value: user.public_repos },
                  { label: 'Followers', value: user.followers },
                  { label: 'Following', value: user.following },
                ].map((s) => (
                  <div key={s.label}>
                    <dd className="font-display text-lg font-semibold tnum">{s.value}</dd>
                    <dt className="text-[11px] uppercase tracking-wider text-muted">{s.label}</dt>
                  </div>
                ))}
              </dl>
            )}
            <button
              onClick={reload}
              className="grid h-9 w-9 place-items-center rounded-full border border-line text-muted transition-colors hover:text-ink"
              aria-label="Refresh GitHub data"
            >
              <RefreshCw className={`h-4 w-4 ${status === 'loading' ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>

        {/* Loading skeletons */}
        {status === 'loading' && (
          <ul className="grid gap-4 p-5 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <li key={i} className="rounded-xl border border-line/70 p-4">
                <div className="relative overflow-hidden rounded bg-surface2">
                  <div className="h-4 w-1/2" />
                  <div className="absolute inset-0 animate-shimmer bg-gradient-to-r from-transparent via-line/60 to-transparent" />
                </div>
                <div className="mt-3 h-3 w-full rounded bg-surface2" />
                <div className="mt-2 h-3 w-4/5 rounded bg-surface2" />
                <div className="mt-4 h-3 w-24 rounded bg-surface2" />
              </li>
            ))}
          </ul>
        )}

        {/* Error state */}
        {status === 'error' && (
          <div className="flex flex-col items-start gap-3 p-6">
            <p className="text-sm text-ink">GitHub data is unavailable right now.</p>
            <p className="text-xs text-muted">
              {error} — the public API rate-limits unauthenticated requests. You can still browse
              everything on the profile.
            </p>
            <div className="flex gap-3">
              <button onClick={reload} className="btn-ghost">
                <RefreshCw className="h-4 w-4" />
                Try again
              </button>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
              >
                <Github className="h-4 w-4" />
                Open profile
              </a>
            </div>
          </div>
        )}

        {/* Ready */}
        {status === 'ready' && repos.length === 0 && (
          <div className="p-6">
            <p className="text-sm text-ink">No public repositories yet.</p>
            <p className="mt-1 text-xs text-muted">
              New work lands here automatically as soon as it is pushed.
            </p>
          </div>
        )}

        {status === 'ready' && repos.length > 0 && (
          <ul className="grid gap-4 p-5 sm:grid-cols-2 lg:grid-cols-3">
            {repos.map((repo) => (
              <li key={repo.id}>
                <a
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col rounded-xl border border-line/70 bg-surface/50 p-4 transition-all duration-200 ease-golden hover:-translate-y-0.5 hover:border-brand/50"
                >
                  <h4 className="truncate text-sm font-semibold text-ink group-hover:text-brand">
                    {repo.name}
                  </h4>
                  <p className="mt-1.5 line-clamp-2 flex-1 text-xs leading-relaxed text-muted">
                    {repo.description ?? 'No description yet.'}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-3 text-[11px] text-muted">
                    {repo.language && (
                      <span className="inline-flex items-center gap-1.5">
                        <span
                          className={`h-2 w-2 rounded-full ${langColor[repo.language] ?? 'bg-brand'}`}
                        />
                        {repo.language}
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1 tnum">
                      <Star className="h-3 w-3" />
                      {repo.stargazers_count}
                    </span>
                    <span className="inline-flex items-center gap-1 tnum">
                      <GitFork className="h-3 w-3" />
                      {repo.forks_count}
                    </span>
                    <span className="ml-auto">{relative(repo.pushed_at)}</span>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
