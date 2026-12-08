import assert from 'node:assert/strict';
import test from 'node:test';
import { normalizeRepository, shouldSyncRepository } from './sync-projects.mjs';

const allowedNames = new Set(['om29dev/curated-project']);
const repository = {
  id: 1,
  name: 'curated-project',
  full_name: 'om29dev/curated-project',
  description: 'A project',
  html_url: 'https://github.com/om29dev/curated-project',
  topics: [],
  language: 'TypeScript',
  stargazers_count: 5,
  updated_at: '2026-01-01T00:00:00Z',
  private: false,
  fork: false,
  archived: false,
  disabled: false
};

test('syncs explicit repositories and repositories opted in with the portfolio topic', () => {
  assert.equal(shouldSyncRepository(repository, allowedNames), true);
  assert.equal(
    shouldSyncRepository({ ...repository, full_name: 'om29dev/new-project', topics: ['portfolio'] }, allowedNames),
    true
  );
  assert.equal(
    shouldSyncRepository({ ...repository, full_name: 'om29dev/unrelated', topics: [] }, allowedNames),
    false
  );
});

test('excludes forks, archived repositories, disabled repositories, and private repositories', () => {
  assert.equal(shouldSyncRepository({ ...repository, fork: true }, allowedNames), false);
  assert.equal(shouldSyncRepository({ ...repository, archived: true }, allowedNames), false);
  assert.equal(shouldSyncRepository({ ...repository, disabled: true }, allowedNames), false);
  assert.equal(shouldSyncRepository({ ...repository, private: true, topics: ['portfolio'] }, allowedNames), false);
});

test('normalizes GitHub repository and release metadata for the portfolio', () => {
  assert.deepEqual(normalizeRepository(repository, {
    name: 'First Release',
    tag_name: 'v1.0.0',
    html_url: 'https://github.com/om29dev/curated-project/releases/tag/v1.0.0',
    published_at: '2026-01-01T00:00:00Z'
  }), {
    id: 1,
    name: 'curated-project',
    fullName: 'om29dev/curated-project',
    description: 'A project',
    url: 'https://github.com/om29dev/curated-project',
    topics: [],
    language: 'TypeScript',
    stars: 5,
    updatedAt: '2026-01-01T00:00:00Z',
    latestRelease: {
      name: 'First Release',
      tagName: 'v1.0.0',
      url: 'https://github.com/om29dev/curated-project/releases/tag/v1.0.0',
      publishedAt: '2026-01-01T00:00:00Z'
    }
  });
  assert.equal(normalizeRepository(repository, null).latestRelease, null);
});
