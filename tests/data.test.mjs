import test from 'node:test';
import assert from 'node:assert/strict';
import { DESIGNS, loadDesign } from './helpers.mjs';

/* Totals checked against the foundation's public transaction feed on 28 November 2026.
   If the data is updated on purpose, update these figures in the same pull request. */
const FEED = { rows: 302, '2026 in': 1667, '2025 in': 21315.63, '2025 out': 29230.18,
  '2024 in': 57514.13, '2024 out': 58673.3, '2023 in': 35327.89, '2023 out': 24646 };
/* Total expense lines shown from the audited 2025 accounts (rounded to the cedi). */
const AUDITED_2025_EXPENSES = 38268;

for (const design of DESIGNS) {
  test(`${design}: transaction totals have not changed by accident`, () => {
    const { app } = loadDesign(design);
    assert.equal(app.TX.length, FEED.rows);
    const totals = {};
    for (const row of app.TX) {
      const key = `${new Date(row.t).getUTCFullYear()} ${row.in ? 'in' : 'out'}`;
      totals[key] = (totals[key] ?? 0) + Math.round(row.a * 100);
    }
    for (const [key, expected] of Object.entries(FEED)) {
      if (key !== 'rows') assert.equal(totals[key] / 100, expected, key);
    }
  });

  test(`${design}: transaction data holds codes only, never names`, () => {
    const { app } = loadDesign(design);
    assert.match(app.TX_RAW, /^[0-9a-z+\-. ]+$/);
    for (const entry of app.TX_RAW.split(' ')) assert.match(entry, /^[0-9a-z]+[+-][0-9a-z]+\.[0-9a-z]+$/);
    for (const row of app.TX) assert.ok(app.TX_CATS[row.c], `unknown category ${row.c}`);
  });

  test(`${design}: audited expense lines add up`, () => {
    const { app } = loadDesign(design);
    assert.equal(app.SPEND.reduce((sum, line) => sum + line[1], 0), AUDITED_2025_EXPENSES);
  });
}
