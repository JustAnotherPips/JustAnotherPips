import test from 'node:test';
import assert from 'node:assert/strict';
import { listingDrafts } from './drafts.mjs';

const item = Object.freeze({ title: 'Studio headphones', price: 2450, state: 'available' });

test('both drafts reflect the current price without changing the source', () => {
  const before = listingDrafts(item);
  const after = listingDrafts({ ...item, price: 1950 });
  for (const channel of ['facebook', 'discord']) {
    assert.match(before[channel], /₱2,450/);
    assert.match(after[channel], /₱1,950/);
    assert.doesNotMatch(after[channel], /2,450/);
  }
  assert.notEqual(after.facebook, after.discord);
});

test('sold listings remove prices and invitations even when the price is missing', () => {
  for (const price of [2450, undefined]) {
    const closed = listingDrafts({ ...item, state: 'sold', price });
    for (const text of Object.values(closed)) {
      assert.match(text, /sold/i);
      assert.doesNotMatch(text, /₱|2,450|for sale|available|message me|DM for/i);
    }
  }
});

test('unknown states never default to available', () => {
  for (const state of ['', 'archived', null, undefined]) {
    assert.throws(() => listingDrafts({ ...item, state }), RangeError);
  }
});

test('invalid prices cannot create an offer', () => {
  for (const price of [NaN, Infinity, -10, 0, 2.5, 10000000, '200']) {
    assert.throws(() => listingDrafts({ ...item, price }), RangeError);
  }
});

test('empty and overlong names are rejected and extra whitespace collapses', () => {
  for (const title of [' ', '\n', 'x'.repeat(71), null]) {
    assert.throws(() => listingDrafts({ ...item, title }));
  }
  assert.equal(listingDrafts({ ...item, title: ' Studio\n  headphones ' }).discord,
    'FOR SALE · Studio headphones\n₱2,450 · DM for details.');
});
