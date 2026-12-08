import assert from 'node:assert/strict';
import test from 'node:test';
import { normalizePullRequest, syncContributions } from './sync-contributions.mjs';

const pullRequest = {
  repository_url: 'https://api.github.com/repos/open-telemetry/opentelemetry-js',
  title: 'Improve SDK documentation',
  number: 42,
  html_url: 'https://github.com/open-telemetry/opentelemetry-js/pull/42',
  pull_request: {}
};

const userPullRequest = {
  ...pullRequest,
  repository_url: 'https://api.github.com/repos/sonukapoor/warpdom'
};

test('normalizes merged pull requests and excludes the account own repositories', () => {
  assert.deepEqual(normalizePullRequest(pullRequest), {
    organization: 'open-telemetry',
    repository: 'opentelemetry-js',
    title: 'Improve SDK documentation',
    number: 42,
    url: 'https://github.com/open-telemetry/opentelemetry-js/pull/42'
  });
  assert.equal(normalizePullRequest({
    ...pullRequest,
    repository_url: 'https://api.github.com/repos/om29dev/portfolio'
  }), null);
});

test('searches merged pull requests and writes normalized generated data', async () => {
  const requests = [];
  let writtenPath;
  let writtenContent;
  const results = await syncContributions({
    token: 'test-token',
    fetchImpl: async (url, options) => {
      const parsedUrl = new URL(url);
      requests.push({ url: parsedUrl, options });
      if (parsedUrl.pathname === '/users/open-telemetry') {
        return { ok: true, json: async () => ({ type: 'Organization' }) };
      }
      if (parsedUrl.pathname === '/users/sonukapoor') {
        return { ok: true, json: async () => ({ type: 'User' }) };
      }
      return {
        ok: true,
        json: async () => ({ total_count: 2, items: [pullRequest, userPullRequest] })
      };
    },
    writeFileImpl: async (filePath, content) => {
      writtenPath = filePath;
      writtenContent = content;
    }
  });

  assert.equal(requests.length, 3);
  const searchRequest = requests.find(({ url }) => url.pathname === '/search/issues');
  assert.ok(searchRequest);
  assert.equal(searchRequest.url.searchParams.get('q'), 'author:om29dev is:pr is:merged');
  assert.ok(requests.every(({ options }) => options.headers.Authorization === 'Bearer test-token'));
  assert.deepEqual(results, [normalizePullRequest(pullRequest)]);
  assert.match(writtenPath, /generatedContributions\.json$/);
  assert.deepEqual(JSON.parse(writtenContent), { pullRequests: results });
});
