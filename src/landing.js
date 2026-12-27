/**
 * GiveBench 首页交互：三段式筹款目标进度条、配捐与刷卡手续费全额补齐测算器。
 */
import { PRESETS } from './presets.js';
import { evaluateCampaign } from './calculations.js';

function fmtMoney(n) { return '$' + Math.round(n).toLocaleString('en-US'); }
function fmtNum(n) { return Math.round(n).toLocaleString('en-US'); }

function initLanding() {
  const root = document.getElementById('gb-hero-sim');
  if (!root) return;
  const isZh = document.documentElement.lang.startsWith('zh');
  const state = { ...PRESETS[0] };

  function render() {
    const res = evaluateCampaign(state);
    const setW = (id, pct) => { const el = document.getElementById(id); if (el) el.style.width = `${Math.max(0, Math.min(100, pct))}%`; };
    setW('gb-seg-base', res.baseSegPct);
    setW('gb-seg-fee', res.feeSegPct);
    setW('gb-seg-match', res.matchSegPct);

    const tiers = document.getElementById('gb-tier-grid');
    if (tiers) {
      tiers.innerHTML = res.tierAmounts.map((t) => `<div class="gb-tier">
        <div class="gb-tier-net">${isZh ? '净到账' : 'Cause nets'} <strong>$${t.net}</strong></div>
        <div class="gb-tier-gross">$${t.covered.toFixed(2)}</div>
        <div class="gb-tier-sub">${isZh ? '含补齐手续费' : 'Fee gross-up'} +$${t.feeAdded.toFixed(2)}</div>
      </div>`).join('');
    }

    const setText = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    setText('gb-out-goal', fmtMoney(state.goalUsd));
    setText('gb-out-base', fmtMoney(state.baseGiftsUsd));
    setText('gb-out-match', `${state.matchRatioPct}%`);
    setText('gb-out-cover', `${state.coverFeeSharePct}%`);
    setText('gb-hero-badge', `${res.progressPct}% ${isZh ? '达成进度' : 'of goal'} · ${fmtMoney(res.netToCauseUsd)}`);
    setText('gb-leg-base', `${isZh ? '净认捐' : 'Net Base'} (${fmtMoney(res.baseGiftsUsd - res.feeNetDragUsd)})`);
    setText('gb-leg-fee', `${isZh ? '费率补齐' : 'Fee Recovery'} (+${fmtMoney(res.feeRecoveredUsd)})`);
    setText('gb-leg-match', `${isZh ? '配捐放大' : 'Match Pool'} (+${fmtMoney(res.matchedUsd)})`);
    setText('gb-kpi-net', fmtMoney(res.netToCauseUsd));
    setText('gb-kpi-rem', res.remainingUsd > 0 ? `${isZh ? '距目标还差' : 'Remaining'} ${fmtMoney(res.remainingUsd)}` : (isZh ? '已达目标' : 'Goal reached'));
    setText('gb-kpi-match', fmtMoney(res.matchedUsd));
    setText('gb-kpi-match-sub', `${isZh ? '配捐上限' : 'Cap'} ${fmtMoney(res.matchCapUsd)}`);
    setText('gb-kpi-fee', fmtMoney(res.feeRecoveredUsd));
    setText('gb-kpi-drag', `${isZh ? '仍被扣手续费' : 'Net fee drag'} ${fmtMoney(res.feeNetDragUsd)}`);
  }

  document.querySelectorAll('[data-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const found = PRESETS.find((p) => p.id === btn.dataset.preset);
      if (!found) return;
      Object.assign(state, found);
      document.querySelectorAll('[data-preset]').forEach((b) => b.classList.toggle('is-active', b === btn));
      const setVal = (id, v) => { const el = document.getElementById(id); if (el) el.value = String(v); };
      setVal('gb-in-goal', state.goalUsd);
      setVal('gb-in-base', state.baseGiftsUsd);
      setVal('gb-in-match', state.matchRatioPct);
      setVal('gb-in-cover', state.coverFeeSharePct);
      render();
    });
  });

  const bindRange = (id, key) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('input', () => { state[key] = Number(el.value); render(); });
  };
  bindRange('gb-in-goal', 'goalUsd');
  bindRange('gb-in-base', 'baseGiftsUsd');
  bindRange('gb-in-match', 'matchRatioPct');
  bindRange('gb-in-cover', 'coverFeeSharePct');
  render();
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initLanding);
  else initLanding();
}
