/**
 * GiveBench 纯浏览器核心计算：筹款目标进度条、配捐放大、刷卡手续费全额补齐、
 * 5,000 行认捐 CSV 审查、安全导出、低于 2 KB 零脚本进度卡、JSON 导出、GV01–GV10 与三年费用矩阵。
 */
import { PRESETS } from './presets.js';

const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const SECRET_OR_PII_RE = /(?:sk_live_[A-Za-z0-9]{10,}|pk_live_[A-Za-z0-9]{10,}|AIza[0-9A-Za-z_-]{16,}|Bearer\s+[A-Za-z0-9._-]{16,}|[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,})/;

function num(v, fallback = 0) {
  const n = Number(v);
  return Number.isFinite(n) ? n : fallback;
}
function escapeHtml(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
function csvCell(v) {
  const s = String(v ?? '');
  return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}
function safeCsvValue(v) {
  const s = String(v ?? '');
  return /^[=+\-@\t\r]/.test(s) ? `'${s}` : s;
}

export function grossUpAmount(netGiftUsd, feePct, feeFixedUsd) {
  const rate = Math.max(0, Math.min(15, num(feePct, 2.9))) / 100;
  const fixed = Math.max(0, Math.min(5, num(feeFixedUsd, 0.30)));
  return +((netGiftUsd + fixed) / (1 - rate)).toFixed(2);
}

export function evaluateCampaign(rawSpec) {
  const spec = rawSpec || PRESETS[0];
  const goalUsd = Math.max(100, Math.min(5000000, num(spec.goalUsd, 25000)));
  const baseGiftsUsd = Math.max(0, Math.min(5000000, num(spec.baseGiftsUsd, 11200)));
  const matchCapUsd = Math.max(0, Math.min(5000000, num(spec.matchCapUsd, 10000)));
  const matchRatioPct = Math.max(0, Math.min(300, num(spec.matchRatioPct, 50)));
  const feePct = Math.max(0, Math.min(15, num(spec.feePct, 2.9)));
  const feeFixedUsd = Math.max(0, Math.min(5, num(spec.feeFixedUsd, 0.30)));
  const coverFeeSharePct = Math.max(0, Math.min(100, num(spec.coverFeeSharePct, 65)));
  const avgGiftUsd = Math.max(5, Math.min(10000, num(spec.avgGiftUsd, 55)));

  const matchedUsd = Math.min(matchCapUsd, Math.round(baseGiftsUsd * (matchRatioPct / 100)));
  const giftCountEst = Math.max(1, Math.round(baseGiftsUsd / avgGiftUsd));
  const rawFeeLoss = baseGiftsUsd * (feePct / 100) + giftCountEst * feeFixedUsd;
  const feeRecoveredUsd = Math.round(rawFeeLoss * (coverFeeSharePct / 100));
  const feeNetDragUsd = Math.max(0, Math.round(rawFeeLoss - feeRecoveredUsd));
  const netToCauseUsd = Math.max(0, Math.round(baseGiftsUsd - feeNetDragUsd + matchedUsd));
  const totalGrossedPoolUsd = baseGiftsUsd + matchedUsd + feeRecoveredUsd;
  const progressPct = Math.min(100, Math.round((netToCauseUsd / goalUsd) * 100));
  const remainingUsd = Math.max(0, Math.round(goalUsd - netToCauseUsd));
  const giftsRemainingEst = Math.ceil(remainingUsd / Math.max(1, avgGiftUsd * (1 + matchRatioPct / 100)));

  const baseSegPct = Math.min(100, Math.round(((baseGiftsUsd - feeNetDragUsd) / goalUsd) * 100));
  const feeSegPct = Math.min(100 - baseSegPct, Math.round((feeRecoveredUsd / goalUsd) * 100));
  const matchSegPct = Math.min(100 - baseSegPct - feeSegPct, Math.round((matchedUsd / goalUsd) * 100));

  const tierAmounts = [25, 50, 100, 250].map((net) => {
    const covered = grossUpAmount(net, feePct, feeFixedUsd);
    return { net, covered, feeAdded: +(covered - net).toFixed(2) };
  });

  return {
    campaignName: String(spec.campaignName || 'Community Cause Drive').slice(0, 80),
    goalUsd,
    baseGiftsUsd,
    matchCapUsd,
    matchRatioPct,
    feePct,
    feeFixedUsd,
    coverFeeSharePct,
    avgGiftUsd,
    giftCountEst,
    matchedUsd,
    feeRecoveredUsd,
    feeNetDragUsd,
    netToCauseUsd,
    totalGrossedPoolUsd,
    progressPct,
    remainingUsd,
    giftsRemainingEst,
    baseSegPct: Math.max(0, baseSegPct),
    feeSegPct: Math.max(0, feeSegPct),
    matchSegPct: Math.max(0, matchSegPct),
    tierAmounts,
    showGoalBar: Boolean(spec.showGoalBar),
    attachNotice: Boolean(spec.attachNotice),
  };
}

export function parseCsv(text) {
  const s = String(text ?? '').replace(/^\uFEFF/, '');
  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (inQuotes) {
      if (c === '"') {
        if (s[i + 1] === '"') { field += '"'; i++; }
        else inQuotes = false;
      } else field += c;
    } else if (c === '"') {
      inQuotes = true;
    } else if (c === ',') {
      row.push(field); field = '';
    } else if (c === '\r' || c === '\n') {
      if (c === '\r' && s[i + 1] === '\n') i++;
      row.push(field); field = '';
      if (row.some((x) => x.trim() !== '')) rows.push(row);
      row = [];
    } else {
      field += c;
    }
  }
  row.push(field);
  if (row.some((x) => x.trim() !== '')) rows.push(row);
  return rows;
}

