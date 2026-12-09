import test from 'node:test';
import assert from 'node:assert/strict';
import { generateStory } from '../story.mjs';

const valid = { name: 'Nara', month: 'mei', trait: 'penasaran' };

test('requires a nickname', () => {
  assert.throws(() => generateStory({ ...valid, name: '   ' }), /nama/i);
});

test('rejects an unknown month or trait', () => {
  assert.throws(() => generateStory({ ...valid, month: 'bulan-13' }), /bulan/i);
  assert.throws(() => generateStory({ ...valid, trait: 'lainnya' }), /sifat/i);
});

test('produces the same complete story for the same answers', () => {
  const first = generateStory(valid);
  const second = generateStory(valid);
  assert.deepEqual(first, second);
  for (const field of ['name', 'era', 'place', 'role', 'opening', 'story', 'message']) {
    assert.ok(first[field], `${field} should be present`);
  }
});

test('does not return the same story for every answer', () => {
  const stories = ['Alya', 'Bima', 'Citra', 'Damar', 'Eka', 'Fajar']
    .map((name) => generateStory({ ...valid, name }).role);
  assert.ok(new Set(stories).size > 1);
});
