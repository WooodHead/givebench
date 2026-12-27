/**
 * GiveBench 双语静态页面渲染器：雪花浅底与林间苔绿、暖赭金配色（#F4F7F4 / #13221D / #1B5E47 / #CA8A04）。
 * 严禁紫色、严禁左侧彩条、严禁卡片嵌套卡片。
 */
import { SITE } from '../src/identity.js';
import { PRESETS } from '../src/presets.js';

const CSS = `
:root {
  --bg: #f4f7f4;
  --surface: #ffffff;
  --ink: #13221d;
  --muted: #50635a;
  --line: #d9e2dc;
  --soft: #e9f0eb;
  --primary: #1b5e47;
  --primary-dark: #134433;
  --ochre: #a16207;
  --ochre-bright: #ca8a04;
  --ochre-bg: #fef9c3;
  --danger: #9f1239;
  --danger-bg: #ffe4e6;
  --pass: #166534;
  --pass-bg: #dcfce7;
}
* { box-sizing: border-box; }
html { overflow-x: clip; scroll-behavior: auto; }
body {
  margin: 0; background: var(--bg); color: var(--ink);
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  line-height: 1.55; overflow-x: clip; font-size: 15px;
}
a { color: var(--primary); text-decoration: none; }
a:hover { text-decoration: underline; }
.wrap { max-width: 1120px; margin: 0 auto; padding: 0 20px; }
header.nav { background: rgba(244, 247, 244, 0.96); border-bottom: 1px solid var(--line); position: sticky; top: 0; z-index: 20; }
.nav-in { max-width: 1120px; margin: 0 auto; padding: 12px 20px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px 18px; }
.brand { display: inline-flex; align-items: center; gap: 10px; font-weight: 700; color: var(--ink); font-size: 16px; }
.brand img { width: 28px; height: 28px; border-radius: 6px; display: block; }
.nav-links { display: flex; flex-wrap: wrap; gap: 14px; font-size: 14px; }
.nav-links a { color: var(--muted); font-weight: 500; }
.nav-links a:hover { color: var(--ink); text-decoration: none; }
.nav-act { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.btn { display: inline-flex; align-items: center; justify-content: center; padding: 8px 14px; border-radius: 8px; font-size: 13px; font-weight: 600; border: 1px solid var(--line); background: var(--surface); color: var(--ink); cursor: pointer; text-decoration: none; white-space: nowrap; }
.btn:hover { background: var(--soft); text-decoration: none; }
.btn-pri { background: var(--primary); border-color: var(--primary); color: #fff; }
.btn-pri:hover { background: var(--primary-dark); }
.btn-dark { background: var(--ink); border-color: var(--ink); color: #fff; }
.btn-dark:hover { background: #0b1612; }
.hero { padding: 40px 0 34px; }
.eyebrow { display: inline-block; padding: 4px 12px; border-radius: 999px; background: var(--soft); color: var(--primary); font-size: 12px; font-weight: 700; margin-bottom: 14px; }
.hero h1 { font-size: clamp(28px, 4.4vw, 44px); line-height: 1.12; margin: 0 0 14px; letter-spacing: -0.02em; max-width: 780px; }
.hero p.lead { color: var(--muted); font-size: 16px; max-width: 680px; margin: 0 0 20px; }
.presets { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 18px; }
.chip { padding: 7px 14px; border-radius: 999px; border: 1px solid var(--line); background: var(--surface); color: var(--ink); font-size: 13px; font-weight: 600; cursor: pointer; }
.chip.is-active { background: var(--ink); border-color: var(--ink); color: #fff; }
.cta-row { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 24px; }
.gb-card { background: var(--surface); border: 1px solid var(--line); border-radius: 14px; padding: 22px; margin-bottom: 22px; }
.gb-card-flush { padding: 0; border: none; background: transparent; margin-bottom: 22px; }
.gb-export-surface { background: var(--surface); border-radius: 14px; padding: 20px; }
.gb-card-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 16px; }
.gb-card-head h2 { margin: 0; font-size: 17px; }
.gb-badge { display: inline-block; padding: 4px 10px; border-radius: 999px; font-size: 12px; font-weight: 700; background: var(--ochre-bg); color: var(--ochre); }
.gb-badge-ok { background: var(--pass-bg); color: var(--pass); }
.gb-meter { display: flex; height: 22px; background: var(--soft); border-radius: 999px; overflow: hidden; margin-bottom: 10px; }
.gb-seg-base { background: var(--primary); height: 100%; }
.gb-seg-fee { background: #3b8a6b; height: 100%; }
.gb-seg-match { background: var(--ochre-bright); height: 100%; }
.gb-legend { display: flex; flex-wrap: wrap; gap: 14px; font-size: 12.5px; color: var(--muted); margin-bottom: 16px; }
.gb-dot { display: inline-block; width: 10px; height: 10px; border-radius: 999px; margin-right: 5px; vertical-align: middle; }
.gb-tier-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; margin-bottom: 16px; }
.gb-tier { background: var(--soft); border-radius: 10px; padding: 12px 14px; }
.gb-tier-net { font-size: 12px; color: var(--muted); }
.gb-tier-gross { font-size: 22px; font-weight: 800; color: var(--primary); margin: 3px 0 1px; }
.gb-tier-sub { font-size: 11.5px; color: var(--muted); }
.gb-sliders { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; margin-bottom: 16px; }
.gb-ctrl { background: var(--bg); border-radius: 10px; padding: 12px; }
.gb-ctrl label { display: flex; justify-content: space-between; font-size: 12px; font-weight: 600; color: var(--ink); margin-bottom: 6px; }
.gb-ctrl input[type="range"] { width: 100%; accent-color: var(--primary); }
.gb-kpis { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
.gb-kpi { background: var(--soft); border-radius: 10px; padding: 14px; }
.gb-kpi-l { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.04em; color: var(--muted); }
.gb-kpi-v { font-size: 24px; font-weight: 800; color: var(--ink); margin: 4px 0 2px; }
.gb-kpi-v.is-acc { color: var(--ochre); }
.gb-kpi-s { font-size: 12px; color: var(--muted); }
.sec { padding: 30px 0; }
.sec h2 { font-size: 24px; margin: 0 0 10px; letter-spacing: -0.015em; }
.sec p.sub { color: var(--muted); margin: 0 0 18px; max-width: 720px; }
.feat-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; }
.feat { background: var(--surface); border: 1px solid var(--line); border-radius: 12px; padding: 18px; }
.feat h3 { margin: 0 0 6px; font-size: 16px; color: var(--primary); }
.feat p { margin: 0; color: var(--muted); font-size: 14px; }
.table-wrap { overflow-x: auto; border: 1px solid var(--line); border-radius: 10px; background: var(--surface); }
.gb-card .table-wrap, .article-wrap .table-wrap { border: none; border-radius: 0; background: transparent; }
table { width: 100%; border-collapse: collapse; font-size: 13.5px; }
th, td { text-align: left; padding: 10px 12px; border-bottom: 1px solid var(--line); vertical-align: top; }
th { font-size: 12px; text-transform: uppercase; letter-spacing: 0.03em; color: var(--muted); background: var(--soft); }
tr:last-child td { border-bottom: none; }
tr.is-us td { background: var(--pass-bg); color: var(--ink); }
.studio-top { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px; margin: 28px 0 16px; }
.studio-top h1 { margin: 0; font-size: clamp(24px, 3.2vw, 32px); letter-spacing: -0.02em; }
.tabs { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; }
.tab-btn { padding: 8px 14px; border-radius: 8px; border: 1px solid var(--line); background: var(--soft); color: var(--ink); font-size: 13px; font-weight: 600; cursor: pointer; }
.tab-btn.is-active { background: var(--ink); border-color: var(--ink); color: #fff; }
.panel { display: none; }
.panel.is-active { display: block; }
.studio-grid { display: grid; grid-template-columns: 1.15fr 0.85fr; gap: 16px; align-items: start; }
.form-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
.field label { display: block; font-size: 12px; font-weight: 600; color: var(--ink); margin-bottom: 4px; }
.field input[type="text"], .field input[type="number"], textarea { width: 100%; padding: 9px 11px; border: 1px solid var(--line); border-radius: 8px; background: var(--surface); color: var(--ink); font-size: 13.5px; font-family: inherit; }
textarea { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 12px; line-height: 1.5; }
.kpi-2x2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; margin-bottom: 12px; }
.kpi-4 { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; margin: 14px 0; }
.gb-check-row { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 10px 12px; background: var(--soft); border-radius: 8px; margin-bottom: 8px; font-size: 13.5px; }
.gb-code { font-family: ui-monospace, monospace; font-weight: 700; color: var(--primary); font-size: 12px; min-width: 44px; }
.gb-check-label { flex: 1; }
.gb-pill-sm { display: inline-block; padding: 2px 9px; border-radius: 999px; font-size: 11px; font-weight: 700; background: var(--pass-bg); color: var(--pass); }
.gb-check-row.is-fail .gb-pill-sm, .gb-flag-err { background: var(--danger-bg); color: var(--danger); padding: 2px 8px; border-radius: 999px; font-size: 11px; font-weight: 700; }
.gb-preview-well { background: var(--soft); border-radius: 12px; padding: 18px; margin-bottom: 14px; }
.article-wrap { max-width: 780px; margin: 28px auto; background: var(--surface); border: 1px solid var(--line); border-radius: 14px; padding: 28px 32px; }
.article-wrap h1 { font-size: clamp(24px, 3.6vw, 34px); margin: 0 0 12px; line-height: 1.2; }
.article-wrap h2 { font-size: 20px; margin: 26px 0 8px; color: var(--primary); }
.article-wrap p { margin: 0 0 12px; color: var(--ink); }
.article-wrap details { background: var(--soft); border-radius: 8px; padding: 10px 14px; margin-bottom: 8px; }
.article-wrap summary { cursor: pointer; font-weight: 600; }
.guide-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
.guide-card { background: var(--surface); border: 1px solid var(--line); border-radius: 12px; padding: 18px; }
.guide-card h3 { margin: 0 0 6px; font-size: 16px; }
.guide-card p { margin: 0 0 10px; color: var(--muted); font-size: 13.5px; }
.price-card { max-width: 520px; margin: 30px auto; background: var(--surface); border: 1px solid var(--line); border-radius: 14px; padding: 28px; }
.price-val { font-size: 42px; font-weight: 800; color: var(--primary); margin: 6px 0; }
footer.ft { border-top: 1px solid var(--line); padding: 24px 0 36px; color: var(--muted); font-size: 12.5px; margin-top: 32px; }
.ft-row { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 10px; margin-top: 8px; }
.gb-href-box { background: var(--ink); color: #f4f7f4; border-radius: 10px; padding: 12px 14px; font-family: ui-monospace, Menlo, monospace; font-size: 12px; white-space: pre-wrap; word-break: break-all; margin: 0; }
@media (max-width: 820px) {
  .gb-tier-grid, .gb-sliders, .kpi-4 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .gb-kpis, .feat-grid, .studio-grid, .guide-grid, .form-grid { grid-template-columns: 1fr; }
  .article-wrap { padding: 20px 18px; }
}
@media (max-width: 480px) {
  .gb-tier-grid, .gb-sliders, .kpi-4, .kpi-2x2 { grid-template-columns: 1fr; }
  .wrap { padding: 0 14px; }
  .gb-card { padding: 16px; }
}
`;