export function auditPledgeCsv(csvText, maxRows = 5000) {
  const raw = parseCsv(csvText);
  if (raw.length < 2) {
    return { totalRows: 0, auditedRows: 0, truncated: false, issueRows: 0, cleanPct: 100, formulaCount: 0, missingCount: 0, duplicateCount: 0, invalidAmountCount: 0, invalidFlagCount: 0, invalidDateCount: 0, secretLeakCount: 0, totalPledgedUsd: 0, rows: [] };
  }
  const headers = raw[0].map((h) => h.trim().toLowerCase());
  const idx = (n) => headers.indexOf(n);
  const dataRows = raw.slice(1);
  const truncated = dataRows.length > maxRows;
  const slice = dataRows.slice(0, maxRows);

  const seen = new Set();
  let issueRows = 0, formulaCount = 0, missingCount = 0, duplicateCount = 0, invalidAmountCount = 0, invalidFlagCount = 0, invalidDateCount = 0, secretLeakCount = 0, totalPledgedUsd = 0;

  const rows = slice.map((cols, i) => {
    const get = (n) => { const k = idx(n); return k >= 0 ? String(cols[k] ?? '').trim() : ''; };
    const pledgeId = get('pledge_id');
    const supporter = get('supporter_code');
    const amountRaw = get('amount_usd');
    const amount = Number(amountRaw);
    const feeCovered = get('fee_covered').toLowerCase();
    const matchEligible = get('match_eligible').toLowerCase();
    const pledgeDate = get('pledge_date');
    const campaignTag = get('campaign_tag');
    const notes = get('notes');

    const flags = [];
    if (cols.some((c) => /^[=+\-@\t\r]/.test(String(c ?? '')))) { flags.push('FORMULA_RISK'); formulaCount++; }
    if (!pledgeId || !supporter || !amountRaw || !pledgeDate) { flags.push('MISSING_FIELD'); missingCount++; }
    if (pledgeId) {
      const k = pledgeId.toLowerCase();
      if (seen.has(k)) { flags.push('DUPLICATE_PLEDGE_ID'); duplicateCount++; }
      else seen.add(k);
    }
    if (!Number.isFinite(amount) || amount <= 0 || amount > 1000000) {
      flags.push('INVALID_AMOUNT'); invalidAmountCount++;
    } else {
      totalPledgedUsd += amount;
    }
    if ((feeCovered && !['yes', 'no'].includes(feeCovered)) || (matchEligible && !['yes', 'no'].includes(matchEligible))) {
      flags.push('INVALID_YES_NO_FLAG'); invalidFlagCount++;
    }
    if (pledgeDate && !ISO_DATE_RE.test(pledgeDate)) {
      flags.push('INVALID_DATE'); invalidDateCount++;
    }
    if (SECRET_OR_PII_RE.test(`${notes} ${campaignTag}`)) {
      flags.push('SENSITIVE_TOKEN_OR_PII_LEAK'); secretLeakCount++;
    }
    if (flags.length) issueRows++;
    return { rowNum: i + 1, pledge_id: pledgeId, supporter_code: supporter, amount_usd: amountRaw, fee_covered: feeCovered, match_eligible: matchEligible, pledge_date: pledgeDate, campaign_tag: campaignTag, notes, flags };
  });

  const cleanPct = rows.length ? Math.round(((rows.length - issueRows) / rows.length) * 100) : 100;
  return { totalRows: dataRows.length, auditedRows: rows.length, truncated, issueRows, cleanPct, formulaCount, missingCount, duplicateCount, invalidAmountCount, invalidFlagCount, invalidDateCount, secretLeakCount, totalPledgedUsd: Math.round(totalPledgedUsd), rows };
}

