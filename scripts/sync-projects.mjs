import { writeFile } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const username = 'om29dev';
const apiBaseUrl = 'https://api.github.com';
const outputPath = fileURLToPath(new URL('../src/data/generatedProjects.json', import.meta.url));

export function shouldSyncRepository(repository, allowedNames) {
  const fullName = repository.full_name?.toLowerCase();
  const topics = Array.isArray(repository.topics) ? repository.topics : [];

  return repository.private !== true
    && repository.fork !== true
    && repository.archived !== true
    && repository.disabled !== true
    && (allowedNames.has(fullName) || topics.includes('portfolio'));
}

export function normalizeRepository(repository, release) {
  return {
    id: repository.id,
    name: repository.name,
    fullName: repository.full_name,
    description: repository.description,
    url: repository.html_url,
    topics: Array.isArray(repository.topics) ? [...repository.topics].sort() : [],
    language: repository.language,
    stars: repository.stargazers_count,
    updatedAt: repository.updated_at,
    latestRelease: release
      ? {
          name: release.name,
          tagName: release.tag_name,
          url: release.html_url,
          publishedAt: release.published_at
        }
      : null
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

async function getLatestRelease(fullName, fetchImpl, token) {
  const url = `${apiBaseUrl}/repos/${fullName}/releases/latest`;
  const headers = {
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28'
  };
  if (token) headers.Authorization = `Bearer ${token}`;

  const response = await fetchImpl(url, { headers });
  if (response.status === 404) return null;
  if (!response.ok) {
    throw new Error(`GitHub API request failed (${response.status}): ${url}`);
  }
  return response.json();
}

export async function syncProjects({ fetchImpl = fetch, token = process.env.GITHUB_TOKEN } = {}) {
  const configPath = new URL('../src/data/repositorySync.json', import.meta.url);
  const config = await import(configPath, { with: { type: 'json' } });
  const allowedNames = new Set(config.default.repositories.map((name) => name.toLowerCase()));
  const repositories = [];

  for (let page = 1; ; page += 1) {
    const url = `${apiBaseUrl}/users/${username}/repos?type=owner&sort=updated&per_page=100&page=${page}`;
    const pageRepositories = await githubRequest(url, fetchImpl, token);
    repositories.push(...pageRepositories);
    if (pageRepositories.length < 100) break;
  }

  const selectedRepositories = repositories
    .filter((repository) => shouldSyncRepository(repository, allowedNames))
    .sort((left, right) => left.full_name.localeCompare(right.full_name));

  const records = await Promise.all(selectedRepositories.map(async (repository) => {
    const release = await getLatestRelease(repository.full_name, fetchImpl, token);
    return normalizeRepository(repository, release);
  }));

  await writeFile(outputPath, `${JSON.stringify(records, null, 2)}\n`);
  return records;
}

const invokedPath = process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href;
if (invokedPath === import.meta.url) {
  await syncProjects();
}
