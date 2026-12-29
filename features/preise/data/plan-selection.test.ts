import assert from 'node:assert/strict';
import { test } from 'node:test';
import { FALLBACK_PRICE_SHEET as sheet } from './price-sheet';
import {
  DEFAULT_SELECTION,
  freeMonths,
  monthlyShare,
  savingPercent,
  seasonDiscount,
  seasonSaving,
} from './plan-selection';

test('the page opens on the monthly price', () => {
  assert.equal(DEFAULT_SELECTION.cadence, 'month');
});

test('the monthly share rounds up, the saving to the nearest percent', () => {
  assert.equal(monthlyShare(7900), 659);
  assert.equal(monthlyShare(12000), 1000);
  assert.equal(savingPercent(990, 9900), 17);
  assert.equal(savingPercent(1490, 14900), 17);
  assert.equal(savingPercent(990, 11880), null);
  assert.equal(savingPercent(0, 0), null);
});

test('every tier gives two months free, and the switch says so once', () => {
  assert.equal(seasonDiscount(sheet), 17);
  for (const tier of Object.values(sheet.app)) {
    assert.equal(freeMonths(tier.month, tier.standard.season), 2);
  }
  for (const tier of Object.values(sheet.video)) {
    assert.equal(freeMonths(tier.month, tier.season), 2);
  }
  assert.equal(freeMonths(990, 9950), 1);
  assert.equal(freeMonths(990, 11880), null);
});

test('the saving compares the same selection in both cadences', () => {
  assert.equal(seasonSaving(DEFAULT_SELECTION, sheet), 990 * 12 - 9900);
  // With video the season charges the package price for the app tier.
  assert.equal(
    seasonSaving({ app: 'trainer', video: 'basis', cadence: 'month' }, sheet),
    (990 + 1490) * 12 - (3900 + 14900),
  );
  assert.equal(
    seasonSaving({ app: 'basis', video: 'none', cadence: 'month' }, sheet),
    null,
  );
});
