import { test } from 'node:test';
import assert from 'node:assert/strict';
import { shouldPing, ACTIVITY_INTERVAL_MS } from '../src/activity.ts';

const now = Date.UTC(2026, 10, 19, 12, 0, 0);
const MIN = 60 * 1000;

test('no stored timestamp → ping', () => {
  assert.equal(shouldPing(undefined, now), true);
});

test('pinged 1 min ago → no ping', () => {
  assert.equal(shouldPing(now - MIN, now), false);
});

test('pinged 10 min ago → ping', () => {
  assert.equal(shouldPing(now - ACTIVITY_INTERVAL_MS, now), true);
});

test('future timestamp (clock went backwards) → ping', () => {
  assert.equal(shouldPing(now + 5 * MIN, now), true);
});

test('NaN timestamp → ping', () => {
  assert.equal(shouldPing(Number.NaN, now), true);
});
