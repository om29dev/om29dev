import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Check, ChevronDown, GitPullRequest } from 'lucide-react';
import generatedContributions from '../data/generatedContributions.json';
import { personalInfo, siteContent } from '../data/portfolioData';
import type { MergedPullRequest } from '../types';

const featuredOrganizations = [
  { login: 'open-telemetry', name: '@open-telemetry' },
  { login: 'owasp', name: '@OWASP' },
  { login: 'microsoft', name: '@microsoft' },
];

const organizationNames: Record<string, string> = Object.fromEntries(
  featuredOrganizations.map(({ login, name }) => [login, name])
);

export const Contributions: React.FC = () => {
  const [activeOrganization, setActiveOrganization] = useState('all');
  const [showMoreOrganizations, setShowMoreOrganizations] = useState(false);
  const pullRequests: MergedPullRequest[] = generatedContributions.pullRequests;

  const otherOrganizations = useMemo(() => {
    const featuredLogins = new Set(featuredOrganizations.map(({ login }) => login));
    return [...new Set(pullRequests.map(({ organization }) => organization.toLowerCase()))]
      .filter((organization) => !featuredLogins.has(organization))
      .sort((left, right) => left.localeCompare(right));
  }, [pullRequests]);

  const visiblePullRequests = activeOrganization === 'all'
    ? pullRequests
    : pullRequests.filter(({ organization }) => organization.toLowerCase() === activeOrganization);

  const organizationCount = (organization: string) =>
    pullRequests.filter(({ organization: login }) => login.toLowerCase() === organization).length;

  const organizationButton = (login: string, name: string) => {
    const selected = activeOrganization === login;
    return (
      <button
        key={login}
        type="button"
        aria-pressed={selected}
        onClick={() => setActiveOrganization(selected ? 'all' : login)}
        className={`inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-sm font-medium shadow-sm backdrop-blur-xl transition-colors ${
          selected
            ? 'border-blue-400/70 bg-blue-500/10 text-blue-700 dark:text-blue-300'
            : 'border-slate-200/80 bg-white/65 text-slate-700 hover:border-blue-300 dark:border-slate-700/80 dark:bg-slate-900/55 dark:text-slate-200 dark:hover:border-blue-700'
        }`}
      >
        <img
          src={`https://github.com/${login}.png?size=64`}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="h-6 w-6 rounded-md border border-slate-200/70 bg-white dark:border-slate-700"
        />
        <span>{name}</span>
        <span className="text-xs text-slate-500 dark:text-slate-400">{organizationCount(login)}</span>
      </button>
    );
  };

  return (
    <section id="contributions" className="scroll-mt-24 border-t border-slate-200/80 py-8 dark:border-slate-800/80 sm:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400 sm:text-sm">
              {siteContent.sections.contributions.eyebrow}
            </p>
            <h2 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              {siteContent.sections.contributions.title}
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              {siteContent.sections.contributions.description}
            </p>
          </div>
          <a
            href={`${personalInfo.contacts.github}?tab=overview`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400 sm:text-sm"
          >
            {siteContent.sections.contributions.activityLink} <ArrowUpRight size={14} />
          </a>
        </div>

        <div className="mb-5 flex flex-wrap items-center gap-2">
          {featuredOrganizations.map(({ login, name }) => organizationButton(login, name))}
          {showMoreOrganizations && otherOrganizations.map((login) =>
            organizationButton(login, organizationNames[login] ?? `@${login}`)
          )}
          {otherOrganizations.length > 0 && (
            <button
              type="button"
              aria-expanded={showMoreOrganizations}
              onClick={() => setShowMoreOrganizations((visible) => !visible)}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-slate-200/80 bg-white/45 px-4 text-sm font-medium text-slate-600 backdrop-blur-xl transition-colors hover:border-blue-300 hover:text-blue-600 dark:border-slate-700/80 dark:bg-slate-900/40 dark:text-slate-300 dark:hover:border-blue-700 dark:hover:text-blue-400"
            >
              {showMoreOrganizations ? 'Less' : 'More'}
              <ChevronDown size={15} className={showMoreOrganizations ? 'rotate-180 transition-transform' : 'transition-transform'} />
            </button>
          )}
        </div>

        {visiblePullRequests.length === 0 ? (
          <p role="status" className="rounded-2xl border border-slate-200/70 bg-white/45 px-5 py-6 text-sm text-slate-600 backdrop-blur-xl dark:border-slate-700/70 dark:bg-slate-900/40 dark:text-slate-400">
            {pullRequests.length === 0
              ? 'Merged pull requests will appear here after the GitHub contribution sync runs.'
              : 'No merged pull requests are currently synced for this organization.'}
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {visiblePullRequests.map((pullRequest) => (
              <a
                key={`${pullRequest.organization}/${pullRequest.repository}#${pullRequest.number}`}
                href={pullRequest.url}
                target="_blank"
                rel="noreferrer"
                className="group rounded-2xl border border-white/60 bg-white/55 p-4 shadow-lg shadow-slate-950/5 backdrop-blur-xl transition-colors hover:border-blue-300 dark:border-slate-700/60 dark:bg-slate-900/45 dark:hover:border-blue-700"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-start gap-3">
                    <GitPullRequest size={18} className="mt-0.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    <div className="min-w-0">
                      <p className="line-clamp-2 text-sm font-semibold text-slate-900 dark:text-white">
                        {pullRequest.title}
                      </p>
                      <p className="mt-1 truncate text-xs text-slate-500 dark:text-slate-400">
                        {pullRequest.organization}/{pullRequest.repository} #{pullRequest.number}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight size={15} className="shrink-0 text-slate-400 transition-colors group-hover:text-blue-500" />
                </div>
                <div className="mt-4 flex items-center gap-1.5 border-t border-slate-200/70 pt-3 text-xs font-medium text-emerald-700 dark:border-slate-700/70 dark:text-emerald-300">
                  <Check size={14} />
                  Merged
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
