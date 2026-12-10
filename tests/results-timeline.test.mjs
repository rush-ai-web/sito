import test from 'node:test';
import assert from 'node:assert/strict';
import { getResultsFrame } from '../src/lib/resultsTimeline.js';

test('results advance together through loading, completion and the next loop', () => {
  assert.deepEqual(getResultsFrame(0, 5), { active: 0, progress: 20, states: ['loading', 'pending', 'pending', 'pending', 'pending'] });
  assert.deepEqual(getResultsFrame(1, 5).states, ['done', 'pending', 'pending', 'pending', 'pending']);
  assert.deepEqual(getResultsFrame(2, 5), { active: 1, progress: 40, states: ['done', 'loading', 'pending', 'pending', 'pending'] });
  assert.deepEqual(getResultsFrame(9, 5).states, ['done', 'done', 'done', 'done', 'done']);
  assert.deepEqual(getResultsFrame(10, 5), { active: 0, progress: 20, states: ['loading', 'pending', 'pending', 'pending', 'pending'] });
});

test('reduced motion presents the complete example at rest', () => {
  assert.deepEqual(getResultsFrame(0, 5, true).states, ['done', 'done', 'done', 'done', 'done']);
  assert.equal(getResultsFrame(0, 5, true).progress, 100);
});
