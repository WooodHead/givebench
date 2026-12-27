/**
 * GiveBench 四页签工作台：筹款目标与配捐、GV01–GV10 与三年费用、5,000 行认捐 CSV 审核、零脚本进度卡与 90 天简报。
 */
import { PRESETS, CLEAN_CSV, ISSUE_CSV } from './presets.js';
import {
  evaluateCampaign,
  auditPledgeCsv,
  exportSafeCsv,
  buildProgressCardHtml,
  buildJsonSpec,
  runGvChecks,
  buildCostMatrix,
} from './calculations.js';
import { fetchAccountState, startCheckout, getSavedToken } from './login.js';
import { SITE } from './identity.js';

function fmtMoney(n) { return '$' + Math.round(n).toLocaleString('en-US'); }
function esc(s) {
  return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

async function initStudio() {
  const app = document.getElementById('gb-studio');
  if (!app) return;
  const isZh = document.documentElement.lang.startsWith('zh');
  let pro = false;
  let tok = '';
  const spec = { ...PRESETS[0] };
  let csvText = CLEAN_CSV;

  const account = await fetchAccountState();
  pro = account.pro;
  tok = account.token || getSavedToken();

  const tierPill = document.getElementById('tier-pill');
  const buyBtn = document.getElementById('btn-upgrade-pro');
  if (tierPill) {
    tierPill.textContent = pro ? (isZh ? 'Pro · 5,000 行无限制' : 'Pro · 5,000-row cap') : (isZh ? '免费版 · 20 行上限' : 'Free · 20-row cap');
    if (pro) tierPill.classList.add('is-pro');
  }
  if (buyBtn && pro) buyBtn.style.display = 'none';

  const setText = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  const setVal = (id, v) => { const el = document.getElementById(id); if (el) el.value = String(v); };

  function syncForm() {
    setVal('s-name', spec.campaignName);
    setVal('s-goal', spec.goalUsd);
    setVal('s-base', spec.baseGiftsUsd);
    setVal('s-matchcap', spec.matchCapUsd);
    setVal('s-matchpct', spec.matchRatioPct);
    setVal('s-feepct', spec.feePct);
    setVal('s-feefix', spec.feeFixedUsd);
    setVal('s-cover', spec.coverFeeSharePct);
    setVal('s-avggift', spec.avgGiftUsd);
    const bar = document.getElementById('s-bar'); if (bar) bar.checked = Boolean(spec.showGoalBar);
    const nt = document.getElementById('s-notice'); if (nt) nt.checked = Boolean(spec.attachNotice);
  }

  function renderAll() {
    const evalRes = evaluateCampaign(spec);
    const audit = auditPledgeCsv(csvText, pro ? SITE.proMaxRows : SITE.freeMaxRows);
    const cardHtml = buildProgressCardHtml(spec, evalRes, audit);
    const cardBytes = new TextEncoder().encode(cardHtml).length;
    const jsonSpec = buildJsonSpec(spec, evalRes, audit);
    const checks = runGvChecks(spec, evalRes, audit, cardBytes);
    const passCount = checks.filter((c) => c.pass).length;

    setText('k-net', fmtMoney(evalRes.netToCauseUsd));
    setText('k-pct', `${evalRes.progressPct}%`);
    setText('k-match', fmtMoney(evalRes.matchedUsd));
    setText('k-fee', fmtMoney(evalRes.feeRecoveredUsd));
    setText('k-summary-line', isZh
      ? `距目标还差 ${fmtMoney(evalRes.remainingUsd)}（约需 ${evalRes.giftsRemainingEst} 笔认捐）· 仍被通道扣费 ${fmtMoney(evalRes.feeNetDragUsd)} · 估算已获 ${evalRes.giftCountEst} 笔捐助`
      : `Remaining ${fmtMoney(evalRes.remainingUsd)} (~${evalRes.giftsRemainingEst} gifts est.) · Net fee drag ${fmtMoney(evalRes.feeNetDragUsd)} · Est ${evalRes.giftCountEst} gifts so far`);
    setText('ready-pill', `${passCount}/10 ${isZh ? '通过' : 'READY'}`);

    setText('gv-score', `${passCount}/10 (${Math.round((passCount / 10) * 100)}%)`);
    const gvList = document.getElementById('gv-list');
    if (gvList) {
      gvList.innerHTML = checks.map((c) => `<div class="gb-check-row ${c.pass ? 'is-pass' : 'is-fail'}">
        <span class="gb-code">${c.id}</span>
        <span class="gb-check-label">${esc(isZh ? c.labelZh : c.labelEn)}</span>
        <span class="gb-pill-sm">${c.pass ? (isZh ? '通过' : 'PASS') : (isZh ? '需修正' : 'FIX')}</span>
      </div>`).join('');
    }
    const costBody = document.getElementById('cost-matrix-body');
    if (costBody) {
      costBody.innerHTML = buildCostMatrix().map((r) => `<tr class="${r.name.includes('GiveBench') ? 'is-us' : ''}">
        <td><strong>${esc(r.name)}</strong></td>
        <td>${esc(r.billing)}</td>
        <td>${fmtMoney(r.stores1)}</td>
        <td>${fmtMoney(r.stores3)}</td>
        <td>${fmtMoney(r.stores5)}</td>
        <td>${fmtMoney(r.stores10)}</td>
      </tr>`).join('');
    }

    setText('c-rows', `${audit.auditedRows}${audit.truncated ? '+' : ''}`);
    setText('c-issues', `${audit.issueRows}`);
    setText('c-pledged', fmtMoney(audit.totalPledgedUsd));
    setText('c-clean', `${audit.cleanPct}%`);
    const tbody = document.getElementById('csv-tbody');
    if (tbody) {
      tbody.innerHTML = audit.rows.slice(0, 120).map((r) => `<tr>
        <td>${r.rowNum}</td>
        <td><strong>${esc(r.pledge_id)}</strong></td>
        <td>${esc(r.supporter_code)}</td>
        <td>${esc(r.amount_usd)}</td>
        <td>${esc(r.pledge_date)}</td>
        <td>${r.flags.length ? `<span class="gb-flag-err">${esc(r.flags.join(', '))}</span>` : `<span class="gb-pill-sm">OK</span>`}</td>
      </tr>`).join('');
    }

    setText('card-bytes', `${cardBytes} B`);
    const prev = document.getElementById('card-preview'); if (prev) prev.innerHTML = cardHtml;
    const snip = document.getElementById('card-html-out'); if (snip) snip.value = cardHtml;
    const jOut = document.getElementById('json-spec-out'); if (jOut) jOut.value = jsonSpec;
  }

  document.querySelectorAll('[data-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      document.querySelectorAll('[data-tab]').forEach((b) => b.classList.toggle('is-active', b === btn));
      document.querySelectorAll('[data-panel]').forEach((p) => p.classList.toggle('is-active', p.dataset.panel === target));
    });
  });

  document.querySelectorAll('[data-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const found = PRESETS.find((p) => p.id === btn.dataset.preset);
      if (!found) return;
      Object.assign(spec, found);
      document.querySelectorAll('[data-preset]').forEach((b) => b.classList.toggle('is-active', b === btn));
      syncForm();
      renderAll();
    });
  });

  const bindField = (id, key, isNum = true) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('input', () => { spec[key] = isNum ? Number(el.value) : el.value; renderAll(); });
  };
  bindField('s-name', 'campaignName', false);
  bindField('s-goal', 'goalUsd');
  bindField('s-base', 'baseGiftsUsd');
  bindField('s-matchcap', 'matchCapUsd');
  bindField('s-matchpct', 'matchRatioPct');
  bindField('s-feepct', 'feePct');
  bindField('s-feefix', 'feeFixedUsd');
  bindField('s-cover', 'coverFeeSharePct');
  bindField('s-avggift', 'avgGiftUsd');
  ['s-bar', 's-notice'].forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('change', () => { spec[id === 's-bar' ? 'showGoalBar' : 'attachNotice'] = el.checked; renderAll(); });
  });

  const csvIn = document.getElementById('csv-input');
  if (csvIn) { csvIn.value = csvText; csvIn.addEventListener('input', () => { csvText = csvIn.value; renderAll(); }); }
  document.getElementById('btn-load-clean')?.addEventListener('click', () => { csvText = CLEAN_CSV; if (csvIn) csvIn.value = csvText; renderAll(); });
  document.getElementById('btn-load-issue')?.addEventListener('click', () => { csvText = ISSUE_CSV; if (csvIn) csvIn.value = csvText; renderAll(); });
  const fileIn = document.getElementById('csv-file');
  fileIn?.addEventListener('change', async () => { const f = fileIn.files?.[0]; if (!f) return; csvText = await f.text(); if (csvIn) csvIn.value = csvText; renderAll(); });
  document.getElementById('btn-export-csv')?.addEventListener('click', () => {
    const audit = auditPledgeCsv(csvText, pro ? SITE.proMaxRows : SITE.freeMaxRows);
    const blob = new Blob([exportSafeCsv(audit)], { type: 'text/csv;charset=utf-8' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'givebench-safe-pledges.csv'; a.click();
  });
  const copyText = (id) => { const el = document.getElementById(id); if (el) navigator.clipboard?.writeText(el.value).catch(() => {}); };
  document.getElementById('btn-copy-html')?.addEventListener('click', () => copyText('card-html-out'));
  document.getElementById('btn-copy-json')?.addEventListener('click', () => copyText('json-spec-out'));
  document.getElementById('btn-dl-json')?.addEventListener('click', () => {
    const val = document.getElementById('json-spec-out')?.value || '{}';
    const blob = new Blob([val], { type: 'application/json;charset=utf-8' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'givebench-campaign.json'; a.click();
  });
  document.getElementById('btn-share-90d')?.addEventListener('click', async (e) => {
    const status = document.getElementById('share-status');
    if (!pro || !tok) { await startCheckout(e.currentTarget); return; }
    const evalRes = evaluateCampaign(spec);
    const audit = auditPledgeCsv(csvText, SITE.proMaxRows);
    const res = await fetch('/api/shares', {
      method: 'POST',
      headers: { Authorization: `Bearer ${tok}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: evalRes.campaignName,
        teamLabel: isZh ? '筹款计划简报' : 'Campaign Brief',
        payload: { campaignName: evalRes.campaignName, goalUsd: evalRes.goalUsd, netToCauseUsd: evalRes.netToCauseUsd, progressPct: evalRes.progressPct, cleanPct: audit.cleanPct, auditedRows: audit.auditedRows },
      }),
    });
    const data = await res.json().catch(() => null);
    if (status) status.textContent = data?.shareUrl ? `${isZh ? '简报链接：' : 'Share link: '}${data.shareUrl}` : (isZh ? '创建失败，请重试' : 'Could not create share link');
  });

  syncForm();
  renderAll();
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initStudio);
  else initStudio();
}
