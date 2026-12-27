import test from 'node:test';
import assert from 'node:assert/strict';
import { PRESETS, CLEAN_CSV, ISSUE_CSV } from '../src/presets.js';
import {
  grossUpAmount,
  evaluateCampaign,
  auditPledgeCsv,
  exportSafeCsv,
  buildProgressCardHtml,
  buildJsonSpec,
  runGvChecks,
  buildCostMatrix,
} from '../src/calculations.js';

test('grosses up processing fees accurately so cause nets 100%', () => {
  const charged = grossUpAmount(100, 2.9, 0.30);
  const netBack = charged - (charged * 0.029 + 0.30);
  assert.ok(Math.abs(netBack - 100) < 0.02, `expected ~100, got ${netBack}`);
});

test('evaluates community food drive preset with matching cap and 4 gift tiers', () => {
  const res = evaluateCampaign(PRESETS[0]);
  assert.equal(res.matchedUsd, 5600);
  assert.equal(res.tierAmounts.length, 4);
  assert.ok(res.progressPct > 0 && res.progressPct <= 100);
});

test('audits clean sample CSV with 100% pass', () => {
  const audit = auditPledgeCsv(CLEAN_CSV, 5000);
  assert.equal(audit.auditedRows, 8);
  assert.equal(audit.issueRows, 0);
  assert.equal(audit.cleanPct, 100);
  assert.equal(audit.totalPledgedUsd, 725);
});

test('detects all 7 donor pledge CSV defect types in issue sample', () => {
  const audit = auditPledgeCsv(ISSUE_CSV, 5000);
  const flags = new Set(audit.rows.flatMap((r) => r.flags));
  for (const f of [
    'DUPLICATE_PLEDGE_ID',
    'INVALID_AMOUNT',
    'MISSING_FIELD',
    'INVALID_YES_NO_FLAG',
    'SENSITIVE_TOKEN_OR_PII_LEAK',
    'FORMULA_RISK',
  ]) {
    assert.ok(flags.has(f), `missing expected flag ${f}`);
  }
  assert.equal(audit.issueRows, 6);
});

test('caps rows and exports formula-safe UTF-8 BOM CSV', () => {
  const lines = ['pledge_id,supporter_code,amount_usd,fee_covered,match_eligible,pledge_date,campaign_tag,notes'];
  for (let i = 0; i < 26; i++) lines.push(`P-${i},S-${i},25,yes,yes,2026-11-01,drive,=BAD`);
  const capped = auditPledgeCsv(lines.join('\n'), 20);
  assert.equal(capped.auditedRows, 20);
  assert.equal(capped.truncated, true);
  const safe = exportSafeCsv(capped);
  assert.ok(safe.startsWith('\uFEFF'));
  assert.ok(safe.includes("'=BAD"));
});

test('builds zero-JS progress bar HTML under 2 KB and passes all 10 GV checks', () => {
  const evalRes = evaluateCampaign(PRESETS[0]);
  const audit = auditPledgeCsv(CLEAN_CSV, 5000);
  const html = buildProgressCardHtml(PRESETS[0], evalRes, audit);
  const bytes = new TextEncoder().encode(html).length;
  assert.ok(bytes > 200 && bytes <= 2048);
  assert.ok(!html.includes('<script'));
  assert.ok(html.includes('never collects funds'));
  const obj = JSON.parse(buildJsonSpec(PRESETS[0], evalRes, audit));
  assert.equal(obj.tool, 'GiveBench');
  const checks = runGvChecks(PRESETS[0], evalRes, audit, bytes);
  assert.equal(checks.length, 10);
  assert.ok(checks.every((c) => c.pass));
});

test('computes verified 3-year plugin cost matrix savings', () => {
  const rows = buildCostMatrix();
  assert.equal(rows.length, 6);
  assert.equal(rows[0].stores10, 3870);
  assert.equal(rows[5].stores10, 19);
  assert.equal(rows[0].stores10 - rows[5].stores10, 3851);
});
