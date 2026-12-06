// Schedules on the board, a job's grant to post jobs, and what such a job is
// shown: the rules in memory, the service against a real remote, and the two
// pure halves of dispatch's part.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as B from '../src/board.js';
import { makeBoardService } from '../src/boardService.js';
import { postsFrom, postingInputs } from '../src/dispatch.js';
import { makeMirrors } from '../src/steward.js';
import { parse, stringify } from '../src/yay.js';
import { mkGarden } from './helpers.js';

const code = fn => {
  try {
    fn();
  } catch (e) {
    return e.code;
  }
  return null;
};
const PRESS = { role: 'press', title: 'Press', arc: 'maintainer', lends: ['github'], posts: { prefix: 'ih-', tiers: ['mentor', 'mentat'], max: 3 }, fetch: ['llm'], projects: ['o/p'] };

test('a schedule posts its job when due, and not while an instance is on the board', () => {
  const b = { jobs: {} };
  assert.equal(code(() => B.schedule(b, { id: 'ih-press', every_s: 60, job: PRESS }, '2026-12-06T10:00:00Z')), 'invalid', 'a cadence under five minutes');
  assert.equal(code(() => B.schedule(b, { id: 'ih-press', every_s: 3600, job: { title: 'no role' } }, '2026-12-06T10:00:00Z')), 'invalid', 'the job is checked when scheduled');
  assert.equal(B.schedule(b, { id: 'ih-press', every_s: 3600, job: PRESS, by: 'kris' }, '2026-12-06T10:00:00Z'), true);
  assert.deepEqual(B.due(b, '2026-12-06T10:00:05Z'), ['ih-press-20261206t1000']);
  const { job } = b.jobs['ih-press-20261206t1000'];
  assert.equal(job.schedule, 'ih-press');
  assert.deepEqual([job.role, job.arc, job.lends, job.posts, job.fetch], ['press', 'maintainer', ['github'], { prefix: 'ih-', tiers: ['mentat', 'mentor'], max: 3 }, ['llm']]);
  assert.deepEqual(B.due(b, '2026-12-06T12:00:00Z'), [], 'its instance is still open');
  delete b.jobs['ih-press-20261206t1000'];
  assert.deepEqual(B.due(b, '2026-12-06T10:30:00Z'), [], 'not yet an hour since the last');
  assert.deepEqual(B.sweep(b, { isArchived: () => false }, '2026-12-06T11:00:05Z'), ['ih-press-20261206t1100: posted on schedule']);
  b.jobs['ih-press-20261206t1100'].where = 'failed';
  assert.deepEqual(B.due(b, '2026-12-06T12:00:05Z'), ['ih-press-20261206t1200'], 'a failed instance does not stop the next');
  assert.equal(B.schedule(b, { id: 'ih-press', every_s: 7200, job: PRESS }, '2026-12-06T12:10:00Z'), true, 'scheduling again replaces');
  assert.equal(b.schedules['ih-press'].last.id, 'ih-press-20261206t1200', 'and keeps its history');
  assert.equal(B.unschedule(b, 'ih-press'), true);
  assert.equal(B.unschedule(b, 'ih-press'), false);
});

test('a grant and the branches to fetch are checked at posting', () => {
  const post = extra => code(() => B.post({ jobs: {} }, { id: 'a', role: 'r', title: 't', ...extra }, '2026-12-06T10:00:00Z'));
  assert.equal(post({ posts: { tiers: ['mentor'] } }), 'invalid', 'no prefix');
  assert.equal(post({ posts: { prefix: 'ih-', max: 50 } }), 'invalid');
  assert.equal(post({ fetch: ['../x'] }), 'invalid');
  assert.equal(post({ posts: { prefix: 'ih-' }, fetch: ['llm'] }), null);
});

test('the board service keeps schedules beside the jobs and lists settled jobs by prefix', async t => {
  const g = mkGarden(t);
  const h = g.host('host-a');
  const board = makeBoardService({ shards: h.shards, host: 'host-a', clock: g.clock });
  g.clock.set('2026-12-06T10:00:00Z');
  assert.equal(await board.schedule({ id: 'ih-press', every_s: 3600, job: PRESS }), true);
  assert.equal(parse(g.show('board', 'schedules/ih-press.yay')).every_s, 3600);
  assert.equal((await board.sweep()).length, 1);
  const read = await board.read();
  const [id] = Object.keys(read.jobs);
  assert.match(id, /^ih-press-20261206t1000$/);
  assert.equal(read.schedules['ih-press'].last.id, id);
  assert.deepEqual(await board.sweep(), [], 'nothing more is due');
  await board.claim({ worker: 'w' });
  await board.complete(id, 'done', { report: 'pressed' });
  assert.deepEqual((await board.settled('ih-')).map(r => [r.id, r.outcome]), [[id, 'done']]);
  assert.deepEqual(await board.settled('other-'), []);
  assert.equal(await board.unschedule('ih-press'), true);
  assert.equal(g.ls('board').includes('schedules/ih-press.yay'), false);
});

