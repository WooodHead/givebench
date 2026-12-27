export default {
  slug: 'ecommerce-checkout-round-up-and-cause-goal-ux-guide',
  updatedAt: '2026-12-27',
  en: {
    title: 'E-Commerce Checkout Round-Up and Cause Goal UX Guide',
    summary: 'Evidence-backed placement patterns, gift tier ladders, accessibility rules, and honest progress messaging for online store cause campaigns.',
    sections: [
      {
        heading: 'Choosing the right placement: product page, cart drawer, or post-purchase',
        paragraphs: [
          'Adding a cause-marketing widget in the wrong part of the checkout flow hurts conversion rates without raising meaningful net funds. Putting an aggressive popup directly on product pages interrupts shoppers comparing sizes or shipping thresholds. By contrast, a quiet optional round-up strip inside the cart drawer or a non-blocking post-purchase prompt reaches buyers who already decided to complete an order, keeping core store revenue healthy while raising steady incremental pledges.',
          'Placement also controls average fee efficiency. When an optional round-up adds directly to the main WooCommerce or Shopify order subtotal, it rides inside one single card capture and incurs only the marginal percentage fee (~2.9%) without triggering a fresh $0.30 fixed charge. Standalone post-purchase donation forms trigger an extra payment authorization, making $1 to $3 micro-gifts far less efficient than bundled cart tiers.',
          'GiveBench models gift tiers, goal thermometers, and pledge hygiene offline inside the browser for planning teams. It never injects checkout widgets into live stores, never processes payments, never holds funds, and never issues tax-deductible receipts. Before running a seasonal promotion, compare cart-drawer conversion impact against a simple 1% of gross sales brand pledge so you know whether shoppers respond better to optional round-ups or automatic store contributions funded from product margin.',
        ],
        table: {
          headers: ['Placement Location', 'Checkout Friction', 'Extra Fixed Fee Risk', 'Typical Opt-In Rate', 'Best Campaign Type'],
          rows: [
            ['Product page callout', 'Low (read-only)', 'Bundled in main cart', 'Passive awareness', '1% of sales brand pledge'],
            ['Cart drawer round-up', 'Low (1 optional click)', 'None (same capture)', '8%–16% of carts', 'Ongoing micro-cause drive'],
            ['Checkout summary toggle', 'Moderate (must be clear)', 'None (same capture)', '5%–11% of orders', 'Seasonal matching weekend'],
            ['Dedicated /give landing page', 'N/A (intentional)', 'Full fixed fee per gift', '22%–38% warm clicks', '$25–$250 tier appeals'],
            ['Post-purchase thank-you', 'Zero cart drop risk', 'New $0.30 fixed fee', '2%–5% of buyers', 'High-trust community bonus'],
          ],
        },
      },
      {
        heading: 'Designing four-tier gift ladders that anchor realistic average gifts',
        paragraphs: [
          'Giving shoppers a blank text box alone depresses both completion rate and average gift size because buyers hesitate over what amount feels appropriate. Offering four crisp preset tiers—such as $25, $50, $100, and $250—plus a single clean custom input removes decision fatigue. Pairing each tier with a concrete, verifiable impact unit (for example, $50 funds two classroom supply kits) outperforms vague slogans as long as the unit cost reflects genuine partner quotes.',
          'Check how tier order affects mobile readability at 390 pixels wide. A 2×2 grid of generously sized buttons (at least 44 pixels tall) prevents accidental mis-taps on phones and keeps the optional fee-cover preview readable without horizontal scrolling. Avoid highlighting the highest tier with pulsing animations or deceptive urgency countdowns; calm visual hierarchy with clear net-vs-gross labels builds durable repeat participation.',
          'When planning a seasonal drive with matching grants, display both the supporter gift amount and the capped matched value side by side—for instance, "$50 gift · $100 combined with 1:1 match while pool lasts." Honesty about remaining match pool dollars avoids frustrating disputes after a sponsor cap closes. Rotate your default highlighted tier gently across audiences rather than pushing the highest button unconditionally: newsletter subscribers respond comfortably to a $50 default, whereas first-time mobile cart shoppers typically pick $10 to $25 round-ups without slowing order completion.',
        ],
        table: {
          headers: ['Tier Label', 'Supporter Gift', 'Exact Gross-Up (2.9%+$0.30)', '1:1 Match Impact', 'Mobile Button Layout'],
          rows: [
            ['Starter', '$25.00', '$26.06', '$50.00 (capped)', 'Row 1 Left (min 44px)'],
            ['Core', '$50.00', '$51.80', '$100.00 (capped)', 'Row 1 Right (default hint)'],
            ['Sponsor', '$100.00', '$103.30', '$200.00 (capped)', 'Row 2 Left'],
            ['Champion', '$250.00', '$257.78', '$500.00 (capped)', 'Row 2 Right'],
          ],
        },
      },
      {
        heading: 'Building honest three-segment goal thermometers',
        paragraphs: [
          'A single monochrome progress bar lumps together very different types of dollars: confirmed settled gifts, pending uncollected pledges, and conditional matching grants. Separating those three sources into distinct flat segments—settled net funds, verified pending pledges, and active matching pool committed—gives teammates and supporters a clearer view of campaign health without inflating certainty.',
          'Always print exact numeric totals, percentage funded, and remaining dollars needed directly beneath the bar using high-contrast text. Never rely on color alone to convey segment meaning; pair each swatch with a crisp legend label and add proper ARIA progressbar attributes (`role="progressbar"`, `aria-valuenow`, `aria-valuemin`, `aria-valuemax`) so screen-reader users receive identical numeric status.',
          'Once a goal reaches 100% of settled net commitments, resist automatically moving the goalposts mid-campaign without explanation. Instead, freeze the original milestone badge and open a clearly labeled stretch objective with its own target budget and closing date. Include a plain-text timestamp below the bar showing the exact date of the latest verified CSV snapshot so readers understand the figure reflects reviewed data rather than unverified live guesses. Transparent milestone pacing builds confidence among repeat customers, regional store managers, and sponsor partners reviewing campaign progress from week to week.',
        ],
        table: {
          headers: ['Bar Segment', 'Counting Rule', 'Contrast / Visual Treatment', 'When to Subtract'],
          rows: [
            ['Settled Net', 'Captured payments minus refunds & fees', 'Solid deep forest fill', 'Chargebacks or cancellations'],
            ['Matched Reserve', 'Signed sponsor pool unlocked so far', 'Muted warm ochre fill', 'If cap date expires unused'],
            ['Pending Pledges', 'Written invoices awaiting settlement', 'Light sage hatched/soft fill', 'Over 30 days uncollected'],
            ['Remaining Gap', 'Goal minus total qualified segments', 'Pale neutral track', 'Updated on verified import'],
          ],
        },
      },
      {
        heading: 'Accessibility and mobile checkout ergonomics at 320 to 390 pixels',
        paragraphs: [
          'More than 60% of e-commerce cause impressions happen on mobile screens between 320 and 390 pixels wide. Heavy third-party fundraising widgets that ship 250 KiB of JavaScript, modal iframes, or fixed floating bottom buttons routinely overlap the store checkout button and lower Core Web Vitals scores (especially Interaction to Next Paint and Cumulative Layout Shift).',
          'Keep any storefront campaign card static and height-reserved so the page never jumps when fonts or progress bars render. Use semantic `<fieldset>` and `<legend>` tags around gift tier options, associate every custom dollar input with a visible `<label>`, enforce a minimum 4.5:1 foreground-to-background contrast ratio on progress labels, and respect `prefers-reduced-motion` by turning off animated bar fills for sensitive visitors.',
          'Test keyboard navigation thoroughly before launching: pressing Tab should move cleanly across tiers, custom amount, optional fee-cover checkbox, and submit action with an unmistakable focus outline. Check screen-reader announcements in both English and Chinese when running bilingual campaigns, verify that currency codes ($ USD, CA$, £ GBP) stay unambiguous next to bare numbers, and ensure dark-mode browser extensions do not render green bar segments invisible against pale card tracks. Small polish checks prevent avoidable abandonment across diverse devices and assistive tools.',
        ],
        table: {
          headers: ['UX / Accessibility Metric', 'Target Budget', 'Common Plugin Pitfall', 'Clean Alternative'],
          rows: [
            ['Embedded card weight', '< 2 KB zero-JS HTML', '200+ KB iframe script', 'Static inline-styled HTML card'],
            ['Tap target height', '>= 44 px', '28 px pill chips', '2×2 grid full-width buttons'],
            ['Text contrast ratio', '>= 4.5:1 WCAG AA', 'Light grey on pale tint', 'Deep ink on off-white track'],
            ['Layout shift (CLS)', '0.000 reserved height', 'Async JS pushes checkout down', 'Fixed block height before paint'],
            ['Keyboard focus ring', 'Visible 2 px outline', 'outline: none without replacement', 'High-contrast accent ring'],
          ],
        },
      },
      {
        heading: 'Writing clear non-tax-advice disclosures on brand cause pages',
        paragraphs: [
          'One frequent compliance blunder by small online brands is writing "Your purchase is tax-deductible!" on a commercial store checkout banner when the store itself is a for-profit LLC rather than a 501(c)(3) charity. Commercial cause-marketing promotions operate differently from direct charitable contributions, and state commercial co-venturer registration rules may apply depending on jurisdiction and wording.',
          'Replace casual tax slogans with factual, plain-language descriptions: state who is raising funds, the exact percentage or dollar commitment per order (and any maximum cap), the campaign start and end dates, and a visible reminder that checkout round-ups processed through a for-profit store are generally not tax-deductible unless processed directly by a qualified nonprofit issuing its own official receipt.',
          'Have legal counsel or your accountant review promotional language before public launch, especially when referencing specific charities by name or logo. GiveBench provides structured planning checklists solely for internal organization and does not supply legal compliance opinions. Documenting the exact campaign operator name, start and end timestamps with UTC offsets, per-order contribution formula, and any maximum donation cap on a single linked policy page protects both customers and brand reputation throughout peak holiday promotions.',
        ],
        table: {
          headers: ['Risky Checkout Wording', 'Why It Causes Trouble', 'Clearer Factual Replacement'],
          rows: [
            ['"Tax-deductible checkout tip!"', 'For-profit stores cannot grant deductions', '"Optional support; verify deductibility with a qualified charity receipt"'],
            ['"100% goes straight to charity"', 'Ignores card & FX processing fees', '"97%+ net after payment fees, or 100% if optional fee-cover is selected"'],
            ['"Every order doubled forever"', 'Omits sponsor pool cap & end date', '"1:1 matched up to $10,000 sponsor cap through December 31"'],
            ['"Official tax receipt emailed"', 'Confuses order confirmation with receipt', '"Internal order summary only; not an official 501(c)(3) tax receipt"'],
          ],
        },
      },
    ],
    faqs: [
      { q: 'Where should a round-up option live so it does not hurt store sales?', a: 'Inside the cart drawer or optional checkout summary line rather than interrupting product pages. Keeping it bundled with the main order also avoids a second fixed payment fee.' },
      { q: 'Why use four preset gift tiers instead of an empty input box?', a: 'Four clear tiers (for example $25, $50, $100, $250) reduce decision friction and anchor realistic amounts while still offering a custom amount field.' },
      { q: 'How can a brand show progress honestly when pledges are still pending?', a: 'Split the progress bar into separate flat segments for settled net funds, capped matching grants, and pending pledges instead of merging uncertain pledges into settled cash.' },
      { q: 'Why avoid heavy third-party popup widgets on mobile?', a: 'Large iframe widgets add layout shift, slow down interaction speed, and often obscure mobile checkout buttons at 320–390 pixels wide.' },
      { q: 'Is a checkout round-up on a for-profit brand store automatically tax-deductible?', a: 'Usually not. Commercial stores should never advertise checkout gifts as tax-deductible unless processed directly through a qualified nonprofit under approved terms and reviewed by a tax advisor.' },
      { q: 'Does GiveBench install widgets onto Shopify or WooCommerce stores?', a: 'No. GiveBench outputs lightweight static HTML cards you can inspect and paste internally for planning or display; it never connects to or modifies live store checkouts.' },
    ],
    citations: [
      { label: 'WCAG 2.2 Contrast and Target Size Standards', url: 'https://www.w3.org/TR/WCAG22/' },
      { label: 'MDN — ARIA progressbar Role', url: 'https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles/progressbar_role' },
      { label: 'web.dev — Interaction to Next Paint (INP)', url: 'https://web.dev/articles/inp' },
      { label: 'web.dev — Cumulative Layout Shift (CLS)', url: 'https://web.dev/articles/cls' },
      { label: 'BBB Wise Giving Alliance — Cause Marketing Guidelines', url: 'https://give.org/' },
      { label: 'National Council of Nonprofits — Cause Marketing', url: 'https://www.councilofnonprofits.org/running-nonprofit/fundraising-and-resource-development/cause-marketing' },
      { label: 'IRS — Charitable Contribution Disclosures', url: 'https://www.irs.gov/charities-non-profits/charitable-organizations/charitable-contributions-quid-pro-quo-contributions' },
      { label: 'Shopify Checkout UX Principles', url: 'https://shopify.dev/docs/apps/build/checkout' },
      { label: 'WooCommerce Cart & Checkout Blocks', url: 'https://woocommerce.com/documentation/woocommerce/getting-started/cart-and-checkout-blocks/' },
      { label: 'MDN — prefers-reduced-motion Media Query', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion' },
      { label: 'Baymard Institute — Checkout Usability Benchmarks', url: 'https://baymard.com/lists/cart-abandonment-rate' },
      { label: 'Federal Trade Commission — Truth in Advertising', url: 'https://www.ftc.gov/news-events/topics/truth-advertising' },
    ],
  },
  zh: {
    title: '电商结账凑整与公益筹款目标交互设计指南',
    summary: '梳理电商公益提示最佳摆放位置、四档金额阶梯设计、三段进度条表达、移动端无障碍规范与如实披露写法。',
    sections: [
      {
        heading: '摆放位置选择：商品页、购物车抽屉还是购后页面',
        paragraphs: [
          '把公益提示放错位置会拉低店铺下单转化，却筹不到多少净资金。在商品详情页弹大窗会打断买家比尺码与算运费。相比之下，在购物车抽屉里放一条低调的可选凑整栏，或在付款后的感谢页温和提醒，只面向已经决定下单的用户，对主营收入干扰最小。',
          '位置还决定了固定手续费效率。如果顺带凑整并入主订单金额一次性扣款，只会产生约 2.9% 的边际比例费用，不会多出一笔 0.30 美元固定费。若在购后跳到独立捐款表单再次扣款，1 到 3 美元的小额捐助就会被固定费用大幅侵蚀。',
          'GiveBench 仅在浏览器中协助团队规划档位、进度条和认捐表卫生检查，不会向线上店铺注入脚本，不处理真实付款，不托管资金，也不签发免税票据。正式上线季节活动前，可对比“购物车自愿凑整”与“品牌按销售额 1% 自动出资”两种方式，选出对主营下单转化影响最小、客户接受度更高的方案。',
        ],
        table: {
          headers: ['摆放位置', '对下单的打扰', '是否多收固定费', '常见勾选率', '适合的活动'],
          rows: [
            ['商品页文字提示', '低（只读说明）', '随主单合并', '被动浏览', '销售额 1% 品牌承诺'],
            ['购物车抽屉凑整', '低（单次可选点击）', '无额外固定费', '8%–16% 购物车', '常态化小额公益'],
            ['结账摘要复选框', '中（需写清金额）', '无额外固定费', '5%–11% 订单', '限时配捐活动周末'],
            ['独立 /give 专题页', '无（主动点击）', '每笔独立固定费', '22%–38% 熟客', '$25–$250 多档募集'],
            ['购后感谢页引导', '零弃单风险', '新产生 $0.30 固定费', '2%–5% 已购用户', '高信任社区加码'],
          ],
        },
      },
      {
        heading: '设计四档金额阶梯减少支持者犹豫',
        paragraphs: [
          '只提供一个空白输入框往往会让支持者犹豫不决，降低完成率与单笔均额。设置四个清晰的预设档位（例如 25、50、100、250 美元）再加一个自定义入口，能明显降低选择成本。每档旁若能配上真实可核实的物资折算说明，效果比空洞口号更扎实。',
          '在 390 像素宽的手机屏幕上，两行两列、高度不低于 44 像素的大按钮可以防止误触，并保证手续费补齐预览不被挤出屏幕。切忌用闪烁动效或虚假倒计时催促大额档位，克制清楚的排版更有利于长期复购与信任。',
          '配合配捐活动时，建议在档位卡上同时注明本金与配捐后总计，并补充“池满即止”，防止活动后期出现预期落差。',
        ],
        table: {
          headers: ['档位名称', '支持者本金', '准确补齐 (2.9%+$0.30)', '1:1 配捐合计', '手机按钮排布'],
          rows: [
            ['入门档', '$25.00', '$26.06', '$50.00（封顶前）', '第一行左侧 (≥44px)'],
            ['主流档', '$50.00', '$51.80', '$100.00（封顶前）', '第一行右侧'],
            ['支持档', '$100.00', '$103.30', '$200.00（封顶前）', '第二行左侧'],
            ['领航档', '$250.00', '$257.78', '$500.00（封顶前）', '第二行右侧'],
          ],
        },
      },
      {
        heading: '用三段式进度条如实区分已到账与待确认金额',
        paragraphs: [
          '一条单色进度条会把已到账现金、尚未收款的口头认捐以及有条件的配捐池混在一起，容易误导团队。把进度条拆分为已结算净额、配捐预留池和待确认认捐三段不同扁平色块，能更真实地反映当前资金状态。',
          '进度条下方必须直接用高对比度文字标明具体金额、完成百分比和剩余缺口，不能仅靠颜色区分含义。同时为读屏器补齐 ARIA progressbar 属性，让所有访客获得完全一致的数字说明。',
          '如果活动提前达成 100% 净目标，不要悄无声息拉高目标值。更妥当的做法是固定第一阶段达成标记，再单独开启一个名称明确的加码阶段。在进度条下方附上“数据核对日期”，让客户、区域店长与赞助方都能看出数字来自已复核记录而非未经证实的即时估计，也有利于积累长期口碑。',
        ],
        table: {
          headers: ['进度分段', '计入规则', '视觉区分', '何时扣减'],
          rows: [
            ['已结算净额', '实收扣除退款与手续费', '深草甸绿实色块', '发生退款或拒付'],
            ['配捐预留池', '已签书面且符合条件的配捐', '暖赭金实色块', '到期未触发部分'],
            ['待确认认捐', '已登记但尚未到账款项', '柔和鼠尾草浅色', '超 30 天未结清'],
            ['剩余目标缺口', '目标减去有效分段合计', '浅中性灰底槽', '每次更新数据时重算'],
          ],
        },
      },
      {
        heading: '320–390 像素手机端的速度与无障碍要点',
        paragraphs: [
          '超过六成电商公益曝光发生在 320 至 390 像素的手机屏幕上。许多第三方筹款插件会加载超过 200 KB 的脚本与弹窗 iframe，不仅拖慢网页交互，还经常遮挡底部结账按钮并拉低核心体验指标。',
          '建议在店铺页面中使用预留高度的静态 HTML 进度卡，避免加载后页面上下跳动。为档位单选加上语义化 fieldset 与 legend 标签，确保文字对比度不低于 4.5:1，并在 CSS 中尊重 prefers-reduced-motion 偏好设置。',
          '上线前务必只用键盘 Tab 键走完选择档位、输入金额、勾选手续费补贴等操作，确认焦点框清晰可见。双语活动还需检查货币前缀（如 $ USD、CA$）是否清楚无歧义，并在深浅背景下分别查看进度条色块对比度，避免细小视觉瑕疵劝退支持者。',
        ],
        table: {
          headers: ['体验与无障碍指标', '目标预算', '常见插件问题', '轻量替代做法'],
          rows: [
            ['嵌入进度卡体积', '< 2 KB 零脚本 HTML', '200+ KB 弹窗脚本', '静态内联样式 HTML 卡'],
            ['点击热区高度', '≥ 44 px', '28 px 小标签', '2×2 宽按钮网格'],
            ['文字对比度', '≥ 4.5:1 (WCAG AA)', '浅灰字压浅底', '深墨字配柔和浅底'],
            ['布局偏移 CLS', '0.000 预留高度', '脚本加载挤下结账钮', '首屏直接占位渲染'],
            ['键盘焦点提示', '清晰 2 px 轮廓线', '隐藏轮廓无替代样式', '高对比强调色焦点框'],
          ],
        },
      },
      {
        heading: '商业店铺公益页面的如实披露写法',
        paragraphs: [
          '不少小型营利电商品牌误在结账条上写“本笔消费可抵税”，但店铺本身并非 501(c)(3) 等免税公益机构。不同地区对商业公益联合促销有明确的信息披露规定，随意使用免税承诺容易带来监管和投诉风险。',
          '把含糊口号改成直白事实说明：写清楚发起主体、每单承诺金额或比例与封顶值、活动起止日期，并提示由营利店铺代收或顺带产生的金额通常不具备抵税资格，除非由合资格非营利组织直接收款并签发正式收据。',
          '正式发布前涉及使用外部机构名称或标志时，请先获得书面许可并由法务或会计师审核文案。GiveBench 仅提供内部整理参考，不构成法律意见。',
        ],
        table: {
          headers: ['有风险的表述', '容易产生的问题', '更稳妥的事实写法'],
          rows: [
            ['“结账捐助可抵税！”', '营利店铺无权承诺抵税', '“可选支持项目；能否抵税请以合资格机构正式票据为准”'],
            ['“100% 全部转交公益”', '忽略刷卡与换汇手续费', '“扣除支付手续费后净额转交，勾选补费时可按 100% 目标核算”'],
            ['“每单永远双倍匹配”', '遗漏上限与到期日期', '“1:1 配捐上限 $10,000，活动截至 12 月 31 日”'],
            ['“已发送正式免税收据”', '混淆订单凭证与税票', '“仅作内部订单记录，非正式 501(c)(3) 免税票据”'],
          ],
        },
      },
    ],
    faqs: [
      { q: '结账凑整放在哪里最不伤销量？', a: '优先放在购物车抽屉或结账摘要的可选行，避免打断商品页；并入主单还能省下二次固定刷卡费。' },
      { q: '为什么预设四档金额比空白输入框好用？', a: '四个清晰档位（如 $25/$50/$100/$250）能减少思考负担，同时保留自定义输入框满足其他需求。' },
      { q: '尚有待到账认捐时进度条怎么画更诚实？', a: '分成已结算净额、配捐预留池和待确认认捐三段扁平色块，避免把未到账金额混同为现金。' },
      { q: '为什么手机端要少用第三方弹窗插件？', a: '重型 iframe 容易引起页面跳动、拖慢点击响应，还会遮挡手机底部的结账按钮。' },
      { q: '营利网店的结账凑整能宣称可抵税吗？', a: '通常不能。应明确标注活动性质与主体，正式抵税须以合资格公益机构按规定开具的票据为准。' },
      { q: 'GiveBench 会直接修改我的线上商店吗？', a: '不会。GiveBench 只输出低于 2 KB 的轻量静态卡片代码供内部参考复制，不连接任何线上店铺后台。' },
    ],
    citations: [
      { label: 'WCAG 2.2 对比度与点击尺寸标准', url: 'https://www.w3.org/TR/WCAG22/' },
      { label: 'MDN ARIA progressbar 角色说明', url: 'https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles/progressbar_role' },
      { label: 'web.dev INP 交互响应指南', url: 'https://web.dev/articles/inp' },
      { label: 'web.dev CLS 布局稳定性指南', url: 'https://web.dev/articles/cls' },
      { label: 'BBB Wise Giving Alliance 官网', url: 'https://give.org/' },
      { label: 'National Council of Nonprofits 联合促销指南', url: 'https://www.councilofnonprofits.org/running-nonprofit/fundraising-and-resource-development/cause-marketing' },
      { label: 'IRS 对价捐赠信息披露说明', url: 'https://www.irs.gov/charities-non-profits/charitable-organizations/charitable-contributions-quid-pro-quo-contributions' },
      { label: 'Shopify 结账体验设计文档', url: 'https://shopify.dev/docs/apps/build/checkout' },
      { label: 'WooCommerce 购物车与结账区块', url: 'https://woocommerce.com/documentation/woocommerce/getting-started/cart-and-checkout-blocks/' },
      { label: 'MDN prefers-reduced-motion 媒体查询', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion' },
      { label: 'Baymard 购物车放弃率基准研究', url: 'https://baymard.com/lists/cart-abandonment-rate' },
      { label: 'FTC 真实广告披露原则', url: 'https://www.ftc.gov/news-events/topics/truth-advertising' },
    ],
  },
};
