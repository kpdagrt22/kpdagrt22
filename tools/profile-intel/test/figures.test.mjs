import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { applyGuards, measureWeekly, MONOTONIC, parseSources, renderFiguresBlock, serializeFigures, updateFiguresBlock } from '../figures.mjs';

const email = (user) => [user, 'example.com'].join('@');

const previous = {
  schemaVersion: 1,
  source: 'CL15',
  measuredAt: '2026-11-01',
  figures: [
    { id: 'merged-prs', value: 100, display: '100', label: 'merged PRs', cadence: 'weekly', measuredAt: '2026-11-01' },
    { id: 'strikehike-commits', value: 50, display: '50', label: 'StrikeHike commits', cadence: 'weekly', measuredAt: '2026-11-01' },
    { id: 'badabhai-api-tests', value: 10, display: '10', label: 'tests', cadence: 'manual', measuredAt: '2026-11-01' },
    { id: 'some-weekly', value: 100, display: '100', label: 'other', cadence: 'weekly', measuredAt: '2026-11-01' },
  ],
};

test('zero, empty and error values hold the last value', () => {
  const r = applyGuards(previous, { 'merged-prs': 0, 'strikehike-commits': '' }, { today: '2026-11-15' });
  assert.equal(r.figures[0].value, 100);
  assert.equal(r.figures[0].status, 'held');
  assert.equal(r.figures[1].value, 50);
});

test('a drop of more than 25% holds; a smaller rise publishes', () => {
  const drop = applyGuards(previous, { 'some-weekly': 70 }, { today: '2026-11-15' });
  assert.equal(drop.figures[3].value, 100);
  assert.equal(drop.statuses.find((s) => s.id === 'some-weekly').status, 'HELD-DROP');
  const rise = applyGuards(previous, { 'merged-prs': 120 }, { today: '2026-11-15' });
  assert.equal(rise.figures[0].value, 120);
  assert.equal(rise.figures[0].display, '120');
});

test('monotonic counts never go down', () => {
  const r = applyGuards(previous, { 'strikehike-commits': 49 }, { today: '2026-11-15' });
  assert.equal(r.figures[1].value, 50);
  assert.equal(r.statuses.find((s) => s.id === 'strikehike-commits').status, 'HELD-MONOTONIC');
});

test('more than one third held means publish nothing', () => {
  const r = applyGuards(
    { figures: [
      { id: 'merged-prs', value: 100, display: '100', label: 'a', cadence: 'weekly' },
      { id: 'strikehike-commits', value: 50, display: '50', label: 'b', cadence: 'weekly' },
      { id: 'sfc-commits-kp', value: 10, display: '10', label: 'c', cadence: 'weekly' },
    ] },
    { 'merged-prs': 0 },
    { today: '2026-11-15', maxHeldRatio: 1 / 3 },
  );
  assert.equal(r.publish, false);
  assert.equal(r.held, 3);
});

test('UNCONFIGURED figures keep their last value and are ignored by the one-third rule', () => {
  const r = applyGuards(
    { figures: [
      { id: 'merged-prs', value: 100, display: '100', label: 'a', cadence: 'weekly', measuredAt: '2026-11-01' },
      { id: 'badabhai-prs-kp', value: 869, display: '869', label: 'b', cadence: 'weekly', measuredAt: '2026-11-01' },
      { id: 'scheduler-routes-after', value: 692, display: '692', label: 'c', cadence: 'weekly', measuredAt: '2026-11-01' },
    ] },
    { 'merged-prs': 110 },
    { today: '2026-11-15', unconfigured: new Set(['badabhai-prs-kp', 'scheduler-routes-after']) },
  );
  assert.equal(r.publish, true);
  assert.equal(r.configured, 1);
  assert.equal(r.held, 0);
  assert.equal(r.unconfigured, 2);
  assert.equal(r.figures[1].value, 869);
  assert.equal(r.figures[1].status, 'unconfigured');
  const json = JSON.parse(serializeFigures(previous, r, '2026-11-15'));
  assert.equal(json.figures[0].status, undefined);
});

