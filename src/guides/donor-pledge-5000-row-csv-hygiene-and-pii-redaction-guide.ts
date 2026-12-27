export default {
  slug: 'donor-pledge-5000-row-csv-hygiene-and-pii-redaction-guide',
  updatedAt: '2026-12-27',
  en: {
    title: 'Donor Pledge 5,000-Row CSV Hygiene and PII Redaction Guide',
    summary: 'Browser-local audit checks for duplicate pledge IDs, negative amounts, spreadsheet formula injection, tax-receipt wording risks, and email redaction.',
    sections: [
      {
        heading: 'Why exporting raw pledge CSVs creates spreadsheet and privacy risks',
        paragraphs: [
          'Every fundraising drive eventually produces spreadsheets exported from WooCommerce orders, Wix forms, corporate pledge drives, and manual event sign-in sheets. When teams merge those CSV files into a single campaign workbook, silent errors slip in quickly: duplicated pledge IDs inflate reported progress totals, reversed refunds remain positive, missing currency codes blend CAD and USD amounts as if identical, and supporter email addresses travel around internal Slack threads unnecessarily.',
          'Formula injection (also known as CSV injection) is an equally overlooked threat. If a donor fills out a public pledge dedication note starting with =, +, -, or @, opening the raw export in Microsoft Excel or Google Sheets can trigger unexpected cell evaluation or external hyperlink calls. Neutralizing leading formula characters before any coordinator opens the file removes an entire class of spreadsheet accidents without changing legitimate donation figures.',
          'GiveBench runs its entire 5,000-row CSV audit locally inside the browser tab using client-side JavaScript so raw pledge spreadsheets never upload to remote servers. It serves strictly as an internal data hygiene workbench and never collects live donations, never holds funds, never issues 501(c)(3) tax-deductible receipts, and never gives tax or legal advice. Even when preparing anonymized summaries for a quarterly update, verifying row counts before and after every cleanup pass catches accidental blank rows or truncated spreadsheet pastes immediately.',
        ],
        table: {
          headers: ['Failure Class', 'Typical Root Cause', 'Symptom in Progress Bar', 'Rule Check / Action'],
          rows: [
            ['Duplicate pledge ID', 'Merged overlapping date exports', 'Totals overstated by 4%–12%', 'Deduplicate by normalized pledge_id'],
            ['Negative or zero gift', 'Refund or test record left active', 'Distorts average gift metrics', 'Flag amount <= 0 for manual review'],
            ['Formula injection prefix', 'Note starts with = + - or @', 'Excel executes cell expression', 'Prefix output with safe apostrophe'],
            ['Raw email exposure', 'Full contact lists shared internally', 'Unnecessary PII leakage risk', 'Mask local-part before sharing briefs'],
            ['Missing currency / mixed ISO', 'Multi-region store checkout logs', 'GBP/CAD summed with USD', 'Require explicit 3-letter currency code'],
          ],
        },
      },
      {
        heading: 'Mapping consistent column schemas across WooCommerce, Wix, and manual logs',
        paragraphs: [
          'Most export plugins use incompatible column names: WooCommerce uses order_id, order_total, and billing_email; Wix Get Donations uses Submission ID, Contribution, and Email; Google Forms or manual sheets often label amounts simply Gift or Pledge. Standardizing columns before running arithmetic prevents silent column shifts where a zip code accidentally parses as a dollar amount or a thank-you note overwrites a status field.',
          'A clean minimal pledge table needs only eight deterministic fields: pledge_id, campaign_code, gift_amount, currency, fee_covered (true/false), match_ratio, status (pledged, settled, refunded, test), and contact_masked or optional donor_note. Any street address, phone number, or full payment reference should be stripped immediately before circulating planning summaries to marketing or design teammates.',
          'Keep raw RFC 4180 quoting rules intact when saving cleaned CSVs: wrap fields containing commas, quotes, or newlines inside double quotes, escape embedded double quotes by doubling them, and enforce UTF-8 encoding without unexpected locale decimal commas replacing decimal points. When importing donor notes typed on mobile keyboards, strip stray carriage returns and byte-order marks (BOM) from the first header cell so pledge_id parses identically across macOS, Windows, and Linux spreadsheet tools.',
        ],
        table: {
          headers: ['Canonical Field', 'WooCommerce Equivalent', 'Wix Equivalent', 'Accepted Format', 'Required for Totals'],
          rows: [
            ['pledge_id', 'order_id', 'submission_id', 'Alphanumeric unique key', 'Yes (dedupe)'],
            ['amount', 'line_total', 'donation_amount', 'Decimal USD/CAD > 0', 'Yes'],
            ['currency', 'order_currency', 'currency_code', 'ISO 4217 3 letters', 'Yes'],
            ['fee_covered', 'fee_offset_flag', 'cover_fees', 'yes/no/true/false', 'Optional (defaults no)'],
            ['status', 'order_status', 'payment_status', 'settled/pledged/refunded/test', 'Yes'],
            ['email', 'billing_email', 'email', 'Masked before brief export', 'Optional (redacted)'],
          ],
        },
      },
      {
        heading: 'Ten automated GV01-GV10 sanity checks before publishing totals',
        paragraphs: [
          'Before quoting any fundraising dollar figure in a newsletter, Slack update, or public progress card, run a repeatable checklist across every row and campaign configuration. GiveBench encodes ten deterministic checks labeled GV01 through GV10 that catch both arithmetic mistakes and risky omissions such as unverified matching grant caps, leaked donor emails, or missing non-receipt disclaimers.',
          'Row-level checks inspect numeric validity (GV04), duplicate pledge IDs (GV05), yes/no fee flags and ISO dates (GV06), dangerous formula prefixes (GV07), and leaked keys or personal email addresses inside notes (GV08). Campaign-level checks verify goal bar visibility (GV01), processing fee rates within 0% to 15% (GV02), matching pool amounts within the declared cap (GV03), zero-JS HTML card size at or under 2,048 bytes (GV09), and the non-collector, no-tax-receipt notice toggle (GV10).',
          'Running these checks automatically takes under 250 milliseconds in modern browsers even on 5,000-row spreadsheets, turning a tedious Friday afternoon spreadsheet chore into a consistent five-minute review before every milestone announcement. Archive each exported check log alongside the date range, source store identifier, and total excluded test or refund rows so a second reviewer can confirm why gross checkout numbers differ from the published net campaign summary. When multiple regional stores run parallel campaigns during the same holiday weekend, prefix every pledge_id with the short store code (for example, US-10482 versus CA-10482) before merging files; without that prefix, sequential order numbers from two independent stores collide and look like duplicate donations during deduplication. Checking currency codes alongside prefixes prevents CAD or GBP amounts from ever being summed directly into USD milestone totals. Keeping these deterministic naming rules written at the top of your team operating sheet saves hours of manual detective work when reviewing final year-end figures.',
        ],
        table: {
          headers: ['Check Code', 'Category', 'Trigger Condition', 'Recommended Resolution'],
          rows: [
            ['GV01–GV02', 'Display & Fees', 'Goal bar off or fee rate outside 0%–15%', 'Enable progress bar & set verified rate'],
            ['GV03', 'Match Cap', 'Matched amount exceeds declared cap', 'Cap matching pool at signed ceiling'],
            ['GV04', 'Arithmetic', 'Negative or invalid pledge amount', 'Remove test row or isolate refund line'],
            ['GV05', 'Integrity', 'Duplicate pledge_id found in CSV', 'Retain latest settled snapshot only'],
            ['GV06', 'Format', 'Invalid yes/no flag or ISO date', 'Normalize fee_covered & YYYY-MM-DD'],
            ['GV07', 'Security', 'Cell starts with = + - @ tab CR', 'Neutralize formula character on export'],
            ['GV08', 'Privacy', 'Leaked key or email inside donor notes', 'Redact PII/tokens before sharing brief'],
            ['GV09–GV10', 'Export & Notice', 'HTML card > 2 KB or notice disabled', 'Trim card <= 2,048 B & turn notice on'],
          ],
        },
      },
      {
        heading: 'Email redaction and role-based sharing boundaries for small teams',
        paragraphs: [
          'Small e-commerce brands and volunteer teams frequently drop full donor CSVs into shared drives so graphic designers can build thank-you slides or verify milestone counts. That convenience exposes personal emails, billing names, and pledge amounts to everyone with folder access—even people who only need aggregate counts and tier breakdowns.',
          'Deterministic email redaction replaces the middle characters of the local-part while preserving just enough prefix and domain context for basic debugging (for example, m***a@example.org). Combined with hashing or truncating internal pledge IDs on public share summaries, teams can demonstrate clean, auditable math without exposing a single real supporter email address.',
          'Keep strict separation between two files: an access-restricted master ledger held by authorized finance personnel for real fulfillment and accounting, and a redacted summary workbook or 90-day anonymized brief shared across campaign collaborators. Delete temporary browser downloads on shared workstations once review concludes. Also verify whether any gift note contains accidental personal phone numbers, home addresses, or company invoice references before copying summary rows into slide decks or partner status reports. Removing unnecessary identifiers reduces exposure across email threads and cloud folders while preserving exact dollar totals, tier distributions, and matching-pool exhaustion percentages needed by leadership.',
        ],
        table: {
          headers: ['Audience Role', 'Allowed Data Granularity', 'Email Format', 'Recommended File Artifact'],
          rows: [
            ['Public storefront visitor', 'Aggregate progress & milestones', 'None', 'Zero-JS HTML progress card (<2 KB)'],
            ['Design / marketing teammate', 'Daily totals, tier counts, match cap', 'None or masked', 'Redacted GiveBench summary brief'],
            ['Customer support reviewer', 'Order ID & refund status only', 'Masked (a***e@domain)', 'Cleaned CSV without raw notes'],
            ['Authorized finance lead', 'Full payment gateway settlement report', 'Restricted master copy', 'Access-controlled accounting system'],
          ],
        },
      },
      {
        heading: 'Preparing clean CSV handoffs for external accountants and auditors',
        paragraphs: [
          'Although GiveBench never issues tax-deductible receipts and does not replace professional accounting software, delivering clean, categorized CSV handoffs dramatically cuts billable hours at year-end. Accountants spend most of their cleanup time separating gross customer merchandise revenue from optional checkout donations, confirming whether any thank-you perks carried fair market value, and matching processor payout deposits to individual batch dates.',
          'A tidy handoff folder bundles four plain items: the deduplicated pledge table with explicit refund flags, the signed sponsor matching agreement noting cap ceilings and expiration dates, the processor monthly fee summary CSV, and a short assumptions memo stating that optional fee-cover amounts were tracked separately from base pledges. Never label an internal planning CSV as a substitute for IRS Form 990 schedules or official donor acknowledgment letters.',
          'When reviewing multi-currency batches, retain both original transaction currency and settled bank deposit currency plus the exact settlement date. That way auditors can reconcile FX spread cleanly without guessing which spot exchange rate applied on donation day. Document any rounding difference between summed individual rows and bank payout deposits in a dedicated variance note rather than altering historical gift rows directly. Consistent provenance makes external review faster, lowers bookkeeping friction, and keeps multi-site fundraising records tidy across consecutive fiscal years.',
        ],
        table: {
          headers: ['Year-End Handoff Item', 'Source System', 'Common Accountant Question', 'Clean Prep Step'],
          rows: [
            ['Deduplicated pledge CSV', 'Store / form export', 'Are test & refunded rows excluded?', 'Filter status=settled; log counts'],
            ['Signed match confirmation', 'Sponsor email / PDF', 'What exact cap and date applied?', 'Attach ceiling & match ratio memo'],
            ['Fee offset breakdown', 'Checkout metadata', 'Is fee-cover split from base gift?', 'Maintain separate fee_covered column'],
            ['Perk fair-market note', 'Merchandise ledger', 'Did donors receive goods in return?', 'Flag quid-pro-quo tier values clearly'],
          ],
        },
      },
    ],
    faqs: [
      { q: 'Does GiveBench upload my donor CSV file to any server?', a: 'No. The 5,000-row CSV audit parses, checks, redacts, and exports directly inside your browser tab with no server upload of raw donor records.' },
      { q: 'What is CSV formula injection and why does it matter?', a: 'If a cell starts with =, +, -, or @, spreadsheet programs like Excel may interpret text as a formula when opened. Prefixing those values safely prevents accidental formula execution.' },
      { q: 'How many rows can the local CSV workbench check?', a: 'It is tuned for up to 5,000 rows per run in modern desktop and mobile browsers, summarizing duplicates, outliers, formula prefixes, negative amounts, and unmasked emails in under a second.' },
      { q: 'Should campaign briefs show full donor email addresses?', a: 'Never. Redact emails (such as j***e@domain.org) or remove contact columns entirely before sharing planning briefs with marketing, design, or sponsor reviewers.' },
      { q: 'Can I use a cleaned CSV export as an official 501(c)(3) tax receipt?', a: 'No. Official tax receipts must follow applicable nonprofit rules from authorized organizations. GiveBench only prepares internal planning and data-hygiene summaries.' },
      { q: 'Why do European CSV files sometimes break total sums?', a: 'Some locales export semicolons as delimiters and commas as decimal separators. Convert values to standard UTF-8 comma-delimited decimals before running audits.' },
    ],
    citations: [
      { label: 'OWASP — CSV Injection Prevention Guidance', url: 'https://owasp.org/www-community/attacks/CSV_Injection' },
      { label: 'RFC 4180 — Common Format for CSV Files', url: 'https://datatracker.ietf.org/doc/html/rfc4180' },
      { label: 'MDN — FileReader Client-Side Parsing', url: 'https://developer.mozilla.org/en-US/docs/Web/API/FileReader' },
      { label: 'NIST — Guide to Protecting Personally Identifiable Information', url: 'https://csrc.nist.gov/publications/detail/sp/800-122/final' },
      { label: 'IRS — Substantiating Charitable Contributions', url: 'https://www.irs.gov/charities-non-profits/charitable-organizations/charitable-contributions-written-acknowledgments' },
      { label: 'ISO 4217 Currency Codes Reference', url: 'https://www.iso.org/iso-4217-currency-codes.html' },
      { label: 'WooCommerce CSV Order Export Guide', url: 'https://woocommerce.com/documentation/woocommerce/getting-started/managing-products/' },
      { label: 'Wix Forms Submissions Export', url: 'https://support.wix.com/en/article/wix-forms-viewing-and-exporting-your-form-submissions' },
      { label: 'Microsoft Support — Excel Safe CSV Handling', url: 'https://support.microsoft.com/en-us/office/import-or-export-text-txt-or-csv-files-5250ac4c-663c-47ce-937b-339e391393ba' },
      { label: 'Google Sheets — Protect Data Import Best Practices', url: 'https://support.google.com/docs/answer/40608' },
      { label: 'ICO — Data Minimization Principles', url: 'https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/data-protection-principles/a-guide-to-the-data-protection-principles/data-minimisation/' },
      { label: 'GitHub CSV Formatting Best Practices', url: 'https://docs.github.com/en/repositories/working-with-files/using-files/working-with-non-code-files' },
    ],
  },
  zh: {
    title: '5,000 行认捐 CSV 表格本地清洗与隐私脱敏指南',
    summary: '讲解如何在浏览器本地完成重复记录去重、负值异常拦截、表格公式注入防护、邮箱脱敏与免税票据措辞核查。',
    sections: [
      {
        heading: '为什么直接导出原始认捐表格会带来统计与隐私风险',
        paragraphs: [
          '筹款活动结束后，运营人员通常要合并 WooCommerce 订单导出、Wix 表单、企业赞助记录和线下签到表。直接拼在一起很容易埋下隐蔽错误：重复编号虚增筹款进度、退款记录仍被当作正值相加、不同币种混算成同一数字，还会把支持者完整邮箱随意发进内部群聊。',
          '另一个常被忽视的隐患是表格公式注入。如果有人在留言备注里输入以 =、+、- 或 @ 开头的字符，用 Excel 或在线表格直接打开原始文件时可能触发意外计算或外链调用。在交由同事打开前把开头危险字符做安全转义，就能在不改动真实金额的前提下避免误操作。',
          'GiveBench 的 5,000 行 CSV 审核全程在浏览器本地执行，原始表格不会上传到任何远端服务器。本工具仅用于内部规划与表格质量检查，不收取捐款、不托管资金、不签发免税票据，也不构成税务或法律意见。合并多份文件前先核对清理前后的总行数，能第一时间发现空白行或粘贴截断。',
        ],
        table: {
          headers: ['常见问题类型', '常见成因', '对统计结果的影响', '建议处理动作'],
          rows: [
            ['重复认捐编号', '多批次导出日期重叠', '进度虚高 4%–12%', '按标准化 pledge_id 去重'],
            ['负数或零元记录', '退款或测试单未剔除', '拉低平均捐助金额', '标记 amount <= 0 供复核'],
            ['公式注入前缀', '备注以 = + - @ 开头', 'Excel 打开时意外求值', '导出时前置安全撇号转义'],
            ['邮箱明文外泄', '内部流转未删隐私列', '不必要个人信息暴露', '分享简报前隐藏用户名中段'],
            ['缺失币种混算', '多币种站点合并导出', '英镑加元直接与美元相加', '强制补全三位 ISO 币种代码'],
          ],
        },
      },
      {
        heading: '统一 WooCommerce、Wix 与手工表格的字段结构',
        paragraphs: [
          '不同插件导出的列名五花八门：WooCommerce 使用 order_id 与 billing_email，Wix 常用 submission_id 与 donation_amount，线下表格可能干脆写成 Gift 或备注。汇总前先映射到统一的八个标准字段，能杜绝列位错开导致的金额解析故障。',
          '内部规划表只需保留编号、活动代码、金额、币种、是否补齐手续费、配捐比例、状态与可选脱敏邮箱。住址、电话与完整支付流水号应在流转前删除，减少无关成员接触敏感数据的机会。',
          '重新保存 CSV 时遵循 RFC 4180 引号规范：包含逗号、引号或换行的文本用双引号包裹，内部双引号转义为两个双引号，统一保存为 UTF-8 并避免用逗号充当小数点。',
        ],
        table: {
          headers: ['标准字段', 'WooCommerce 对应', 'Wix 对应', '格式要求', '汇总是否必填'],
          rows: [
            ['pledge_id', 'order_id', 'submission_id', '唯一字母数字编号', '是（用于去重）'],
            ['amount', 'line_total', 'donation_amount', '大于零小数金额', '是'],
            ['currency', 'order_currency', 'currency_code', '三位 ISO 4217 币种', '是'],
            ['fee_covered', 'fee_offset_flag', 'cover_fees', 'yes/no/true/false', '选填（默认 no）'],
            ['status', 'order_status', 'payment_status', 'settled/pledged/refunded/test', '是'],
            ['email', 'billing_email', 'email', '分享前做中段脱敏', '选填（须脱敏）'],
          ],
        },
      },
      {
        heading: '发布数字前执行 GV01–GV10 十项自动核查',
        paragraphs: [
          '在邮件、公告或进度卡公开任何金额前，建议先跑一遍固定规则核查。GiveBench 内置 GV01 到 GV10 共十项检查，既拦截数值与格式异常，也提示配捐超限、备注泄露邮箱或缺少非收据声明等风险。',
          '逐行检查涵盖负数与异常金额（GV04）、重复认捐编号（GV05）、费用勾选与 ISO 日期格式（GV06）、危险公式前缀（GV07）以及备注中的密钥或捐款人邮箱残留（GV08）；活动级检查核对进度条开启状态（GV01）、0%–15% 合理费率（GV02）、配捐未超上限（GV03）、零脚本进度卡不超过 2 KB（GV09）以及已开启非收款与非税票声明（GV10）。',
          '即使面对 5,000 行认捐明细，现代浏览器也可在 250 毫秒内完成全部本地校验，将原本繁琐的人工筛查缩短到几分钟。遇到多个地区站点同时开展假日活动时，建议先给订单号加上站点前缀（如 US-10482 与 CA-10482）再合并，避免不同店铺的递增编号撞车而被误判为重复记录。每次审核完保留筛选日期与剔除的测试单、退款单数量，方便复核人核实毛额与净额差值。',
        ],
        table: {
          headers: ['规则编号', '检查维度', '触发条件', '处理建议'],
          rows: [
            ['GV01–GV02', '展示与费率', '进度条关闭或费率超出 0%–15%', '开启进度展示并核对真实费率'],
            ['GV03', '配捐上限', '配捐金额超过设定封顶值', '按书面协议封顶值修正上限'],
            ['GV04', '数值有效', '认捐表出现负数或异常金额', '剔除测试行或单独隔离退款'],
            ['GV05', '唯一性', '表格存在重复 pledge_id', '仅保留最新已确认记录'],
            ['GV06', '字段格式', '费用勾选或 ISO 日期格式非法', '统一 yes/no 与 YYYY-MM-DD'],
            ['GV07', '表格安全', '单元格以 = + - @ 制表符开头', '导出前安全转义防公式执行'],
            ['GV08', '隐私保护', '备注含密钥或捐款人邮箱残留', '清理隐私字符后再生成简报'],
            ['GV09–GV10', '导出与声明', '进度卡超 2 KB 或未开免责声明', '精简至 2,048 B 内并开启声明'],
          ],
        },
      },
      {
        heading: '小团队的邮箱脱敏与分级共享边界',
        paragraphs: [
          '小品牌和志愿者团队常把完整导出表格放进共享网盘，方便设计同事做感谢海报或核对人数。但这样做会让只需要汇总数字的人员看到全部支持者邮箱和姓名，放大数据泄露风险。',
          '规范做法是保留前缀首尾并掩盖中段字符（例如 m***a@example.org），同时在对外或跨部门简报里截断内部编号。这样既能验证统计标准清晰可查，又不会在简报里暴露任何真实邮箱。',
          '始终将文件分成两套：受控主账本仅限财务负责人核对真实收款；脱敏简报与 90 天匿名快照用于运营和设计协作。审阅完毕及时清理公用电脑上的临时下载副本。',
        ],
        table: {
          headers: ['协作角色', '可见数据范围', '邮箱展示方式', '推荐交付文件'],
          rows: [
            ['公开访客', '累计进度与阶段目标', '不展示', '零脚本 HTML 进度卡 (<2 KB)'],
            ['设计与营销同事', '日汇总、档位人数与上限', '隐藏或脱敏', '脱敏版 GiveBench 简报'],
            ['客服核查人员', '订单号与退款状态', '脱敏 (a***e@domain)', '无敏感备注清洗表'],
            ['财务负责人', '支付平台完整结算记录', '受控主副本', '权限受控财务系统'],
          ],
        },
      },
      {
        heading: '向外部会计师交接整洁表格的清单',
        paragraphs: [
          '虽然 GiveBench 不出具正式免税票据，也不能替代会计软件，但交接一份分类清晰的 CSV 文件能大幅减少年度审计沟通成本。会计师最耗时的工作往往是区分普通商品收入与结账顺带捐助、判断答谢周边是否带有市场价值，以及核对支付结算批次。',
          '一套整洁的交接包应包含四样东西：已去重且标记退款状态的认捐明细、注明封顶与期限的配捐书面确认件、支付机构月度手续费清单，以及说明手续费补贴与本金分开记账的简短备注。切勿将内部规划表格宣称为正式税务申报替代文件。',
          '涉及多币种批次时，同时保留交易原币种与银行实际入账币种及日期，便于按实际入账额核对汇兑差额。',
        ],
        table: {
          headers: ['年度交接资料', '数据来源', '会计师常见提问', '提前准备动作'],
          rows: [
            ['去重认捐明细表', '店铺/表单导出', '测试单与退款单是否已剔除？', '按状态筛选并附统计行数'],
            ['配捐书面确认', '赞助邮件或 PDF', '封顶金额与有效日期是多少？', '附上限与比例说明备忘'],
            ['手续费补贴明细', '结账字段记录', '补贴是否与本金分开？', '保留独立 fee_covered 列'],
            ['周边公允价值备注', '库存与赠品记录', '支持者是否收到实物回馈？', '清楚标记赠品对应价值'],
          ],
        },
      },
    ],
    faqs: [
      { q: 'GiveBench 会把认捐 CSV 上传到服务器吗？', a: '不会。5,000 行表格的解析、检查、脱敏与导出全部在浏览器本地完成，原始记录不会离开您的设备。' },
      { q: '什么是表格公式注入？', a: '当单元格以 =、+、- 或 @ 开头时，Excel 等工具打开时可能将其当作公式运行。通过前置安全转义可消除此风险。' },
      { q: '本地表格审核支持多少行数据？', a: '针对单次最多 5,000 行数据做了优化，通常在一秒内即可给出重复、负值、大额、公式字符和明文邮箱摘要。' },
      { q: '内部简报里能保留完整邮箱吗？', a: '不要保留。分享给设计、营销或外部协作者前，务必脱敏处理或直接移除邮箱列。' },
      { q: '导出的清洗表格能作为正式免税收据吗？', a: '不能。正式免税票据必须由具备资格的机构按当地规定签发，GiveBench 仅生成内部规划与核查资料。' },
      { q: '欧洲地区导出的表格为什么常求和失败？', a: '部分地区默认用分号分隔列并用逗号充当小数点，建议先转为 UTF-8 逗号分隔且小数点为英文句点的标准格式。' },
    ],
    citations: [
      { label: 'OWASP 表格公式注入防护指南', url: 'https://owasp.org/www-community/attacks/CSV_Injection' },
      { label: 'RFC 4180 CSV 文件通用标准', url: 'https://datatracker.ietf.org/doc/html/rfc4180' },
      { label: 'MDN FileReader 本地文件读取', url: 'https://developer.mozilla.org/en-US/docs/Web/API/FileReader' },
      { label: 'NIST 个人信息保护指南', url: 'https://csrc.nist.gov/publications/detail/sp/800-122/final' },
      { label: 'IRS 慈善捐赠书面确认参考', url: 'https://www.irs.gov/charities-non-profits/charitable-organizations/charitable-contributions-written-acknowledgments' },
      { label: 'ISO 4217 货币代码标准', url: 'https://www.iso.org/iso-4217-currency-codes.html' },
      { label: 'WooCommerce 导出文档', url: 'https://woocommerce.com/documentation/woocommerce/getting-started/managing-products/' },
      { label: 'Wix 表单提交记录导出说明', url: 'https://support.wix.com/en/article/wix-forms-viewing-and-exporting-your-form-submissions' },
      { label: 'Microsoft Excel CSV 安全导入说明', url: 'https://support.microsoft.com/en-us/office/import-or-export-text-txt-or-csv-files-5250ac4c-663c-47ce-937b-339e391393ba' },
      { label: 'Google Sheets 数据导入指引', url: 'https://support.google.com/docs/answer/40608' },
      { label: 'ICO 数据最小化原则指南', url: 'https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/data-protection-principles/a-guide-to-the-data-protection-principles/data-minimisation/' },
      { label: 'GitHub CSV 格式规范建议', url: 'https://docs.github.com/en/repositories/working-with-files/using-files/working-with-non-code-files' },
    ],
  },
};