export function exportSafeCsv(audit) {
  const cols = ['pledge_id', 'supporter_code', 'amount_usd', 'fee_covered', 'match_eligible', 'pledge_date', 'campaign_tag', 'notes', 'audit_flags'];
  const lines = [cols.join(',')];
  for (const r of audit.rows) {
    lines.push([
      safeCsvValue(r.pledge_id),
      safeCsvValue(r.supporter_code),
      safeCsvValue(r.amount_usd),
      safeCsvValue(r.fee_covered),
      safeCsvValue(r.match_eligible),
      safeCsvValue(r.pledge_date),
      safeCsvValue(r.campaign_tag),
      safeCsvValue(r.notes),
      safeCsvValue(r.flags.join('|') || 'OK'),
    ].map(csvCell).join(','));
  }
  return '\uFEFF' + lines.join('\r\n');
}

export function buildProgressCardHtml(spec, evalRes, audit) {
  const title = escapeHtml(evalRes.campaignName.slice(0, 48));
  const net = '$' + evalRes.netToCauseUsd.toLocaleString('en-US');
  const goal = '$' + evalRes.goalUsd.toLocaleString('en-US');
  const pct = evalRes.progressPct;
  const note = 'Planning display only; never collects funds or issues tax receipts.';
  return `<section class="gbc"><style>.gbc{font:13px/1.4 -apple-system,Segoe UI,sans-serif;color:#13221d;max-width:380px;padding:14px 16px;border:1px solid #d2ddd6;background:#fff;border-radius:10px}.gbc .h{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:8px}.gbc strong{color:#1b5e47}.gbc .b{height:10px;background:#e6f4ee;border-radius:999px;overflow:hidden;margin-bottom:6px}.gbc .f{height:100%;background:#1b5e47;border-radius:999px}.gbc p{margin:0;font-size:10px;color:#53665d}</style><div class="h"><strong>${title}</strong><span>${pct}% · ${audit.cleanPct}% clean</span></div><div class="b"><div class="f" style="width:${pct}%"></div></div><p>${net} net est. of ${goal} goal · ${note}</p></section>`;
}