const headline = (dates = {}) => [
  { id: 'commits-12m', value: 5644, display: '5,644', label: 'commits in 12 months', cadence: 'weekly', measuredAt: dates['commits-12m'] ?? '2026-12-15' },
  { id: 'merged-prs', value: 2405, display: '2,405', label: 'merged pull requests', cadence: 'weekly', measuredAt: dates['merged-prs'] ?? '2026-12-15' },
  { id: 'upstream-merged-prs', value: 4, display: '4', label: 'merged upstream pull requests', cadence: 'manual', measuredAt: '2026-12-15' },
  { id: 'deployed-systems', value: 5, display: '5', label: 'deployed systems whose first commit is mine', cadence: 'manual', measuredAt: '2026-11-15' },
  { id: 'github-contributions-12m', value: 10234, display: '10,234', label: 'GitHub contributions in the last year', cadence: 'weekly', measuredAt: dates['github-contributions-12m'] ?? '2026-12-15' },
];

test('README block shows the four headline figures in order, dated once when the weekly ones share a date', () => {
  const text = renderFiguresBlock(headline());
  assert.equal(
    text,
    [
      '<!-- profile-intel:figures:start -->',
      '**Live figures** <sub>(measured 15 Dec 2026)</sub><br>',
      '**5,644** commits in 12 months · **2,405** merged pull requests · **10,234** GitHub contributions in the last year · **5** deployed systems whose first commit is mine',
      '<!-- profile-intel:figures:end -->',
    ].join('\n'),
  );
});

test('README block dates each weekly figure when their dates differ, and never the manual one', () => {
  const text = renderFiguresBlock(headline({ 'merged-prs': '2026-11-15', 'github-contributions-12m': '2026-12-08' }));
  const [, header, line] = text.split('\n');
  assert.equal(header, '**Live figures**<br>');
  assert.equal(
    line,
    '**5,644** commits in 12 months <sub>(15 Dec 2026)</sub> · **2,405** merged pull requests <sub>(15 Nov 2026)</sub> · **10,234** GitHub contributions in the last year <sub>(8 Dec 2026)</sub> · **5** deployed systems whose first commit is mine',
  );
});

test('a HELD weekly figure keeps its old date, so the header stops claiming the run date', () => {
  const prev = { figures: headline({ 'commits-12m': '2026-12-08', 'merged-prs': '2026-12-08', 'github-contributions-12m': '2026-12-08' }) };
  const r = applyGuards(prev, { 'commits-12m': 5700, 'merged-prs': 2410 }, { today: '2026-12-15' });
  assert.equal(r.publish, true);
  assert.equal(r.statuses.find((s) => s.id === 'github-contributions-12m').status, 'HELD');
  const text = renderFiguresBlock(r.figures);
  assert.doesNotMatch(text, /measured 15 Dec 2026/);
  assert.match(text, /\*\*10,234\*\* GitHub contributions in the last year <sub>\(8 Dec 2026\)<\/sub>/);
  assert.match(text, /\*\*5,700\*\* commits in 12 months <sub>\(15 Dec 2026\)<\/sub>/);
});

test('README block updates in place and keeps CRLF line endings', () => {
  const old = renderFiguresBlock(headline({ 'commits-12m': '2026-11-15', 'merged-prs': '2026-11-15', 'github-contributions-12m': '2026-11-15' }));
  const readme = `before\r\n${old.replace(/\n/g, '\r\n')}\r\nafter\r\n`;
  const updated = updateFiguresBlock(readme, headline());
  assert.equal(updated.changed, true);
  assert.match(updated.text, /\(measured 15 Dec 2026\)/);
  assert.ok(!/[^\r]\n/.test(updated.text), 'a bare LF crept in');
  assert.ok(updated.text.startsWith('before\r\n') && updated.text.endsWith('\r\nafter\r\n'));
  assert.equal(updateFiguresBlock(updated.text, headline()).changed, false);
  assert.equal(updateFiguresBlock('no markers here', headline()).changed, false);
});

function fakeClient(failOn) {
  const logs = [];
  return {
    logs,
    async get(p) {
      if (failOn && p.includes(failOn)) throw Object.assign(new Error(`GET ${p}: 403`), { status: 403 });
      if (p.startsWith('/search/issues')) return { total_count: 1 };
      return {};
    },
    async request(method, p) {
      if (failOn && p.includes(failOn)) throw Object.assign(new Error(`GET ${p}: 403`), { status: 403 });
      return { status: 200, data: [], headers: { get: () => '' } };
    },
    async paginate() {
      return { items: [] };
    },
    async post() {
      throw Object.assign(new Error('POST /graphql failed'), { status: 500 });
    },
  };
}