test('what a run asks to have posted is held to its grant', () => {
  const job = { id: 'ih-press-1', arc: 'maintainer', posts: { prefix: 'ih-', tiers: ['mentor'], max: 2 } };
  const ask = jobs => postsFrom(job, stringify({ jobs }));
  const ok = ask([{ id: 'ih-cov-i1', role: 'builder', title: 'One', tier: 'mentor', fetch: ['llm'], arc: 'other', posts: { prefix: 'x' }, lends: ['github'], hold: 'x' }]);
  assert.deepEqual(ok, { specs: [{ id: 'ih-cov-i1', role: 'builder', title: 'One', tier: 'mentor', fetch: ['llm'], arc: 'maintainer', by: 'ih-press-1' }], refused: [] }, 'its own arc; no grant, credential or other field passes');
  const bad = ask([{ id: 'other-1', role: 'builder', title: 't' }, { id: 'ih-a', role: 'builder', title: 't', tier: 'mentat' }, { id: 'ih-b', role: 'builder', title: 't', window_s: 99999 }, { id: 'ih-press-1', role: 'builder', title: 't' }]);
  assert.equal(bad.specs.length, 0);
  assert.equal(bad.refused.length, 4);
  const many = ask(['ih-1', 'ih-2', 'ih-3'].map(id => ({ id, role: 'builder', title: 't' })));
  assert.deepEqual([many.specs.length, many.refused.length], [2, 1], 'no more than max');
  assert.equal(postsFrom(job, 'not: [yay').specs.length, 0);
  assert.equal(postsFrom(job, stringify({ jobs: 'x' })).refused.length, 1);
});

test('a job that may post is shown its jobs on the board, the settled ones, and their outboxes', async () => {
  const board = {
    read: async () => ({ jobs: { 'ih-cov-i2': { where: 'claimed', job: { role: 'builder', title: 'Two', tier: 'mentor', attempts: 1, posted_at: 'T' } }, 'ih-press-9': { where: 'claimed', job: {} }, unrelated: { where: 'open', job: {} } } }),
    settled: async prefix => (prefix === 'ih-' ? [{ id: 'ih-cov-d1', outcome: 'done', completed_at: 'T', title: 'D' }] : []),
  };
  const texts = { 'ih-cov-d1/harvest.yay': 'job: "ih-cov-d1"\n', 'ih-cov-d1/outbox/report.md': 'floor\n', 'ih-cov-d1/outbox/blob': 'a\0b' };
  const harvest = { list: d => (d === 'ih-cov-d1/outbox' ? ['blob', 'report.md'] : []), isDir: () => false, readIf: f => texts[f] ?? null };
  const laid = await postingInputs({ board, harvest, job: { id: 'ih-press-9', posts: { prefix: 'ih-' } } });
  assert.deepEqual(laid.map(f => f.file), ['inputs/board.yay', 'inputs/harvest/ih-cov-d1/harvest.yay', 'inputs/harvest/ih-cov-d1/outbox/report.md']);
  const seen = parse(laid[0].text);
  assert.deepEqual(seen.jobs.map(j => [j.id, j.where, j.tier]), [['ih-cov-i2', 'claimed', 'mentor']]);
  assert.equal(seen.settled[0].outcome, 'done');
});

test('the mirror fetches one named branch, forced, and refuses a bad name', () => {
  const calls = [];
  const m = makeMirrors({ run: (cmd, args) => (calls.push(args), { status: 0, stdout: '', stderr: '' }), repositories: '/r' });
  assert.equal(m.fetch('o/p', 'llm'), null);
  assert.deepEqual(calls[0], ['-C', '/r/o-p.git', 'fetch', '--quiet', 'git@github.com:o/p.git', '+refs/heads/llm:refs/heads/llm']);
  assert.throws(() => m.fetch('o/p', '../x'), { code: 'invalid' });
});