export function buildJsonSpec(spec, evalRes, audit) {
  const cardHtml = buildProgressCardHtml(spec, evalRes, audit);
  return JSON.stringify({
    schemaVersion: '1.0',
    tool: 'GiveBench',
    campaignName: evalRes.campaignName,
    goalUsd: evalRes.goalUsd,
    netToCauseUsd: evalRes.netToCauseUsd,
    matchedUsd: evalRes.matchedUsd,
    feeRecoveredUsd: evalRes.feeRecoveredUsd,
    progressPct: evalRes.progressPct,
    csvSummary: { auditedRows: audit.auditedRows, issueRows: audit.issueRows, cleanPct: audit.cleanPct, totalPledgedUsd: audit.totalPledgedUsd },
    cardBytes: new TextEncoder().encode(cardHtml).length,
    boundary: 'Internal fundraising campaign planning and pledge CSV hygiene workbench only; never collects live donations, never holds funds, never issues official 501(c)(3) or tax-deductible receipts, and does not provide tax or legal advice.',
  }, null, 2);
}

export function runGvChecks(spec, evalRes, audit, cardBytes) {
  return [
    { id: 'GV01', labelEn: `Goal bar visibility enabled (${evalRes.progressPct}%)`, labelZh: `已开启目标进度条展示（${evalRes.progressPct}%）`, pass: evalRes.showGoalBar },
    { id: 'GV02', labelEn: 'Processing fee rate valid (0%–15%)', labelZh: '通道费率在合理范围（0%–15%）', pass: evalRes.feePct >= 0 && evalRes.feePct <= 15 },
    { id: 'GV03', labelEn: 'Matching pool within declared cap', labelZh: '配捐金额未超过设定上限', pass: evalRes.matchedUsd <= evalRes.matchCapUsd },
    { id: 'GV04', labelEn: 'Zero negative or invalid pledge amounts', labelZh: '认捐表零负数或异常金额', pass: audit.invalidAmountCount === 0 },
    { id: 'GV05', labelEn: 'Zero duplicate pledge IDs in CSV', labelZh: '表格零重复认捐编号', pass: audit.duplicateCount === 0 },
    { id: 'GV06', labelEn: 'Valid yes/no & ISO date fields', labelZh: '费用勾选与日期格式全部合法', pass: audit.invalidFlagCount === 0 && audit.invalidDateCount === 0 },
    { id: 'GV07', labelEn: 'Zero spreadsheet formula prefixes', labelZh: '零电子表格危险公式前缀', pass: audit.formulaCount === 0 },
    { id: 'GV08', labelEn: 'Zero leaked keys or donor emails in notes', labelZh: '备注零密钥或捐款人邮箱残留', pass: audit.secretLeakCount === 0 },
    { id: 'GV09', labelEn: `Zero-JS progress card under 2 KB (${cardBytes} B)`, labelZh: `零脚本进度卡低于 2 KB（${cardBytes} B）`, pass: cardBytes > 0 && cardBytes <= 2048 },
    { id: 'GV10', labelEn: 'Non-collector & no-tax-receipt notice on', labelZh: '已开启非收款与非税票开具声明', pass: evalRes.attachNotice },
  ];
}

export function buildCostMatrix() {
  return [
    { name: 'Donation (WooCommerce)', billing: '$129 / site / yr', stores1: 387, stores3: 1161, stores5: 1935, stores10: 3870 },
    { name: 'Donations & Fundraising (Woo)', billing: '$69 / site / yr', stores1: 207, stores3: 621, stores5: 1035, stores10: 2070 },
    { name: 'Fundraising (WooCommerce)', billing: '$49 / site / yr', stores1: 147, stores3: 441, stores5: 735, stores10: 1470 },
    { name: 'Get Donations (Wix)', billing: '$3.49 / site / mo', stores1: 126, stores3: 377, stores5: 628, stores10: 1256 },
    { name: 'Zestard Easy Donation', billing: '$29 / site / yr', stores1: 87, stores3: 261, stores5: 435, stores10: 870 },
    { name: 'GiveBench Pro', billing: '$19 one-time', stores1: 19, stores3: 19, stores5: 19, stores10: 19 },
  ];
}