test('figures.mjs names no private repositories', () => {
  const src = readFileSync(new URL('../figures.mjs', import.meta.url), 'utf8');
  const banned = ['PRIVATE' + '-LIMITED', 'RVM' + 'Beyond', 'Scheduler' + '_Backend', 'Scheduler' + '_frontend', 'Singh' + 'furncraft', 'singh' + 'funcraft', 'team' + '_app'];
  for (const bad of banned) {
    assert.ok(!src.includes(bad), `figures.mjs contains ${bad}`);
  }
  const repos = new Set([...src.matchAll(/kpdagrt22\/[A-Za-z0-9_.-]+/g)].map((m) => m[0]));
  for (const r of repos) assert.ok(['kpdagrt22/thisiskp', 'kpdagrt22/strikehike-monorepo'].includes(r), `unexpected repository path ${r}`);
});

test('tools/ and data/ contain no email literals', () => {
  const root = fileURLToPath(new URL('../../../', import.meta.url));
  const files = [];
  const walk = (dir) => {
    for (const name of readdirSync(dir)) {
      const p = join(dir, name);
      if (statSync(p).isDirectory()) {
        if (name !== 'test') walk(p);
      } else files.push(p);
    }
  };
  walk(join(root, 'tools'));
  walk(join(root, 'data'));
  const email = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/;
  for (const f of files) assert.ok(!email.test(readFileSync(f, 'utf8')), `${f} contains an email literal`);
});

test('unlinked authors are validated in FIGURES_SOURCES only', () => {
  const good = parseSources(JSON.stringify({ badabhai: 'owner/repo', 'snapshot-copies': [], 'unlinked-authors': [email('author')] }));
  assert.ok(good);
  assert.deepEqual(good['unlinked-authors'], [email('author')]);
  assert.equal(parseSources(JSON.stringify({ badabhai: 'owner/repo', 'snapshot-copies': [], 'unlinked-authors': email('author') })), null);
  assert.equal(parseSources(JSON.stringify({ badabhai: 'owner/repo', 'snapshot-copies': [], 'unlinked-authors': ['not-an-email'] })), null);
});

test('the commits method says when unlinked authors are absent', async () => {
  const old = process.env.FIGURES_SOURCES;
  process.env.FIGURES_SOURCES = JSON.stringify({ badabhai: 'owner/repo', 'snapshot-copies': [] });
  try {
    const r = await measureWeekly(fakeClient(), { today: '2026-11-15', log: () => {} });
    assert.ok(r.notices.some((n) => /Unlinked-author aliases are not configured/.test(n)));
    assert.match(r.methods['commits-12m'], /not configured/);
  } finally {
    if (old === undefined) delete process.env.FIGURES_SOURCES;
    else process.env.FIGURES_SOURCES = old;
  }
});

async function withSources(value, fn) {
  const old = process.env.FIGURES_SOURCES;
  if (value === undefined) delete process.env.FIGURES_SOURCES;
  else process.env.FIGURES_SOURCES = value;
  try {
    return await fn();
  } finally {
    if (old === undefined) delete process.env.FIGURES_SOURCES;
    else process.env.FIGURES_SOURCES = old;
  }
}
const withoutSources = (fn) => withSources(undefined, fn);

test('github-contributions-12m is measured weekly through GraphQL with the owner client', async () => {
  const posts = [];
  const gh = {
    ...fakeClient(),
    async post(p, body) {
      posts.push({ p, body });
      return { data: { user: { contributionsCollection: { contributionCalendar: { totalContributions: 10234 } } } } };
    },
  };
  const orgPosts = [];
  const figuresGh = { ...fakeClient(), async post(p, body) { orgPosts.push(JSON.stringify(body)); return {}; } };
  const sources = JSON.stringify({ badabhai: 'owner/repo', 'snapshot-copies': [] });
  const r = await withSources(sources, () => measureWeekly(gh, { figuresGh, today: '2026-12-15', log: () => {} }));
  assert.equal(r.measured['github-contributions-12m'], 10234);
  assert.equal(r.unconfigured.has('github-contributions-12m'), false);
  assert.equal(posts.length, 1);
  assert.equal(posts[0].p, '/graphql');
  assert.match(posts[0].body.query, /user\(login: "kpdagrt22"\)/);
  assert.match(posts[0].body.query, /contributionsCollection \{ contributionCalendar \{ totalContributions \} \}/);
  assert.ok(orgPosts.length > 0, 'the organisation client was not exercised');
  assert.ok(!orgPosts.some((b) => b.includes('contributionsCollection')), 'the organisation client must not be used for contributions');
});