function esc(s) { return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

function shell({ lang, title, desc, canonical, body, scripts = [], jsonLd = null }) {
  const isZh = lang === 'zh';
  const base = isZh ? '/zh' : '';
  const swap = isZh ? canonical.replace(/^\/zh(?=\/|$)/, '') || '/' : `/zh${canonical === '/' ? '' : canonical}`;
  const disclaimer = isZh
    ? '© 2026 GiveBench · 独立内部筹款目标测算与认捐表格审查工具；不代收捐款、不托管资金、不开具免税收据，也不提供税务或法律意见。'
    : '© 2026 GiveBench · Internal fundraising goal planner and donor pledge CSV hygiene workbench; never collects donations, never holds funds, never issues tax-deductible receipts, and does not provide tax or legal advice.';
  return `<!doctype html>
<html lang="${isZh ? 'zh-CN' : 'en'}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${SITE.origin}${canonical}">
<link rel="icon" href="/assets/favicon-64.png" type="image/png">
<link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
<style>${CSS}</style>
${jsonLd ? `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>` : ''}
</head>
<body>
<header class="nav"><div class="nav-in">
  <a class="brand" href="${base || '/'}"><img src="/assets/favicon-64.png" alt="GiveBench" width="28" height="28">GiveBench</a>
  <nav class="nav-links">
    <a href="${base}/app">${isZh ? '工作台' : 'Workbench'}</a>
    <a href="${base}/guides">${isZh ? '指南' : 'Guides'}</a>
    <a href="${base}/pricing">${isZh ? '价格 ($19)' : 'Pricing ($19)'}</a>
  </nav>
  <div class="nav-act">
    <a class="btn" href="${swap}">${isZh ? 'EN' : '中文'}</a>
    <button class="btn" id="top-login" type="button" data-auth-login>${isZh ? '登录' : 'Sign in'}</button>
    <a class="btn btn-dark" href="${base}/app">${isZh ? '进入工具' : 'Open App'}</a>
  </div>
</div></header>
<main>${body}</main>
<footer class="ft"><div class="wrap">
  <div>${disclaimer}</div>
  <div class="ft-row">
    <div><a href="${base}/privacy">${isZh ? '隐私说明' : 'Privacy'}</a> · <a href="${base}/terms">${isZh ? '使用条款' : 'Terms'}</a> · ${SITE.email}</div>
    <div>WindSeed</div>
  </div>
</div></footer>
<script type="module" src="/src/login.js"></script>
${scripts.map((s) => `<script type="module" src="${s}"></script>`).join('\n')}
</body></html>`;
}

export function renderLanding(lang, guides) {
  const isZh = lang === 'zh';
  const base = isZh ? '/zh' : '';
  const presetBtns = PRESETS.map((p, i) => `<button type="button" class="chip ${i === 0 ? 'is-active' : ''}" data-preset="${p.id}">${esc(isZh ? p.labelZh : p.labelEn)}</button>`).join('');
  const guideCards = guides.map((g) => `<article class="guide-card">
    <h3><a href="${base}/guides/${g.slug}">${esc(g[lang].title)}</a></h3>
    <p>${esc(g[lang].summary)}</p>
    <a href="${base}/guides/${g.slug}">${isZh ? '阅读完整指南 →' : 'Read full guide →'}</a>
  </article>`).join('');

  const body = `<div class="wrap">
  <section class="hero">
    <span class="eyebrow">${isZh ? '纯浏览器运行 · 非收款与非税票工具 · $19 一次买断' : 'Browser RAM only · Non-collector planner · $19 once'}</span>
    <h1>${isZh ? '筹款活动上线前，先算清配捐放大与手续费补齐' : 'Model matching grants, fee gross-ups, and pledge CSVs before launch'}</h1>
    <p class="lead">${isZh
      ? '面向公益项目组、社区筹款人与品牌善因电商团队。按净到账反推手续费补齐金额与配捐上限，在本地审查 5,000 行认捐表格，导出低于 2 KB 的零脚本进度卡。'
      : 'Built for nonprofits, school drives, and cause-commerce stores. Compute exact fee gross-ups across gift tiers, size matching caps, audit 5,000 pledge rows offline, and export <2 KB progress cards.'}</p>
    <div class="presets">${presetBtns}</div>
    <div class="cta-row">
      <a class="btn btn-pri" href="${base}/app">${isZh ? '免费打开工作台 →' : 'Open Free Workbench →'}</a>
      <a class="btn" href="${base}/pricing">${isZh ? '查看买断价 ($19)' : 'Pricing ($19)'}</a>
    </div>

    <div class="gb-card" id="gb-hero-sim">
      <div class="gb-card-head">
        <h2>${isZh ? '三段式筹款进度条与四档费率补齐器' : '3-Segment Goal Thermometer & Fee Gross-Up Gift Tiers'}</h2>
        <span class="gb-badge" id="gb-hero-badge">of goal</span>
      </div>
      <div class="gb-meter">
        <div class="gb-seg-base" id="gb-seg-base" style="width:40%"></div>
        <div class="gb-seg-fee" id="gb-seg-fee" style="width:4%"></div>
        <div class="gb-seg-match" id="gb-seg-match" style="width:22%"></div>
      </div>
      <div class="gb-legend">
        <span><span class="gb-dot" style="background:var(--primary)"></span><span id="gb-leg-base">Net Base</span></span>
        <span><span class="gb-dot" style="background:#3b8a6b"></span><span id="gb-leg-fee">Fee Recovery</span></span>
        <span><span class="gb-dot" style="background:var(--ochre-bright)"></span><span id="gb-leg-match">Match Pool</span></span>
      </div>
      <div class="gb-tier-grid" id="gb-tier-grid"></div>
      <div class="gb-sliders">
        <div class="gb-ctrl"><label><span>${isZh ? '总筹款目标' : 'Campaign Goal'}</span><span id="gb-out-goal">$25,000</span></label><input id="gb-in-goal" type="range" min="2500" max="100000" step="500" value="25000"></div>
        <div class="gb-ctrl"><label><span>${isZh ? '已收到基础认捐' : 'Base Gifts'}</span><span id="gb-out-base">$11,200</span></label><input id="gb-in-base" type="range" min="500" max="80000" step="500" value="11200"></div>
        <div class="gb-ctrl"><label><span>${isZh ? '配捐比例' : 'Match Ratio'}</span><span id="gb-out-match">50%</span></label><input id="gb-in-match" type="range" min="0" max="200" step="10" value="50"></div>
        <div class="gb-ctrl"><label><span>${isZh ? '愿补齐手续费比例' : 'Fee-Cover Share'}</span><span id="gb-out-cover">65%</span></label><input id="gb-in-cover" type="range" min="0" max="100" step="5" value="65"></div>
      </div>
      <div class="gb-kpis">
        <div class="gb-kpi"><div class="gb-kpi-l">${isZh ? '预计净到账总额' : 'NET TO CAUSE'}</div><div class="gb-kpi-v" id="gb-kpi-net">$0</div><div class="gb-kpi-s" id="gb-kpi-rem"></div></div>
        <div class="gb-kpi"><div class="gb-kpi-l">${isZh ? '配捐放大金额' : 'MATCHED GRANT'}</div><div class="gb-kpi-v is-acc" id="gb-kpi-match">$0</div><div class="gb-kpi-s" id="gb-kpi-match-sub"></div></div>
        <div class="gb-kpi"><div class="gb-kpi-l">${isZh ? '追回手续费' : 'FEES RECOVERED'}</div><div class="gb-kpi-v" id="gb-kpi-fee">$0</div><div class="gb-kpi-s" id="gb-kpi-drag"></div></div>
      </div>
    </div>
  </section>

  <section class="sec">
    <h2>${isZh ? '专为筹款核算与名单清洗设计的三项能力' : 'Three focused tools for transparent fundraising planning'}</h2>
    <p class="sub">${isZh ? '所有计算与认捐表检查均在浏览器本地完成，不上传支持者个人资料或邮箱。' : 'All campaign math and CSV hygiene checks execute in browser memory with zero donor uploads.'}</p>
    <div class="feat-grid">
      <div class="feat"><h3>${isZh ? '十项上线核查' : 'GV01–GV10 Readiness'}</h3><p>${isZh ? '核查目标进度开关、通道费率范围、配捐上限、负数金额、重复编号与非收款声明。' : 'Checks progress display, fee rates, match caps, negative gifts, duplicates, and boundary notice.'}</p></div>
      <div class="feat"><h3>${isZh ? '5,000 行认捐表审核' : '5,000-Row Pledge Audit'}</h3><p>${isZh ? '排查重复编号、负数金额、错误选项、非法日期、公式前缀以及备注里残留的支持者邮箱。' : 'Catches duplicates, invalid amounts, bad flags, dates, formulas, and leaked donor emails.'}</p></div>
      <div class="feat"><h3>${isZh ? '不足 2 KB 零脚本进度卡' : 'Zero-JS Goal Card (<2 KB)'}</h3><p>${isZh ? '一键输出纯 HTML/CSS 进度条卡片、方案 JSON 文件与 90 天可撤回只读简报链接。' : 'Exports scoped HTML progress cards under 2 KB, RFC 8259 JSON, and 90-day redacted briefs.'}</p></div>
    </div>
  </section>

  <section class="sec">
    <h2>${isZh ? '深度实操指南' : 'Fundraising & pledge hygiene guides'}</h2>
    <div class="guide-grid">${guideCards}</div>
  </section>
</div>`;

  return shell({
    lang,
    title: isZh ? 'GiveBench — 筹款目标、配捐与手续费补齐测算工作台' : 'GiveBench — Fundraising Goal, Fee Gross-Up & Pledge CSV Workbench',
    desc: isZh ? '反推刷卡手续费补齐金额与配捐放大比例，在本地审查 5,000 行认捐表七类缺陷，导出低于 2 KB 零脚本进度卡。' : 'Calculate processing-fee gross-ups and matching grants, audit 5,000 donor pledge CSV rows in RAM, and export <2 KB zero-JS progress cards.',
    canonical: base || '/',
    body,
    scripts: ['/src/landing.js'],
  });
}

export function renderApp(lang) {
  const isZh = lang === 'zh';
  const presetBtns = PRESETS.map((p, i) => `<button type="button" class="chip ${i === 0 ? 'is-active' : ''}" data-preset="${p.id}">${esc(isZh ? p.labelZh : p.labelEn)}</button>`).join('');

  const body = `<div class="wrap" id="gb-studio">
  <div class="studio-top">
    <h1>${isZh ? '筹款目标与认捐表审核工作台' : 'Fundraising Goal & Pledge CSV Workbench'}</h1>
    <div class="nav-act">
      <span class="gb-badge" id="tier-pill">${isZh ? '免费版 · 20 行上限' : 'Free · 20-row cap'}</span>
      <button class="btn btn-pri" id="btn-upgrade-pro" type="button" data-checkout-pro>${isZh ? '买断 Pro ($19)' : 'Buy Pro ($19)'}</button>
    </div>
  </div>
  <div class="tabs">
    <button class="tab-btn is-active" data-tab="goal" type="button">${isZh ? '1. 目标与配捐' : '1. Goal & Match'}</button>
    <button class="tab-btn" data-tab="qa" type="button">${isZh ? '2. GV01–GV10 与费用' : '2. GV01–GV10 & Cost'}</button>
    <button class="tab-btn" data-tab="csv" type="button">${isZh ? '3. 认捐表审核' : '3. Pledge CSV'}</button>
    <button class="tab-btn" data-tab="card" type="button">${isZh ? '4. 进度卡与 JSON' : '4. Card & JSON'}</button>
  </div>
  <div class="presets">${presetBtns}</div>

  <section class="panel is-active" data-panel="goal">
    <div class="studio-grid">
      <div class="gb-card">
        <div class="form-grid">
          <div class="field"><label for="s-name">${isZh ? '筹款项目名称' : 'Campaign Name'}</label><input id="s-name" type="text"></div>
          <div class="field"><label for="s-goal">${isZh ? '总筹款目标 ($)' : 'Goal Amount ($)'}</label><input id="s-goal" type="number" min="100" max="5000000"></div>
          <div class="field"><label for="s-base">${isZh ? '已收到基础认捐 ($)' : 'Base Gifts ($)'}</label><input id="s-base" type="number" min="0" max="5000000"></div>
          <div class="field"><label for="s-matchcap">${isZh ? '配捐上限 ($)' : 'Match Cap ($)'}</label><input id="s-matchcap" type="number" min="0" max="5000000"></div>
          <div class="field"><label for="s-matchpct">${isZh ? '配捐比例 (%)' : 'Match Ratio (%)'}</label><input id="s-matchpct" type="number" min="0" max="300"></div>
          <div class="field"><label for="s-feepct">${isZh ? '通道费率 (%)' : 'Processing Fee (%)'}</label><input id="s-feepct" type="number" step="0.1" min="0" max="15"></div>
          <div class="field"><label for="s-feefix">${isZh ? '单笔固定费 ($)' : 'Fixed Fee ($)'}</label><input id="s-feefix" type="number" step="0.05" min="0" max="5"></div>
          <div class="field"><label for="s-cover">${isZh ? '愿补齐费率人数占比 (%)' : 'Donor Fee-Cover (%)'}</label><input id="s-cover" type="number" min="0" max="100"></div>
          <div class="field"><label for="s-avggift">${isZh ? '平均单笔认捐 ($)' : 'Avg Gift Size ($)'}</label><input id="s-avggift" type="number" min="5" max="10000"></div>
        </div>
        <p style="margin:14px 0 0;font-size:13px"><label><input id="s-bar" type="checkbox" checked> ${isZh ? '启用公开目标进度条' : 'Enable public goal thermometer bar'}</label></p>
        <p style="margin:8px 0 0;font-size:13px"><label><input id="s-notice" type="checkbox" checked> ${isZh ? '附加非收款与非税票开具声明' : 'Attach non-collector & no-tax-receipt notice'}</label></p>
      </div>
      <div class="gb-card">
        <div class="gb-card-head">
          <h2>${isZh ? '净到账与配捐摘要' : 'Net Proceeds Summary'}</h2>
          <span class="gb-badge gb-badge-ok" id="ready-pill">10/10 READY</span>
        </div>
        <div class="kpi-2x2">
          <div class="gb-kpi"><div class="gb-kpi-l">${isZh ? '预计净到账' : 'NET TO CAUSE'}</div><div class="gb-kpi-v" id="k-net">$0</div></div>
          <div class="gb-kpi"><div class="gb-kpi-l">${isZh ? '目标达成率' : 'GOAL %'}</div><div class="gb-kpi-v" id="k-pct">0%</div></div>
          <div class="gb-kpi"><div class="gb-kpi-l">${isZh ? '配捐金额' : 'MATCHED'}</div><div class="gb-kpi-v is-acc" id="k-match">$0</div></div>
          <div class="gb-kpi"><div class="gb-kpi-l">${isZh ? '追回通道费' : 'FEE RECOVERED'}</div><div class="gb-kpi-v" id="k-fee">$0</div></div>
        </div>
        <p id="k-summary-line" style="font-size:13px;color:var(--muted);margin:0"></p>
      </div>
    </div>
  </section>

  <section class="panel" data-panel="qa">
    <div class="gb-card">
      <div class="gb-card-head">
        <h2>${isZh ? 'GV01–GV10 筹款就绪检查' : 'GV01–GV10 Campaign Readiness Checks'}</h2>
        <span class="gb-badge gb-badge-ok" id="gv-score">10/10 (100%)</span>
      </div>
      <div id="gv-list"></div>
    </div>
    <div class="gb-card">
      <div class="gb-card-head"><h2>${isZh ? '主流捐款与筹款插件三年费用对比（USD）' : '3-Year Plugin Cost Matrix (USD)'}</h2></div>
      <div class="table-wrap"><table>
        <thead><tr><th>${isZh ? '方案' : 'Product'}</th><th>${isZh ? '标价' : 'Billing'}</th><th>${isZh ? '1 站三年' : '1 Site'}</th><th>${isZh ? '3 站三年' : '3 Sites'}</th><th>${isZh ? '5 站三年' : '5 Sites'}</th><th>${isZh ? '10 站三年' : '10 Sites'}</th></tr></thead>
        <tbody id="cost-matrix-body"></tbody>
      </table></div>
    </div>
  </section>

  <section class="panel" data-panel="csv">
    <div class="gb-card">
      <div class="gb-card-head">
        <h2>${isZh ? '批量认捐记录 CSV 审核（最多 5,000 行）' : 'Bulk Donor Pledge CSV Audit (up to 5,000 rows)'}</h2>
        <button class="btn btn-pri" id="btn-export-csv" type="button">${isZh ? '导出安全 CSV' : 'Export Safe CSV'}</button>
      </div>
      <div class="cta-row" style="margin-bottom:12px">
        <label class="btn" for="csv-file">${isZh ? '上传本地 CSV' : 'Upload Local CSV'}<input id="csv-file" type="file" accept=".csv,text/csv" style="display:none"></label>
        <button class="btn" id="btn-load-clean" type="button">${isZh ? '载入标准示例' : 'Load Clean Sample'}</button>
        <button class="btn" id="btn-load-issue" type="button">${isZh ? '载入缺陷示例' : 'Load Issue Demo'}</button>
      </div>
      <textarea id="csv-input" rows="7" aria-label="Pledge CSV"></textarea>
      <div class="kpi-4">
        <div class="gb-kpi"><div class="gb-kpi-l">${isZh ? '已检行数' : 'ROWS'}</div><div class="gb-kpi-v" id="c-rows">0</div></div>
        <div class="gb-kpi"><div class="gb-kpi-l">${isZh ? '问题行数' : 'ISSUES'}</div><div class="gb-kpi-v is-acc" id="c-issues">0</div></div>
        <div class="gb-kpi"><div class="gb-kpi-l">${isZh ? '合法认捐合计' : 'VALID PLEDGED'}</div><div class="gb-kpi-v" id="c-pledged">$0</div></div>
        <div class="gb-kpi"><div class="gb-kpi-l">${isZh ? '通过率' : 'CLEAN %'}</div><div class="gb-kpi-v" id="c-clean">100%</div></div>
      </div>
      <div class="table-wrap"><table>
        <thead><tr><th>#</th><th>${isZh ? '认捐编号' : 'PLEDGE'}</th><th>${isZh ? '支持者代号' : 'SUPPORTER'}</th><th>${isZh ? '金额' : 'AMT'}</th><th>${isZh ? '日期' : 'DATE'}</th><th>${isZh ? '状态' : 'FLAGS'}</th></tr></thead>
        <tbody id="csv-tbody"></tbody>
      </table></div>
    </div>
  </section>

  <section class="panel" data-panel="card">
    <div class="gb-card-flush">
      <div class="gb-export-surface">
        <div class="gb-card-head">
          <h2>${isZh ? '零脚本筹款进度卡片（低于 2 KB）' : 'Zero-JS Progress Bar Card (<2 KB)'}</h2>
          <span class="gb-badge gb-badge-ok" id="card-bytes">0 B</span>
        </div>
        <div class="gb-preview-well" id="card-preview"></div>
        <div class="field" style="margin-bottom:12px"><label for="card-html-out">${isZh ? 'HTML 进度条代码' : 'HTML Card Snippet'}</label><textarea id="card-html-out" rows="5" readonly></textarea></div>
        <div class="field" style="margin-bottom:14px"><label for="json-spec-out">${isZh ? '筹款计划 JSON' : 'Campaign Plan JSON'}</label><textarea id="json-spec-out" rows="6" readonly></textarea></div>
        <div class="cta-row" style="margin-bottom:0">
          <button class="btn btn-dark" id="btn-copy-html" type="button">${isZh ? '复制 HTML' : 'Copy HTML'}</button>
          <button class="btn" id="btn-copy-json" type="button">${isZh ? '复制 JSON' : 'Copy JSON'}</button>
          <button class="btn" id="btn-dl-json" type="button">${isZh ? '下载 JSON' : 'Download JSON'}</button>
          <button class="btn btn-pri" id="btn-share-90d" type="button">${isZh ? '生成 90 天简报' : 'Create 90-Day Share'}</button>
        </div>
        <p id="share-status" style="margin:10px 0 0;font-size:13px;color:var(--muted)"></p>
      </div>
    </div>
  </section>
</div>`;

  return shell({
    lang,
    title: isZh ? '工作台 — GiveBench' : 'Workbench — GiveBench',
    desc: isZh ? '四页签筹款目标测算、GV01–GV10 检查、5,000 行认捐表格审核与零脚本进度卡工作台。' : 'Four-tab fundraising goal planner, GV01–GV10 checks, 5,000-row donor pledge CSV auditor, and zero-JS progress bar card builder.',
    canonical: `${isZh ? '/zh' : ''}/app`,
    body,
    scripts: ['/src/studio.js'],
  });
}

export function renderPricing(lang) {
  const isZh = lang === 'zh';
  const body = `<div class="wrap">
  <div class="price-card">
    <span class="eyebrow">${isZh ? '一次买断 · 无月费订阅' : 'One-time purchase · No monthly fees'}</span>
    <h1 style="margin:0;font-size:28px">GiveBench Pro</h1>
    <div class="price-val">$${SITE.priceUsd}</div>
    <p style="color:var(--muted);margin:0 0 18px">${isZh ? `叠加优惠码 ${SITE.promoCode} 实付 $${SITE.promoPriceUsd}。` : `Pay $${SITE.promoPriceUsd} with promo code ${SITE.promoCode}.`}</p>
    <ul style="padding-left:20px;margin:0 0 20px;font-size:14px">
      <li>${isZh ? '解锁 5,000 行本地认捐名单与隐私邮箱审查' : 'Unlock 5,000-row local pledge CSV & email leak audits'}</li>
      <li>${isZh ? '导出防公式注入的 UTF-8 BOM 安全 CSV' : 'Export formula-safe UTF-8 BOM audited CSV files'}</li>
      <li>${isZh ? '复制不足 2 KB 零脚本进度卡与 JSON 计划' : 'Copy <2 KB zero-JS goal cards and JSON specs'}</li>
      <li>${isZh ? '生成 90 天可撤回只读筹款简报链接' : 'Create revocable 90-day read-only campaign briefs'}</li>
    </ul>
    <div class="cta-row" style="margin-bottom:0">
      <button class="btn btn-pri" type="button" data-checkout-pro>${isZh ? '立即买断 Pro ($19)' : 'Buy Pro ($19 once)'}</button>
      <button class="btn" type="button" data-google-signin>${isZh ? 'Google 登录' : 'Google sign-in'}</button>
    </div>
  </div>
</div>`;
  return shell({
    lang,
    title: isZh ? '价格 — GiveBench ($19 一次买断)' : 'Pricing — GiveBench ($19 one-time)',
    desc: isZh ? 'GiveBench Pro 仅需 $19 一次买断，无按月订阅费。' : 'GiveBench Pro is $19 one-time with zero monthly recurring fees.',
    canonical: `${isZh ? '/zh' : ''}/pricing`,
    body,
  });
}

export function renderGuidesIndex(lang, guides) {
  const isZh = lang === 'zh';
  const base = isZh ? '/zh' : '';
  const cards = guides.map((g) => `<article class="guide-card">
    <h3><a href="${base}/guides/${g.slug}">${esc(g[lang].title)}</a></h3>
    <p>${esc(g[lang].summary)}</p>
    <a href="${base}/guides/${g.slug}">${isZh ? '查看正文 →' : 'Read guide →'}</a>
  </article>`).join('');
  return shell({
    lang,
    title: isZh ? '筹款规划与认捐表指南 — GiveBench' : 'Fundraising & Pledge Hygiene Guides — GiveBench',
    desc: isZh ? '涵盖手续费全额补齐公式、配捐上限测算、5,000 行认捐 CSV 审核、插件三年成本对比与零脚本进度卡。' : 'Practical guides covering fee gross-up math, matching grants, 5,000-row pledge CSV QA, 3-year plugin costs, and zero-JS progress bars.',
    canonical: `${base}/guides`,
    body: `<div class="wrap"><section class="sec"><h1>${isZh ? '筹款目标与认捐表实操指南' : 'Fundraising & Pledge CSV Guides'}</h1><p class="sub">${isZh ? '五篇双语参考资料，附数据对照表与常见问题解答。' : 'Five bilingual guides with reference tables, citations, and FAQs.'}</p><div class="guide-grid">${cards}</div></section></div>`,
  });
}

export function renderGuide(lang, guide) {
  const isZh = lang === 'zh';
  const base = isZh ? '/zh' : '';
  const d = guide[lang];
  const sectionsHtml = d.sections.map((sec) => {
    const pHtml = (sec.paragraphs || []).map((p) => `<p>${esc(p)}</p>`).join('');
    const tHtml = sec.table ? `<div class="table-wrap" style="margin:14px 0"><table><thead><tr>${sec.table.headers.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${sec.table.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : '';
    return `<h2>${esc(sec.heading)}</h2>${pHtml}${tHtml}`;
  }).join('');
  const faqHtml = (d.faqs || []).map((f) => `<details><summary>${esc(f.q)}</summary><p style="margin:8px 0 0">${esc(f.a)}</p></details>`).join('');
  const citeHtml = (d.citations || []).map((c) => `<li><a href="${esc(c.url)}" target="_blank" rel="noopener noreferrer">${esc(c.label)}</a></li>`).join('');
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Article', headline: d.title, description: d.summary, inLanguage: isZh ? 'zh-CN' : 'en', dateModified: guide.updatedAt || '2026-12-27' },
      { '@type': 'FAQPage', mainEntity: (d.faqs || []).map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
    ],
  };
  const body = `<div class="wrap"><article class="article-wrap">
    <p style="font-size:13px;color:var(--muted);margin:0 0 8px"><a href="${base}/guides">${isZh ? '← 返回指南列表' : '← All guides'}</a> · ${esc(guide.updatedAt || '2026-12-27')}</p>
    <h1>${esc(d.title)}</h1>
    <p style="font-size:16px;color:var(--muted)">${esc(d.summary)}</p>
    ${sectionsHtml}
    <h2>${isZh ? '常见问题' : 'Frequently Asked Questions'}</h2>
    ${faqHtml}
    <h2>${isZh ? '参考资料' : 'Sources & References'}</h2>
    <ul>${citeHtml}</ul>
    <div style="margin-top:24px"><a class="btn btn-pri" href="${base}/app">${isZh ? '在 GiveBench 工作台试算 →' : 'Open GiveBench Workbench →'}</a></div>
  </article></div>`;
  return shell({ lang, title: `${d.title} — GiveBench`, desc: d.summary, canonical: `${base}/guides/${guide.slug}`, body, jsonLd });
}

export function renderLegal(lang, kind) {
  const isZh = lang === 'zh';
  const base = isZh ? '/zh' : '';
  const isPriv = kind === 'privacy';
  const title = isPriv ? (isZh ? '隐私说明' : 'Privacy Policy') : (isZh ? '使用条款' : 'Terms of Service');
  const body = `<div class="wrap"><article class="article-wrap">
    <h1>${title}</h1>
    ${isPriv
      ? `<p>${isZh ? 'GiveBench 的费率反推、配捐计算与认捐表格检查全部在您的浏览器本地内存完成，不向服务器上传认捐 CSV 原文或支持者邮箱。' : 'All fee gross-up math, match modeling, and pledge CSV audits execute in local browser memory. Raw CSV rows and supporter emails are never uploaded.'}</p>
         <p>${isZh ? '仅当您主动登录并点击生成 90 天只读简报时，脱敏摘要字段才会保存至边缘数据库并支持随时撤回。' : 'Only when you sign in and create a 90-day read-only brief are redacted summary fields saved with instant revocation support.'}</p>`
      : `<p>${isZh ? 'GiveBench 为内部筹款规划与表格清理工具，不代收捐款、不托管资金、不开具法定免税收据，也不提供税务或法律意见。' : 'GiveBench is an internal campaign planning and CSV hygiene workbench. It never collects funds, never issues tax-deductible receipts, and does not provide tax or legal advice.'}</p>
         <p>${isZh ? 'Pro 版本为 $19 一次买断，由 WindSeed 统一处理账户与收款。联系邮箱：support@windseed.app。' : 'Pro access is a $19 one-time payment processed via WindSeed. Contact: support@windseed.app.'}</p>`}
  </article></div>`;
  return shell({ lang, title: `${title} — GiveBench`, desc: title, canonical: `${base}/${kind}`, body });
}

export function renderShareView(lang) {
  const isZh = lang === 'zh';
  const body = `<div class="wrap"><article class="article-wrap" id="share-root">
    <h1>${isZh ? '只读筹款测算简报' : 'Read-Only Campaign Brief'}</h1>
    <p id="share-msg" style="color:var(--muted)">${isZh ? '正在读取脱敏摘要…' : 'Loading redacted brief…'}</p>
    <div id="share-data"></div>
  </article></div>
  <script>
  (async () => {
    const t = new URLSearchParams(location.search).get('t') || '';
    const msg = document.getElementById('share-msg');
    const out = document.getElementById('share-data');
    if (!t) { msg.textContent = '${isZh ? '缺少简报令牌。' : 'Missing brief token.'}'; return; }
    const r = await fetch('/api/shares/view?t=' + encodeURIComponent(t));
    if (!r.ok) { msg.textContent = '${isZh ? '简报已撤回或过期。' : 'This brief was revoked or expired.'}'; return; }
    const d = await r.json();
    msg.textContent = d.title + ' · ' + d.teamLabel;
    const pre = document.createElement('pre');
    pre.className = 'gb-href-box';
    pre.textContent = JSON.stringify(d.payload, null, 2);
    out.appendChild(pre);
  })();
  </script>`;
  return shell({ lang, title: isZh ? '只读简报 — GiveBench' : 'Brief — GiveBench', desc: 'Read-only brief', canonical: `${isZh ? '/zh' : ''}/share`, body });
}
