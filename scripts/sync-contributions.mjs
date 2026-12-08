import { writeFile } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const username = 'om29dev';
const apiBaseUrl = 'https://api.github.com';
const outputPath = fileURLToPath(new URL('../src/data/generatedContributions.json', import.meta.url));

export function normalizePullRequest(item) {
  if (
    !item
    || typeof item.repository_url !== 'string'
    || typeof item.title !== 'string'
    || typeof item.number !== 'number'
    || typeof item.html_url !== 'string'
    || !item.pull_request
  ) {
    throw new Error('GitHub returned an invalid merged pull request record');
  }

  const repositoryPath = new URL(item.repository_url).pathname.split('/').filter(Boolean);
  if (repositoryPath.length < 3 || repositoryPath[0] !== 'repos') {
    throw new Error(`GitHub returned an invalid repository URL: ${item.repository_url}`);
  }

  const [organization, repository] = repositoryPath.slice(1);
  if (organization.toLowerCase() === username) return null;

  return {
    organization,
    repository,
    title: item.title,
    number: item.number,
    url: item.html_url
  };
}

async function githubRequest(url, fetchImpl, token) {
  const headers = {
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28'
  };
  if (token) headers.Authorization = `Bearer ${token}`;

  const response = await fetchImpl(url, { headers });
  if (!response.ok) {
    throw new Error(`GitHub API request failed (${response.status}): ${url}`);
  }
  return response.json();
}

export async function syncContributions({
  fetchImpl = fetch,
  token = process.env.GITHUB_TOKEN,
  writeFileImpl = writeFile
} = {}) {
  const pullRequests = [];

  for (let page = 1; page <= 10; page += 1) {
    const url = new URL(`${apiBaseUrl}/search/issues`);
    url.searchParams.set('q', `author:${username} is:pr is:merged`);
    url.searchParams.set('sort', 'updated');
    url.searchParams.set('order', 'desc');
    url.searchParams.set('per_page', '100');
    url.searchParams.set('page', String(page));

    const result = await githubRequest(url, fetchImpl, token);
    if (!Array.isArray(result.items)) {
      throw new Error('GitHub returned an invalid merged pull request search response');
    }

    pullRequests.push(...result.items.map(normalizePullRequest).filter(Boolean));
    if (result.items.length < 100 || pullRequests.length >= result.total_count) break;
  }

  const owners = [...new Set(pullRequests.map(({ organization }) => organization))];
  const organizationLogins = new Set(
    (await Promise.all(owners.map(async (owner) => {
      const account = await githubRequest(
        `${apiBaseUrl}/users/${encodeURIComponent(owner)}`,
        fetchImpl,
        token
      );
      if (typeof account.type !== 'string') {
        throw new Error(`GitHub returned an invalid account record for ${owner}`);
      }
      return account.type === 'Organization' ? owner.toLowerCase() : null;
    }))).filter((owner) => owner !== null)
  );
  const organizationPullRequests = pullRequests.filter(({ organization }) =>
    organizationLogins.has(organization.toLowerCase())
  );

  await writeFileImpl(outputPath, `${JSON.stringify({ pullRequests: organizationPullRequests }, null, 2)}\n`);
  return organizationPullRequests;
}

const invokedPath = process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href;
if (invokedPath === import.meta.url) {
  await syncContributions();
}
