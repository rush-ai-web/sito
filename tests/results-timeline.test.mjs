import test from 'node:test';
import assert from 'node:assert/strict';
import { getResultsFrame } from '../src/lib/resultsTimeline.js';

test('results advance together through loading, completion and the next loop', () => {
  assert.deepEqual(getResultsFrame(0, 5), { active: 0, progress: 0, states: ['loading', 'pending', 'pending', 'pending', 'pending'] });
  assert.deepEqual(getResultsFrame(1, 5), { active: 1, progress: 20, states: ['done', 'loading', 'pending', 'pending', 'pending'] });
  assert.deepEqual(getResultsFrame(2, 5), { active: 1, progress: 20, states: ['done', 'loading', 'pending', 'pending', 'pending'] });
  assert.equal(getResultsFrame(3, 5).progress, 35);
  assert.equal(getResultsFrame(5, 5).progress, 65);
  assert.deepEqual(getResultsFrame(9, 5), { active: 0, progress: 100, states: ['done', 'done', 'done', 'done', 'done'] });
  assert.deepEqual(getResultsFrame(10, 5), getResultsFrame(9, 5));
  assert.deepEqual(getResultsFrame(11, 5), getResultsFrame(9, 5));
  assert.deepEqual(getResultsFrame(12, 5), { active: 0, progress: 0, states: ['loading', 'pending', 'pending', 'pending', 'pending'] });
});

test('reduced motion presents the complete example at rest', () => {
  assert.deepEqual(getResultsFrame(0, 5, true).states, ['done', 'done', 'done', 'done', 'done']);
  assert.equal(getResultsFrame(0, 5, true).progress, 100);
});
