export default {
  slug: 'zero-js-html-fundraising-progress-bar-card-under-2kb-guide',
  updatedAt: '2026-12-27',
  en: {
    title: 'Zero-JS HTML Fundraising Progress Bar Card Under 2 KB Guide',
    summary: 'How to craft accessible, email- and CMS-friendly fundraising thermometer cards under 2,048 bytes with zero JavaScript, safe escaping, and predictable layout.',
    sections: [
      {
        heading: 'Why zero-JavaScript HTML cards outperform iframe fundraising widgets',
        paragraphs: [
          'Storefronts and community blogs commonly embed third-party fundraising thermometers via `<script>` tags or external iframes. Every external embed pulls down extra DNS lookups, font requests, analytics cookies, and 80 to 250 KiB of runtime JavaScript—slowing checkout pages, raising privacy compliance questions, and breaking gracefully inside email newsletters where scripts are blocked altogether.',
          'A static, self-contained HTML progress card under 2,048 bytes solves all four problems at once. With inline CSS layout properties, simple rounded flex bars, and crisp WCAG-compliant typography, the card paints in the very first HTML byte packet, adds zero bytes of JavaScript, passes strict Content Security Policy rules (`script-src self`), and drops cleanly into Shopify Custom Liquid sections, WordPress Custom HTML blocks, Notion embeds, or HTML email templates.',
          'GiveBench generates these static cards strictly for internal goal display and planning milestones. Remember that the card reflects manual verified snapshots—not a live bank feed—and always carries a compact non-collector disclaimer noting that it never processes donations or issues tax-deductible receipts. For seasonal microsites, partner blogs, and sponsor newsletters that forbid third-party scripts, a pure HTML snapshot card works reliably on day one with zero cookie consent banner changes.',
        ],
        table: {
          headers: ['Embed Approach', 'Payload Size', 'JS Runtime Needed', 'Works in Email?', 'CLS Risk'],
          rows: [
            ['External JS widget iframe', '120–260 KiB', 'Yes (heavy)', 'No (stripped)', 'High (async height)'],
            ['SVG chart from CDN', '18–45 KiB', 'Often yes', 'Spotty support', 'Medium'],
            ['PNG screenshot banner', '35–120 KiB', 'No', 'Yes (needs alt)', 'Low if width set'],
            ['Zero-JS inline HTML card', '0.8–1.8 KiB', 'Zero bytes', 'Yes (graceful)', 'Zero (reserved)'],
          ],
        },
      },
      {
        heading: 'Staying comfortably under the 2,048-byte budget',
        paragraphs: [
          'Uncompressed HTML cards balloon quickly when teams repeat verbose CSS properties, copy Google Fonts `<link>` tags, or embed base64 SVG icons inside the snippet. Keeping total UTF-8 byte length below 2,048 bytes (and typically around 750 to 1,200 bytes) requires disciplined engineering: use system sans-serif stacks, concise hex colors (`#fff`, `#13221d`, `#1b5e47`, `#ca8a04`), single-line minified attribute values, and zero duplicate wrapper divs.',
          'Measure real UTF-8 byte size using `new TextEncoder().encode(html).length` rather than `.length` because multi-byte Chinese characters or currency symbols take 3 bytes each in UTF-8. Checking UTF-8 bytes directly inside GiveBench Tab 4 guarantees no surprises when pasting snippets into CMS blocks with strict character limits.',
          'Always reserve explicit padding and `box-sizing:border-box` inside the outermost inline style so the card never overflows narrow 320-pixel mobile sidebars or triggers horizontal scrollbars inside host pages. Prefer short `font-family:inherit` declarations so the card matches surrounding headings on Shopify Dawn, WooCommerce Storefront, Webflow, or Notion without pulling a single extra webfont byte. Testing rendered width at both 320 pixels and 1,440 pixels confirms that dollar figures wrap gracefully instead of clipping past the right edge of the container.',
        ],
        table: {
          headers: ['Card Component', 'Typical Byte Share', 'Optimization Technique'],
          rows: [
            ['Outer container & font stack', '160–220 B', 'Inherit host font or short system-ui fallback'],
            ['Title, goal & net figures', '140–210 B', 'Plain UTF-8 digits; concise milestone label'],
            ['Three-segment flex track', '180–260 B', 'Percentage widths on plain span/div elements'],
            ['Legend & ARIA progressbar', '130–200 B', 'Single role=progressbar + compact inline legend'],
            ['Non-receipt disclaimer line', '90–140 B', 'One clear sentence in 12px muted ink'],
            ['Total snippet size', '700–1,030 B', 'Well under 2,048-byte zero-JS ceiling'],
          ],
        },
      },
      {
        heading: 'Escaping untrusted labels to prevent XSS inside CMS HTML blocks',
        paragraphs: [
          'Any generator that injects user-typed campaign titles, sponsor names, or footnote links into raw HTML strings must escape five critical characters: `&`, `<`, `>`, `"`, and single quotes. Skipping escaping allows an accidental angle bracket—or a malicious pasted title—to break surrounding storefront layout or execute unauthorized markup when pasted into a Shopify or WordPress editor.',
          'If a card includes an optional "Learn more" link URL, strictly validate the protocol scheme against `https://` or relative root paths and reject `javascript:`, `data:`, or `vbscript:` links before rendering the `href`. Likewise, clamp every numeric bar percentage to `[0, 100]` using `Math.max(0, Math.min(100, pct))` so corrupted spreadsheet rows can never emit `width: 450%` and burst out of the card track.',
          'GiveBench runs all escaping, URL checks, and width clamping automatically inside the card builder before updating the copy box. Before pasting any customized HTML snippet into a production CMS block, double-check that surrounding editor themes do not apply aggressive global CSS resets (for example, `div { margin: 20px }` or forced dark-mode overrides) that break spacing. Previewing inside an incognito desktop tab and a real mobile browser takes thirty seconds and catches layout surprises early.',
        ],
        table: {
          headers: ['Input Risk', 'Unescaped Failure', 'Safe Escaping Rule'],
          rows: [
            ['Campaign title contains < > & "', 'Breaks layout or injects tag', 'HTML entity encode &amp; &lt; &gt; &quot; &#39;'],
            ['Sponsor link uses javascript:', 'Security vulnerability on click', 'Allow https:// URLs only'],
            ['Negative or >100% progress', 'Track overflows or disappears', 'Clamp settled + match sum to [0, 100]'],
            ['Long unbreakable SKU/URL word', '320px phone horizontal overflow', 'Apply overflow-wrap:anywhere on titles'],
          ],
        },
      },
      {
        heading: 'Semantic ARIA attributes and email client fallback behavior',
        paragraphs: [
          'Even in under 1.2 KiB of HTML, a progress card should remain fully accessible to screen-reader visitors and older email clients. Wrap the horizontal bar track with `role="progressbar"`, `aria-valuemin="0"`, `aria-valuemax="100"`, `aria-valuenow` rounded to the nearest integer, and an `aria-label` summarizing settled amount, goal, and match pool status in plain English or Chinese.',
          'Email clients like Outlook desktop strip modern CSS flexbox properties, so if you paste a snippet directly into newsletter campaigns, favor simple nested block widths or single inline percentage table cells for cross-client stability. Web CMS platforms (Shopify, WooCommerce, Webflow, Framer, Ghost, Squarespace) all render modern CSS flex widths reliably with zero quirks.',
          'Verify color contrast ratios across all three bar labels against their background (`#13221d` dark pine on `#f4f7f4` alabaster exceeds 14:1 contrast, and `#1b5e47` meadow forest exceeds 6.8:1), ensuring comfortable readability for low-vision visitors and dim mobile screens. Pairing distinct bar hues with crisp textual labels ("Settled", "Matched", "Pending") guarantees comprehension for color-blind supporters as well. When printing campaign handouts or quarterly board summaries, verify that inline background colors carry explicit hex values so static PDF exports retain legible visual bars.',
        ],
        table: {
          headers: ['Target Surface', 'Best Bar Technique', 'Expected Rendering'],
          rows: [
            ['Shopify / WooCommerce / Webflow', 'Inline display:flex + % width', 'Crisp rounded three-segment bar'],
            ['Notion / Ghost / Squarespace', 'Inline block + % width', 'Exact width match, zero JS'],
            ['Apple Mail / Gmail web', 'Table cell width="64%"', 'Stable across dark/light themes'],
            ['Screen readers (VoiceOver/NVDA)', 'role=progressbar + aria-label', 'Reads exact percentage & goal'],
          ],
        },
      },
      {
        heading: 'Simple snapshot update workflow without live API keys',
        paragraphs: [
          'Teams often ask why they should update a static card manually after verifying pledges instead of hooking it up to an automated webhook. Live webhooks sound convenient until a test charge, refunded bulk order, or unverified match pledge publishes an inflated dollar number to 50,000 homepage visitors before finance spots it.',
          'A calm manual snapshot cadence works better for most small-brand and seasonal drives: verify settled totals once per business day (or after milestone jumps) using the local GiveBench CSV audit, paste the fresh under-2 KB HTML snippet with an explicit "Updated YYYY-MM-DD" timestamp, and store each archived snippet in your round notes. Visitors appreciate accurate reviewed figures with timestamps far more than glitchy flickering counters.',
          'Remember to remove or replace the card gracefully once the campaign closes, keeping the final verified net snapshot and date visible rather than leaving an active call-to-action pointing to an expired form. Archiving every dated HTML snapshot text block inside your campaign repository also provides a clear historical audit trail showing how progress advanced week by week from opening day through final close, without requiring database access or external reporting tools months later.',
        ],
        table: {
          headers: ['Campaign Phase', 'Suggested Update Cadence', 'Timestamp Label Example'],
          rows: [
            ['Pre-launch teaser', 'Once on publish', 'Goal opens Jan 10 · Matched pool capped'],
            ['Active launch week', 'Once daily after CSV check', 'Verified snapshot · Updated 2026-12-27'],
            ['Steady mid-campaign', '2–3 times per week', 'Net after est. fees · Updated 2026-12-30'],
            ['Final 48 hours', 'Morning & evening verified', 'Closing soon · Updated 2026-12-31 18:00 UTC'],
            ['Closed archive', 'Final audited figure frozen', 'Campaign closed · Final planning summary'],
          ],
        },
      },
    ],
    faqs: [
      { q: 'Why keep the embeddable progress card under 2 KB?', a: 'A snippet under 2,048 bytes loads instantaneously inside the main HTML document, passes strict CMS length limits, and adds zero JavaScript overhead to mobile checkouts.' },
      { q: 'How is UTF-8 byte length different from JavaScript string length?', a: 'ASCII characters take 1 byte, while Chinese characters or special currency glyphs take 3–4 bytes in UTF-8. Measure with TextEncoder().encode(html).length for accurate limits.' },
      { q: 'Does the HTML card update automatically from my bank account?', a: 'No. It displays verified static snapshots that you paste after running a local CSV review, eliminating accidental live display of test charges or unverified refunds.' },
      { q: 'How does the card prevent broken layouts if a campaign title has quotes or brackets?', a: 'GiveBench HTML-escapes &, <, >, quotes, and apostrophes automatically, validates optional URLs to https:// only, and clamps widths between 0% and 100%.' },
      { q: 'Is the card accessible to screen readers?', a: 'Yes. It includes role="progressbar", aria-valuemin, aria-valuemax, aria-valuenow, and a clear text summary label with high contrast.' },
      { q: 'Can this card replace an official donation receipt page?', a: 'No. It is strictly an internal progress summary card and includes a concise reminder that it does not collect funds or issue tax receipts.' },
    ],
    citations: [
      { label: 'MDN — TextEncoder UTF-8 Byte Length', url: 'https://developer.mozilla.org/en-US/docs/Web/API/TextEncoder' },
      { label: 'OWASP — Cross-Site Scripting Prevention Cheat Sheet', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html' },
      { label: 'MDN — Content Security Policy (CSP)', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP' },
      { label: 'MDN — ARIA progressbar Accessibility', url: 'https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles/progressbar_role' },
      { label: 'W3C Web Accessibility Color Contrast Checker', url: 'https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum.html' },
      { label: 'Can I Email — CSS Support Reference', url: 'https://www.caniemail.com/' },
      { label: 'Shopify Custom Liquid Section Docs', url: 'https://shopify.dev/docs/storefronts/themes/architecture/sections/section-schema' },
      { label: 'WordPress Custom HTML Block Docs', url: 'https://wordpress.org/documentation/article/custom-html-block/' },
      { label: 'web.dev — Largest Contentful Paint Optimization', url: 'https://web.dev/articles/lcp' },
      { label: 'WHATWG HTML Living Standard', url: 'https://html.spec.whatwg.org/' },
      { label: 'Cloudflare Web Performance Fundamentals', url: 'https://www.cloudflare.com/learning/performance/why-site-speed-matters/' },
      { label: 'HTTP Archive — Third-Party Script Impact', url: 'https://almanac.httparchive.org/en/2024/third-parties' },
    ],
  },
  zh: {
    title: '低于 2 KB 的零脚本 HTML 筹款进度卡开发指南',
    summary: '讲解如何打造无需 JavaScript、可安全嵌入商城与邮件、小于 2,048 字节且兼顾无障碍与转义防护的静态进度卡。',
    sections: [
      {
        heading: '为什么零脚本静态卡片优于第三方 iframe 组件',
        paragraphs: [
          '不少商店和博客习惯用第三方 `<script>` 或外部 iframe 来挂筹款温度计。每个外部组件都会拉取额外的域名解析、字体文件以及 80 至 250 KB 的运行脚本，拖慢移动端结账页、引发隐私顾虑，而且在屏蔽脚本的电子邮件里几乎完全无法显示。',
          '一张小于 2,048 字节的纯 HTML 静态进度卡能一次解决全部痛点。它使用内联 CSS 与简洁弹性色块，随页面首包瞬间渲染，零字节 JavaScript，兼容严格的内容安全策略，可直接放进 Shopify、WordPress 自定义 HTML 区块、Notion 或邮件简报。',
          'GiveBench 生成的进度卡仅用于内部进展展示与核对快照，并非实时银行接口，同时附带简短免责声明，写明不收取资金也不签发免税票据。',
        ],
        table: {
          headers: ['嵌入方式', '资源体积', '是否需要 JS', '邮件可用性', '页面跳动风险'],
          rows: [
            ['外部 JS / iframe 组件', '120–260 KB', '是（较重）', '不可用（会被过滤）', '高（异步撑高）'],
            ['CDN SVG 图表', '18–45 KB', '经常需要', '兼容性差', '中'],
            ['静态截图横幅', '35–120 KB', '否', '可用（需 alt）', '低（设宽高时）'],
            ['零脚本内联 HTML 卡', '0.8–1.8 KB', '零字节', '可用（兼容稳妥）', '零（首屏占位）'],
          ],
        },
      },
      {
        heading: '把卡片体积稳稳控制在 2,048 字节以内',
        paragraphs: [
          '一旦加上多余的外部字体链接、重复样式属性或冗长内嵌 SVG，HTML 片段很快会膨胀。把 UTF-8 字节数压到 750 至 1,200 字节之间，关键在于克制：沿用系统无衬线字体栈、简短十六进制色值、紧凑的单行内联样式，去掉多余包裹层。',
          '衡量真实体积请使用 `TextEncoder().encode(html).length` 而非字符长度 `.length`，因为中文字符与部分货币符号在 UTF-8 中各占 3 字节。GiveBench 工作台第四页会实时统计准确的 UTF-8 字节数，方便粘贴前心里有底。',
          '外层容器统一加上 `box-sizing:border-box` 与弹性换行，确保嵌入 320 像素窄手机边栏也不会撑出横向滚动条。',
        ],
        table: {
          headers: ['卡片组成部分', '常见字节占比', '精简技巧'],
          rows: [
            ['外框与字体栈', '160–220 B', '继承页面字体或短系统字体回退'],
            ['标题与目标数字', '140–210 B', '纯 UTF-8 数字，文字简练'],
            ['三段弹性进度条', '180–260 B', '纯 div 百分比宽度拼接'],
            ['图例与 ARIA 属性', '130–200 B', '单层 progressbar 加紧凑图例'],
            ['非收据免责说明', '90–140 B', '一句清晰的 12px 辅助说明'],
            ['总计体积', '700–1,030 B', '远低于 2,048 字节上限'],
          ],
        },
      },
      {
        heading: '做好 HTML 转义防止商店后台样式崩坏或注入风险',
        paragraphs: [
          '任何把用户输入的活动标题、赞助方名称或链接拼入 HTML 的生成器，都必须严格转义 `&`、`<`、`>`、双引号与单引号五个字符。漏掉转义时，标题里哪怕出现一个普通尖括号，就可能破坏整页排版，甚至在粘贴到建站编辑器时带来脚本风险。',
          '若卡片带有“查看详情”链接，须仅放行 `https://` 或站内相对路径，坚决拒绝 `javascript:` 与 `data:` 协议。同时把每一段进度条宽度限制在 0% 到 100% 之间，防止异常表格数字画出溢出外框的 450% 长条。',
          'GiveBench 在生成复制代码前会自动完成全部转义、协议检查与区间截断。',
        ],
        table: {
          headers: ['输入风险', '未转义后果', '安全转义规则'],
          rows: [
            ['标题含 < > & 引号', '破坏布局或注入标签', '转义为 &amp; &lt; &gt; &quot; &#39;'],
            ['链接使用 javascript:', '点击触发安全漏洞', '仅允许 https:// 协议链接'],
            ['负值或超 100% 进度', '色块溢出或消失', '合计宽度严格限制在 [0, 100]'],
            ['超长不断行字符', '320px 手机横向溢出', '标题设置 overflow-wrap:anywhere'],
          ],
        },
      },
      {
        heading: '语义化无障碍属性与邮件客户端兼容写法',
        paragraphs: [
          '即使只有 1 KB 左右，进度卡也应照顾读屏器访客。给进度条外层加上 `role="progressbar"`、`aria-valuemin="0"`、`aria-valuemax="100"`、取整后的 `aria-valuenow` 以及一段写清已到账与目标金额的 `aria-label`。',
          '旧版桌面端邮件客户端会过滤部分 CSS flex 属性，若计划放进群发邮件里，可使用简洁百分比表格单元格保证稳定展示；而在 Shopify、WooCommerce、Webflow 等现代网页后台里，内联 flex 宽度表现一致。',
          '同时确保文字与底色保持足够对比度（例如深松林绿 `#13221d` 配浅底 `#f4f7f4` 对比度超 14:1，草甸绿 `#1b5e47` 超 6.8:1），弱光环境下也清晰易读。同时在色块下方附上“已结算、配捐池、待确认”文字图例，让色觉差异访客与打印纸质简报的读者同样一眼看清。',
        ],
        table: {
          headers: ['展示环境', '推荐进度条写法', '呈现效果'],
          rows: [
            ['Shopify / WooCommerce / Webflow', '内联 display:flex + 百分比', '圆角清晰三段色块'],
            ['Notion / Ghost / Squarespace', '内联块 + 百分比宽度', '精准还原且零脚本'],
            ['Apple Mail / Gmail 网页版', '表格单元 width="64%"', '深浅主题均稳定'],
            ['读屏器 (VoiceOver / NVDA)', 'role=progressbar + aria-label', '准确播报完成率与目标'],
          ],
        },
      },
      {
        heading: '不用实时密钥的稳妥快照更新节奏',
        paragraphs: [
          '很多人会问为什么不干脆连上实时回调自动刷新卡片。自动化听起来省事，但一旦出现测试单、大额退款或尚未确认的配捐承诺，未经核实的虚高数字就会直接展示给首页访客，反而带来解释麻烦。',
          '更踏实的做法是采用人工核对快照：在活动高峰期每天用 GiveBench 完成一次本地表格核查，复制新版低于 2 KB 的 HTML 片段并标注“更新于 YYYY-MM-DD”。带核查日期的真实数字远比闪烁跳动的实时计数器更让人放心。',
          '活动结束后保留最终核实的结算快照与日期，移除不再有效的报名入口即可。',
        ],
        table: {
          headers: ['活动阶段', '推荐更新频率', '日期标注示例'],
          rows: [
            ['预告筹备期', '发布时一次', '1 月 10 日开启 · 配捐池有上限'],
            ['上线首周', '每日核查表格后更新', '已核对快照 · 更新于 2026-12-27'],
            ['平稳中期', '每周更新 2–3 次', '预计扣费后净额 · 更新于 2026-12-30'],
            ['最后 48 小时', '早晚各核对一次', '即将截止 · 2026-12-31 18:00 UTC'],
            ['结束归档', '冻结最终核实数字', '已结束 · 最终规划汇总'],
          ],
        },
      },
    ],
    faqs: [
      { q: '为什么要把进度卡压在 2 KB 以内？', a: '低于 2,048 字节的 HTML 随首屏瞬间展示，满足各类后台字数限制，也不给手机结账页增加任何脚本负担。' },
      { q: 'UTF-8 字节数和字符个数有什么区别？', a: '英文字母占 1 字节，中文和特殊符号占 3 至 4 字节，需使用 TextEncoder 准确计算。' },
      { q: '静态卡片会自动连银行账户更新吗？', a: '不会。它展示经人工核查的静态快照，能防止测试单或退款异常直接暴露给公开访客。' },
      { q: '标题里带引号或尖括号会撑坏页面吗？', a: '不会。GiveBench 会自动转义五类敏感字符，校验 https:// 协议并把色块宽度控制在 0%–100%。' },
      { q: '读屏器能正常播报进度吗？', a: '可以。卡片内置 role="progressbar"、取值范围与清晰摘要标签，对比度满足无障碍规范。' },
      { q: '这张卡能替代正式捐款收据页吗？', a: '不能。它只作内部进度摘要展示，并自带不收款、不开具免税票据的简短提示。' },
    ],
    citations: [
      { label: 'MDN TextEncoder UTF-8 字节计算', url: 'https://developer.mozilla.org/en-US/docs/Web/API/TextEncoder' },
      { label: 'OWASP 跨站脚本防护速查表', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html' },
      { label: 'MDN 内容安全策略说明', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP' },
      { label: 'MDN ARIA progressbar 无障碍指南', url: 'https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles/progressbar_role' },
      { label: 'W3C 颜色对比度理解文档', url: 'https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum.html' },
      { label: 'Can I Email 邮件 CSS 兼容性库', url: 'https://www.caniemail.com/' },
      { label: 'Shopify Custom Liquid 区块文档', url: 'https://shopify.dev/docs/storefronts/themes/architecture/sections/section-schema' },
      { label: 'WordPress 自定义 HTML 区块文档', url: 'https://wordpress.org/documentation/article/custom-html-block/' },
      { label: 'web.dev LCP 加载优化指南', url: 'https://web.dev/articles/lcp' },
      { label: 'WHATWG HTML 现行标准', url: 'https://html.spec.whatwg.org/' },
      { label: 'Cloudflare 网站性能基础教程', url: 'https://www.cloudflare.com/learning/performance/why-site-speed-matters/' },
      { label: 'HTTP Archive 第三方脚本影响报告', url: 'https://almanac.httparchive.org/en/2024/third-parties' },
    ],
  },
};
