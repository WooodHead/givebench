export default {
  slug: 'woocommerce-donation-vs-fundraising-vs-get-donations-3-year-cost-guide',
  updatedAt: '2026-12-27',
  en: {
    title: 'WooCommerce Donation vs Fundraising vs Get Donations: 3-Year Cost Guide',
    summary: 'Side-by-side 36-month total cost comparison of leading recurring donation plugins for single stores, 3-brand groups, and 10-site agencies versus a $19 one-time planning suite.',
    sections: [
      {
        heading: 'How annual store-plugin renewals compound across multi-site teams',
        paragraphs: [
          'Looking only at first-year subscription stickers hides the true total cost of running internal fundraising plans, campaign goal bars, and pledge CSV reviews across multiple storefronts. Verified marketplace listings show WooCommerce Donation priced at $129 per year (72 reviews, 4.1 average rating), WooCommerce Donations & Fundraising at $69 per year, WooCommerce Fundraising at $49 per year (8 reviews, 5.0 average), Zestard Easy Donation at $29 per year (8 reviews, 4.5 average), and Wix Get Donations at $3.49 per month ($41.88 per year, 21 reviews, 3.2 average).',
          'For a single storefront running one annual drive, paying $49 to $129 per year feels manageable. Yet agencies, multi-brand operators, and regional chapters overseeing 10 separate properties quickly watch per-site renewals pile up to $1,256 to $3,870 over 36 months—even when most sites only need goal budgeting math, fee gross-up tables, clean pledge CSV auditing, and a lightweight static progress bar rather than a heavy live payment gateway fork.',
          'GiveBench carries a flat $19 one-time license covering internal planning, fee math, GV01–GV10 checks, local 5,000-row CSV hygiene, and under-2 KB HTML progress cards. It does not replace live checkout payment capture when you actually need on-site donation transactions; use live processors where real funds move, and eliminate redundant annual planning plugin bills where a flat local workbench covers the workflow. Budgeting software tools strictly by operational role keeps annual store overhead lean across quiet off-season months when no active campaign is running.',
        ],
        table: {
          headers: ['Product / Tool', 'Billing Cadence', '1 Site / 1 Year', '1 Site / 3 Years', '3 Sites / 3 Years', '10 Sites / 3 Years'],
          rows: [
            ['Donation for WooCommerce', '$129.00 / yr', '$129.00', '$387.00', '$1,161.00', '$3,870.00'],
            ['Donations & Fundraising (Woo)', '$69.00 / yr', '$69.00', '$207.00', '$621.00', '$2,070.00'],
            ['Fundraising for WooCommerce', '$49.00 / yr', '$49.00', '$147.00', '$441.00', '$1,470.00'],
            ['Get Donations (Wix App)', '$3.49 / mo', '$41.88', '$125.64', '$376.92', '$1,256.40'],
            ['Zestard Easy Donation (Woo)', '$29.00 / yr', '$29.00', '$87.00', '$261.00', '$870.00'],
            ['GiveBench (planning workbench)', '$19.00 once', '$19.00', '$19.00', '$19.00', '$19.00'],
          ],
        },
      },
      {
        heading: 'Separating live payment capture from internal planning and QA',
        paragraphs: [
          'The cleanest way to pick the right stack is splitting fundraising operations into two layers: live money movement versus internal planning and hygiene. Live money movement requires PCI-compliant processors such as Stripe Checkout, PayPal Charity, or your native e-commerce cart extension, where funds legally route to the intended bank account and official receipts issue under the entity name.',
          'Internal planning and QA covers everything before and after a live gift: gross-up fee calculations across card tiers, matching grant pool depletion models, 5,000-row CSV deduplication and formula-injection cleanup, email masking for team briefs, and static progress bar HTML snippets that never bloat mobile pages. Many operators buy expensive recurring plugins solely for campaign progress bars and CSV summaries, paying steep renewal multipliers forever.',
          'By pairing a single lightweight native checkout product or payment link with GiveBench for pre-launch math and CSV QA, 10-site operators can reduce planning software spend by up to $3,851 over 36 months ($3,870 versus $19) without sacrificing live payment compliance. Agencies billing clients on annual retainers also avoid awkward pass-through renewal invoices for plugins that sit idle eleven months out of twelve. Clearer software stacks speed up new campaign onboarding because teammates learn one repeatable browser workbench instead of five conflicting admin dashboards across WooCommerce and Wix.',
        ],
        table: {
          headers: ['Workflow Need', 'Live Payment Plugin Required?', 'GiveBench Role', 'Recommended Pairing'],
          rows: [
            ['Fee gross-up & match cap math', 'No', 'Primary calculator', 'GiveBench solo ($19 once)'],
            ['5,000-row pledge CSV QA & PII mask', 'No', 'Local browser audit', 'GiveBench solo ($19 once)'],
            ['Static <2 KB goal progress bar', 'No', 'HTML snippet generator', 'GiveBench + any CMS'],
            ['Taking live card donations online', 'Yes', 'Pre-launch planner only', 'Stripe / PayPal / native cart'],
            ['Issuing official 501(c)(3) receipts', 'Yes (authorized org)', 'None (disclaimer required)', 'Qualified nonprofit CRM'],
          ],
        },
      },
      {
        heading: 'Reading marketplace review signals before renewing a plugin',
        paragraphs: [
          'Average star ratings tell only half the story on e-commerce app stores. Public review counts and recurring complaint themes reveal why teams abandon donation add-ons after year one: slow script payloads breaking mobile carts, rigid recurring billing settings conflicting with local tax plugins, surprise annual auto-renewals after a single seasonal campaign ends, and clunky CSV exports that still require hours of Excel cleanup.',
          'In the verified digital-product snapshot used to scope GiveBench, WooCommerce Donation carries the largest established footprint (72 reviews at 4.1 stars and estimated $111,456 historical revenue), Fundraising sits at 8 reviews (5.0 stars), Zestard Easy Donation at 8 reviews (4.5 stars), and Wix Get Donations at 21 reviews (3.2 stars)—totaling 109 verified reviews and roughly $119,823 in estimated commercial demand.',
          'That spread signals strong real demand for fundraising workflow tools paired with dissatisfaction around bloat, low ratings on budget Wix embeds, and per-site annual licensing. A crisp browser-first workbench addresses planning, QA, and embed weight in one flat purchase. Before committing to any annual renewal invoice, export your own store usage count from the prior twelve months: if a plugin generated fewer than two active campaigns yet still bills $69 to $129 every year, moving planning and progress display to static assets delivers immediate payback in month one.',
        ],
        table: {
          headers: ['Marketplace Product', 'Platform', 'Listed Price', 'Reviews / Avg Rating', 'Common Evaluation Takeaway'],
          rows: [
            ['Donation', 'WooCommerce', '$129/yr', '72 / 4.1', 'Feature-rich live plugin; pricey across 10 sites'],
            ['Fundraising', 'WooCommerce', '$49/yr', '8 / 5.0', 'Focused campaign add-on; still per-site annual'],
            ['Zestard Easy Donation', 'WooCommerce', '$29/yr', '8 / 4.5', 'Low cost; minimal QA & CSV hygiene features'],
            ['Get Donations', 'Wix', '$3.49/mo', '21 / 3.2', 'Lower rating reflects UX & customization limits'],
            ['Donations & Fundraising', 'WooCommerce', '$69/yr', 'Listed active', 'Mid-tier annual fee for single-store setup'],
          ],
        },
      },
      {
        heading: 'Hidden maintenance costs beyond the plugin license',
        paragraphs: [
          'License fees rarely represent 100% of total ownership cost. WordPress and WooCommerce site owners also shoulder plugin compatibility testing across major PHP and cart-block updates, staging-site QA whenever a theme refreshes, database table cleanup after old campaigns archive, and slower mobile Lighthouse scores caused by unused front-end scripts left active year-round.',
          'Assuming just 1.5 hours of maintenance per store per year at a modest $75/hr operations rate adds $112.50 annually per storefront—or $3,375 across 10 storefronts over 36 months. Even when a plugin costs only $29 per year, engineering upkeep quickly dwarfs the sticker price.',
          'Moving internal budgeting math, pledge cleanup, and static progress bar HTML generation out of WordPress admin into a zero-install browser tool cuts ongoing upgrade chores and keeps production checkout pages lean. Each removed third-party script also lowers the number of database tables queried on cart load, trims cache invalidation events, and shrinks backup archive sizes across managed hosting environments—indirect gains that rarely show up on a vendor pricing page yet compound across multi-store portfolios year after year.',
        ],
        table: {
          headers: ['Hidden Cost Driver', 'Est. Hours / Site / Yr', 'Cost at $75/hr (1 Site / 3 Yr)', 'Cost at $75/hr (10 Sites / 3 Yr)'],
          rows: [
            ['Major CMS / cart compatibility check', '0.75 hr', '$168.75', '$1,687.50'],
            ['CSV column cleanup after export', '1.00 hr', '$225.00', '$2,250.00'],
            ['Mobile checkout layout QA', '0.50 hr', '$112.50', '$1,125.00'],
            ['License & billing renewal admin', '0.25 hr', '$56.25', '$562.50'],
            ['Total indirect upkeep overhead', '2.50 hr', '$562.50', '$5,625.00'],
          ],
        },
      },
      {
        heading: 'Migration checklist: cutting redundant annual renewals cleanly',
        paragraphs: [
          'Before cancelling any legacy recurring store plugin, audit whether it currently processes active recurring supporter pledges. Never deactivate a live billing connector mid-subscription without a documented handoff plan and transparent supporter notice. Instead, distinguish active payment pipes from dormant campaign widgets.',
          'Start by exporting historic pledge CSVs cleanly and running them through GiveBench locally to verify deduplication, refunds, and redacted summary briefs. Replace decorative progress-bar plugins with static under-2 KB HTML cards updated on verified milestones. Finally, archive old test campaigns, check checkout page speed on 390 px mobile devices, and cancel unused staging or seasonal licenses before the next annual invoice date.',
          'GiveBench is a one-time $19 planning suite—never a payment processor, escrow service, or official tax-receipt issuer. Keeping that boundary explicit protects both your team budget and your supporters. Always retain exported historic pledge summaries, matching grant memos, and plugin cancellation confirmation emails together in a single dated archive folder so future team members can trace why each legacy subscription was retired without repeating the evaluation from scratch.',
        ],
        table: {
          headers: ['Migration Step', 'Action Before Cancelling', 'Verification Check'],
          rows: [
            ['1. Audit active billing', 'Confirm zero open recurring donor subscriptions', 'Gateway dashboard shows 0 active legacy mandates'],
            ['2. Export & clean archive', 'Download CSV & run GV01–GV10 local audit', 'Zero formula prefixes; masked team copy stored'],
            ['3. Swap goal card', 'Replace heavy JS widget with static HTML card', 'Card size < 2 KB; mobile CLS remains 0.000'],
            ['4. Remove dead scripts', 'Deactivate unused plugin on live theme', 'Checkout completes cleanly at 390 px viewport'],
            ['5. Cancel auto-renew', 'Turn off renewal before billing anniversary', 'Saved invoice receipt confirming $0 next charge'],
          ],
        },
      },
    ],
    faqs: [
      { q: 'How much can a 10-site team save over 3 years versus Donation for WooCommerce?', a: 'At $129/yr per site, 10 sites cost $3,870 over 36 months. Comparing only internal planning, QA, and static progress bar workflows against a $19 one-time GiveBench license yields up to $3,851 in software savings.' },
      { q: 'Does GiveBench replace WooCommerce or Stripe for live donations?', a: 'No. Use compliant live payment processors to collect money and issue official receipts. GiveBench covers internal goal budgeting, fee gross-up math, CSV hygiene, and static HTML progress cards.' },
      { q: 'Why do marketplace plugins cost more across agency portfolios?', a: 'Most WooCommerce and Wix apps bill per storefront per year or month, multiplying renewal bills linearly as you add seasonal microsites or regional chapters.' },
      { q: 'What is the hidden maintenance cost of extra checkout plugins?', a: 'Theme conflicts, cart-block upgrades, manual CSV reformatting, and mobile speed QA routinely consume 2+ hours per site each year—often exceeding the license fee itself.' },
      { q: 'Is there any recurring fee or seat lock-in with GiveBench?', a: 'No. GiveBench is priced at $19 one-time with no recurring subscription for the core browser planning workbench.' },
      { q: 'Should teams cancel a donation plugin immediately?', a: 'Only after confirming zero active recurring donor billing schedules remain tied to that plugin and after exporting and verifying historic pledge archives.' },
    ],
    citations: [
      { label: 'Donation for WooCommerce — Official Listing', url: 'https://woocommerce.com/products/donation-product-for-woocommerce/' },
      { label: 'Fundraising for WooCommerce — Official Listing', url: 'https://woocommerce.com/products/fundraising-for-woocommerce/' },
      { label: 'Zestard Easy Donation — Official Listing', url: 'https://woocommerce.com/products/zestard-easy-donation/' },
      { label: 'Donations & Fundraising — Official Listing', url: 'https://woocommerce.com/products/donations-and-fundraising/' },
      { label: 'Wix App Market — Get Donations', url: 'https://www.wix.com/app-market/get-donations' },
      { label: 'WooCommerce Licensing & Renewal FAQ', url: 'https://woocommerce.com/documentation/woocommerce/getting-started/licensing-and-subscriptions/' },
      { label: 'Stripe Checkout Payment Links', url: 'https://stripe.com/payments/payment-links' },
      { label: 'PayPal Donate Button Overview', url: 'https://www.paypal.com/us/non-profit/fundraising/fundraising-online' },
      { label: 'WordPress Performance Team Guidelines', url: 'https://make.wordpress.org/performance/' },
      { label: 'IRS — Nonprofit Recordkeeping Essentials', url: 'https://www.irs.gov/charities-non-profits/charitable-organizations/exempt-organizations-required-filings' },
      { label: 'HTTP Archive Web Almanac — Page Weight', url: 'https://almanac.httparchive.org/en/2024/page-weight' },
      { label: 'web.dev — Remove Unused JavaScript', url: 'https://developer.chrome.com/docs/lighthouse/performance/unused-javascript/' },
    ],
  },
  zh: {
    title: 'WooCommerce 与 Wix 筹款插件三年成本对比指南',
    summary: '横向拆解五款常见按年或按月付费筹款插件在单站、三站及十站团队 36 个月里的总花费，并与 $19 一次买断规划工作台对比。',
    sections: [
      {
        heading: '按站续费的插件账单在多站点团队里如何滚大',
        paragraphs: [
          '只看第一年标价很容易忽略长期续费负担。参考商品市场公开列表，WooCommerce Donation 定价为每年 129 美元（72 条评价，4.1 分），Donations & Fundraising 为每年 69 美元，Fundraising 为每年 49 美元（8 条评价，5.0 分），Zestard Easy Donation 为每年 29 美元（8 条评价，4.5 分），Wix Get Donations 为每月 3.49 美元即每年 41.88 美元（21 条评价，3.2 分）。',
          '对于每年只办一场活动的单店，49 至 129 美元尚可接受。但一旦代运营团队或地区分支管理 10 个独立站点，三年续费总额便高达 1,256 至 3,870 美元——即便其中大多数需求只是做目标测算、手续费补齐、认捐表格核查和轻量进度展示。',
          'GiveBench 采用 19 美元一次买断定价，覆盖预算计算、GV01–GV10 风险核查、5,000 行本地表格清洗与低于 2 KB 静态进度卡。需要实际在线收款时仍应使用正规支付网关；把规划核查从按站续费插件里剥离出来，才能省下重复开支，避免在没有活动的淡季月份继续为空置插件付费。',
        ],
        table: {
          headers: ['产品名称', '计费周期', '1 站 / 1 年', '1 站 / 3 年', '3 站 / 3 年', '10 站 / 3 年'],
          rows: [
            ['Donation for WooCommerce', '$129.00 / 年', '$129.00', '$387.00', '$1,161.00', '$3,870.00'],
            ['Donations & Fundraising (Woo)', '$69.00 / 年', '$69.00', '$207.00', '$621.00', '$2,070.00'],
            ['Fundraising for WooCommerce', '$49.00 / 年', '$49.00', '$147.00', '$441.00', '$1,470.00'],
            ['Get Donations (Wix 应用)', '$3.49 / 月', '$41.88', '$125.64', '$376.92', '$1,256.40'],
            ['Zestard Easy Donation (Woo)', '$29.00 / 年', '$29.00', '$87.00', '$261.00', '$870.00'],
            ['GiveBench（规划工作台）', '$19.00 买断', '$19.00', '$19.00', '$19.00', '$19.00'],
          ],
        },
      },
      {
        heading: '把真实收款通道与内部规划核查拆成两层',
        paragraphs: [
          '最清晰的选型思路是把筹款事务分成两层：真实资金收付层与内部规划质检层。真实收款必须依赖 Stripe Checkout、PayPal 公益账户或平台正规结账接口，确保资金直接进入合法账户并由有权机构签发票据。',
          '内部规划质检层则包括刷卡费率反推、配捐池上限测算、5,000 行表格去重与公式注入防护、邮箱脱敏以及不拖慢手机页的静态进度卡。许多团队长期为轻量进度展示和表格清理续缴高额插件年费，性价比极低。',
          '如果用正规支付链接承接真实收款，再用 GiveBench 处理筹备测算与表格核查，管理 10 个站点的团队三年最多可节省约 3,851 美元软件开支（3,870 对比 19 美元）。',
        ],
        table: {
          headers: ['业务需求', '是否必须装收款插件', 'GiveBench 职责', '推荐搭配'],
          rows: [
            ['手续费反推与配捐核算', '否', '主力计算器', '仅用 GiveBench（$19 买断）'],
            ['5,000 行表格清洗与脱敏', '否', '浏览器本地审核', '仅用 GiveBench（$19 买断）'],
            ['低于 2 KB 静态进度卡', '否', '静态代码生成', 'GiveBench + 任意建站平台'],
            ['线上收取真实卡付款', '是', '仅做发起前预算规划', 'Stripe / PayPal / 原生结账'],
            ['签发正式免税票据', '是（合资格机构）', '不涉及（显著免责）', '正规非营利组织系统'],
          ],
        },
      },
      {
        heading: '续费前如何解读市场评分与真实评价',
        paragraphs: [
          '应用市场平均星级只能反映一半事实，评价数量与差评原因更值得细看：脚本过重影响手机结账、周期扣款与税率冲突、单次活动结束后忘记取消导致次年自动扣费，以及导出表格字段混乱仍需手工返工，都是常见槽点。',
          '在本期核查的商品市场数据中，五款相关产品合计拥有 109 条评价、预估商业规模约 119,823 美元，其中头部 WooCommerce 插件占据最高收入，但 Wix 低价嵌入应用评分仅 3.2 分，反映出用户对体验限制与续费性价比的不满。',
          '将预算、表格清洗和轻量展示合并为一次买断的浏览器工具，能避开多余的后台依赖与按站计费成本。',
        ],
        table: {
          headers: ['市场产品', '所属平台', '公开标价', '评价数 / 评分', '核心评估结论'],
          rows: [
            ['Donation', 'WooCommerce', '$129/年', '72 / 4.1', '收款功能全，但 10 站续费昂贵'],
            ['Fundraising', 'WooCommerce', '$49/年', '8 / 5.0', '偏轻量活动，仍需按站按年付费'],
            ['Zestard Easy Donation', 'WooCommerce', '$29/年', '8 / 4.5', '入门便宜，但缺少表格审核与脱敏'],
            ['Get Donations', 'Wix', '$3.49/月', '21 / 3.2', '评分偏低，样式与交互受限'],
            ['Donations & Fundraising', 'WooCommerce', '$69/年', '持续在售', '单店中档年费，多店累加偏高'],
          ],
        },
      },
      {
        heading: '插件标价之外容易忽略的维护开销',
        paragraphs: [
          '插件许可费从来不是全部支出。站点运维人员每年还要花时间做系统与结账区块升级兼容测试、主题改版后的页面排查、历史活动残留清理，以及排查全年挂着的多余脚本对手机加载速度的拖累。',
          '哪怕按每个站点每年仅投入 2.5 小时、人工折算每小时 75 美元计算，10 个站点三年隐性运维成本就高达 5,625 美元，往往超过插件本身的价格。',
          '把计算、认捐审查和静态卡片移到零安装的浏览器工作台里，能明显减轻后台插件负担。少一个长期挂在结账页上的第三方插件，也意味着少一份数据库查询开销、更快的缓存响应与更轻量的站点备份，在多店托管环境里日积月累效果显著。',
        ],
        table: {
          headers: ['隐性维护项', '单站年均耗时', '单站三年 ($75/h)', '10 站三年 ($75/h)'],
          rows: [
            ['系统与结账区块升级测试', '0.75 小时', '$168.75', '$1,687.50'],
            ['导出表格手工清洗整理', '1.00 小时', '$225.00', '$2,250.00'],
            ['手机端结账布局检查', '0.50 小时', '$112.50', '$1,125.00'],
            ['续费审批与发票归档', '0.25 小时', '$56.25', '$562.50'],
            ['合计隐性维护支出', '2.50 小时', '$562.50', '$5,625.00'],
          ],
        },
      },
      {
        heading: '平稳停用冗余续费插件的迁移清单',
        paragraphs: [
          '在取消任何旧筹款插件前，务必先确认是否还挂着仍在扣款的周期性订阅。切忌在未做交代的情况下直接停用活跃扣款通道，而应明确区分在线收款接口与单纯的展示类小组件。',
          '迁移可按五步推进：核查活跃订阅、导出并本地清洗历史表格、用静态进度卡替换重型组件、在 390 像素手机端验证结账畅通、最后在续费日前关闭自动续费并保留取消回执。',
          '请始终牢记 GiveBench 是 19 美元一次买断的内部规划工作台，不收款、不托管资金、不签发免税票据。退订旧插件后记得把历史汇总表、配捐书面确认与取消续费回执一并归档，方便日后交接查阅，避免下一任同事重复评估。',
        ],
        table: {
          headers: ['迁移步骤', '取消前确认动作', '验收标准'],
          rows: [
            ['1. 核查活跃订阅', '检查支付后台是否还有旧周期扣款', '待扣款旧协议数量为 0'],
            ['2. 导出并清洗归档', '下载 CSV 并运行 GV01–GV10 核查', '无公式风险且已生成脱敏副本'],
            ['3. 替换进度卡', '用静态 HTML 卡替代重型脚本', '体积 < 2 KB，手机 CLS 为 0.000'],
            ['4. 移除冗余脚本', '在正式站停用闲置插件', '390 px 结账流程正常完成'],
            ['5. 关闭自动续费', '续费日前取消自动扣款', '留存下次应扣金额为 $0 凭证'],
          ],
        },
      },
    ],
    faqs: [
      { q: '10 站团队三年相比 WooCommerce Donation 最多能省多少？', a: '按每站每年 $129 计，10 站三年共 $3,870；将规划、表格核查与静态卡需求替换为 $19 买断的 GiveBench，最多可省约 $3,851 软件费。' },
      { q: 'GiveBench 能代替 Stripe 或 WooCommerce 收款吗？', a: '不能。真实收款与正式收据仍需正规支付渠道和合资格机构；GiveBench 专注预算测算、表格清洗与静态进度卡。' },
      { q: '为什么多站点代运营账单涨得特别快？', a: '大部分插件按单店按年或按月收费，多开地区站或活动微站时费用会成倍累加。' },
      { q: '除了插件许可费还有什么隐性支出？', a: '升级兼容测试、导表返工、手机速度排查与续费管理每年都会消耗数小时运维精力，常常高过软件本身。' },
      { q: 'GiveBench 后续会按月自动扣费吗？', a: '不会。GiveBench 当前为 $19 一次买断，没有针对核心浏览器工作台的按月订阅费。' },
      { q: '旧筹款插件能立刻卸载吗？', a: '必须先确认没有正在扣款的旧周期订阅，并完成历史认捐表导出核查后再停用。' },
    ],
    citations: [
      { label: 'Donation for WooCommerce 商品页', url: 'https://woocommerce.com/products/donation-product-for-woocommerce/' },
      { label: 'Fundraising for WooCommerce 商品页', url: 'https://woocommerce.com/products/fundraising-for-woocommerce/' },
      { label: 'Zestard Easy Donation 商品页', url: 'https://woocommerce.com/products/zestard-easy-donation/' },
      { label: 'Donations & Fundraising 商品页', url: 'https://woocommerce.com/products/donations-and-fundraising/' },
      { label: 'Wix Get Donations 应用页', url: 'https://www.wix.com/app-market/get-donations' },
      { label: 'WooCommerce 许可与续费说明', url: 'https://woocommerce.com/documentation/woocommerce/getting-started/licensing-and-subscriptions/' },
      { label: 'Stripe Payment Links 简介', url: 'https://stripe.com/payments/payment-links' },
      { label: 'PayPal 公益在线募集页面', url: 'https://www.paypal.com/us/non-profit/fundraising/fundraising-online' },
      { label: 'WordPress 性能优化团队指南', url: 'https://make.wordpress.org/performance/' },
      { label: 'IRS 非营利组织归档说明', url: 'https://www.irs.gov/charities-non-profits/charitable-organizations/exempt-organizations-required-filings' },
      { label: 'HTTP Archive 页面体积基准报告', url: 'https://almanac.httparchive.org/en/2024/page-weight' },
      { label: 'web.dev 移除未使用 JS 指南', url: 'https://developer.chrome.com/docs/lighthouse/performance/unused-javascript/' },
    ],
  },
};