test('github-contributions-12m is left unmeasured (then HELD) on any error or a client without post', async () => {
  const ok = { data: { user: { contributionsCollection: { contributionCalendar: { totalContributions: 1 } } } } };
  const cases = {
    'POST fails': fakeClient(),
    'no post': (() => { const c = fakeClient(); delete c.post; return c; })(),
    'GraphQL errors': { ...fakeClient(), async post() { return { ...ok, errors: [{ message: 'x' }] }; } },
    'no total': { ...fakeClient(), async post() { return { data: { user: null } }; } },
    'non-number total': { ...fakeClient(), async post() { return { data: { user: { contributionsCollection: { contributionCalendar: { totalContributions: '10' } } } } }; } },
  };
  for (const [name, gh] of Object.entries(cases)) {
    const logs = [];
    const r = await withoutSources(() => measureWeekly(gh, { today: '2026-12-15', log: (m) => logs.push(m) }));
    assert.equal(r.measured['github-contributions-12m'], undefined, name);
    assert.ok(logs.some((l) => l.startsWith('github-contributions-12m')), `${name}: nothing logged`);
    const g = applyGuards(
      { figures: [{ id: 'github-contributions-12m', value: 10234, display: '10,234', cadence: 'weekly', measuredAt: '2026-12-08' }] },
      r.measured,
      { today: '2026-12-15', maxHeldRatio: 1 },
    );
    assert.equal(g.statuses[0].status, 'HELD', name);
    assert.equal(g.figures[0].value, 10234, name);
    assert.equal(g.figures[0].measuredAt, '2026-12-08', name);
  }
});

test('github-contributions-12m may shrink (a rolling year), within the drop guard', () => {
  assert.equal(MONOTONIC.has('github-contributions-12m'), false);
  const prev = { figures: [{ id: 'github-contributions-12m', value: 10234, display: '10,234', cadence: 'weekly', measuredAt: '2026-12-08' }] };
  const r = applyGuards(prev, { 'github-contributions-12m': 9800 }, { today: '2026-12-15' });
  assert.equal(r.statuses[0].status, 'measured');
  assert.equal(r.figures[0].display, '9,800');
  assert.equal(r.figures[0].measuredAt, '2026-12-15');
});

test('display uses the site grouping', () => {
  const prev = { figures: [{ id: 'some-weekly', value: 1, display: '1', cadence: 'weekly', measuredAt: '2026-11-01' }] };
  const r = applyGuards(prev, { 'some-weekly': 123456 }, { today: '2026-11-15' });
  assert.equal(r.figures[0].display, '123,456');
});

test('a failing request reports the alias, never the path', async () => {
  const old = process.env.FIGURES_SOURCES;
  process.env.FIGURES_SOURCES = JSON.stringify({ badabhai: 'private-org/secret-repo' });
  const logs = [];
  try {
    const r = await measureWeekly(fakeClient('private-org/secret-repo'), { today: '2026-11-15', log: (m) => logs.push(m) });
    const text = [...r.notices, ...logs].join(' ');
    assert.ok(r.unconfigured.has('badabhai-prs-kp'));
    assert.ok(/badabhai/.test(text));
    assert.ok(!text.includes('secret-repo'), 'the path leaked into a notice or log');
  } finally {
    if (old === undefined) delete process.env.FIGURES_SOURCES;
    else process.env.FIGURES_SOURCES = old;
  }
});

test('a missing or unparsable FIGURES_SOURCES leaves organisation figures UNCONFIGURED', async () => {
  const old = process.env.FIGURES_SOURCES;
  try {
    for (const value of [undefined, '{not json']) {
      if (value === undefined) delete process.env.FIGURES_SOURCES;
      else process.env.FIGURES_SOURCES = value;
      assert.equal(parseSources(value), null);
      const r = await measureWeekly(fakeClient(), { today: '2026-11-15', log: () => {} });
      for (const id of ['badabhai-prs-kp', 'job-portal-commits-kp', 'scheduler-routes-after', 'team-rvm-commits-kp', 'sfc-commits-kp', 'commits-12m']) {
        assert.ok(r.unconfigured.has(id), `${id} should be UNCONFIGURED`);
      }
    }
  } finally {
    if (old === undefined) delete process.env.FIGURES_SOURCES;
    else process.env.FIGURES_SOURCES = old;
  }
});
