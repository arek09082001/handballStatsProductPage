import assert from 'node:assert/strict';
import { test } from 'node:test';
import { FALLBACK_PRICE_SHEET as sheet } from './price-sheet';
import {
  DEFAULT_SELECTION,
  monthlyShare,
  savingPercent,
  seasonSaving,
} from './plan-selection';

test('the page opens on the monthly price', () => {
  assert.equal(DEFAULT_SELECTION.cadence, 'month');
});

test('the monthly share rounds up, the saving rounds down', () => {
  assert.equal(monthlyShare(7900), 659);
  assert.equal(monthlyShare(12000), 1000);
  assert.equal(savingPercent(990, 7900), 33);
  assert.equal(savingPercent(1490, 14900), 16);
  assert.equal(savingPercent(990, 11880), null);
  assert.equal(savingPercent(0, 0), null);
});

test('the saving compares the same selection in both cadences', () => {
  assert.deepEqual(seasonSaving(DEFAULT_SELECTION, sheet), {
    amount: 990 * 12 - 7900,
    percent: 33,
  });
  // With video the season charges the package price for the app tier.
  assert.equal(
    seasonSaving({ app: 'trainer', video: 'basis', cadence: 'month' }, sheet)
      ?.amount,
    (990 + 1490) * 12 - (3900 + 14900),
  );
  assert.equal(
    seasonSaving({ app: 'basis', video: 'none', cadence: 'month' }, sheet),
    null,
  );
});
