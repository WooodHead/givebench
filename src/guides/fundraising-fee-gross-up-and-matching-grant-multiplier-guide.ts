export default {
  slug: 'fundraising-fee-gross-up-and-matching-grant-multiplier-guide',
  updatedAt: '2026-12-27',
  en: {
    title: 'Fundraising Fee Gross-Up Math and Matching Grant Multiplier Guide',
    summary: 'Complete algebraic formulas, worked payment-processor tables, corporate match cap scenarios, and pledge planning checkpoints for internal campaign budgeting.',
    sections: [
      {
        heading: 'Why naive percentage additions under-recover payment fees',
        paragraphs: [
          'Most internal fundraising spreadsheets add the payment processor percentage directly onto the desired net gift. If a team wants $100.00 to arrive after a 2.9% + $0.30 charge, multiplying $100.00 by 1.029 and adding $0.30 produces $103.20. When the processor deducts 2.9% + $0.30 from $103.20, the fee is actually $3.29, leaving $99.91 instead of $100.00. On a single donation nine cents looks negligible, yet across 2,500 campaign gifts and higher international or American Express fee schedules, the unrecovered gap compounds into hundreds or thousands of dollars missing from the final grant disbursement.',
          'Exact fee gross-up solves the fixed-point equation where net gift N equals charged gross G minus percentage rate r times G minus fixed fee f. Rearranging N = G(1 - r) - f yields the true gross-up formula: G = (N + f) / (1 - r). Applying that exact equation to $100.00 at 2.9% + $0.30 produces $103.2935, rounded up to the nearest cent at $103.30 so the net proceeds never drop below target. Every rounding decision should use ceiling to the next cent rather than half-up rounding when guaranteeing a strict net floor inside an internal grant budget.',
          'GiveBench serves strictly as an internal fundraising goal planner and donor pledge CSV hygiene workbench. It never collects live donations, never holds funds, never issues official 501(c)(3) or tax-deductible receipts, and does not provide tax or legal advice. Always verify current processing rates directly with your payment provider contract and confirm receipt wording with a qualified nonprofit accountant before launching a public campaign.',
        ],
        table: {
          headers: ['Target Net Gift', 'Naive Charge (2.9% + $0.30)', 'Exact Gross-Up (Ceil)', 'Processor Fee Deducted', 'Exact Net Received', 'Gap vs Naive'],
          rows: [
            ['$10.00', '$10.59', '$10.61', '$0.61', '$10.00', '-$0.02'],
            ['$25.00', '$26.03', '$26.06', '$1.06', '$25.00', '-$0.03'],
            ['$50.00', '$51.75', '$51.80', '$1.80', '$50.00', '-$0.05'],
            ['$100.00', '$103.20', '$103.30', '$3.30', '$100.00', '-$0.09'],
            ['$250.00', '$257.55', '$257.78', '$7.78', '$250.00', '-$0.22'],
            ['$1,000.00', '$1,029.30', '$1,030.18', '$30.18', '$1,000.00', '-$0.88'],
          ],
        },
      },
      {
        heading: 'Comparing processor fee schedules across domestic, charity, and cross-border cards',
        paragraphs: [
          'Teams planning multi-region cause campaigns frequently underestimate fee variance between standard merchant accounts, registered charity rates, ACH or bank transfers, and international card conversions. Standard US online card pricing commonly sits near 2.9% + $0.30 per transaction, whereas confirmed 501(c)(3) nonprofit accounts on PayPal Giving or Stripe may qualify for reduced charity rates around 1.99% + $0.49 or 2.2% + $0.30 depending on organization eligibility and card network. Meanwhile, cross-border currency conversion adds 1.0% to 2.5% on top of the base rate.',
          'Rather than picking an optimistic single rate for an entire campaign forecast, finance operators should model a blended fee sensitivity band. A typical e-commerce cause checkout receives 78% domestic standard cards, 12% reward or commercial cards, 6% international cards, and 4% digital wallet or bank payments. Weighting each slice shows why small $10 round-up gifts suffer disproportionately from fixed $0.30 to $0.49 fees: a $0.49 fixed fee on a $5.00 micro-gift already consumes 9.8% before the percentage fee even begins.',
          'Setting a minimum suggested gift tier or bundling micro-pledges inside cart checkout protects net impact per order. When a store offers $1, $3, and $5 optional round-ups on orders under $40, reporting gross dollars raised without deducting fixed transaction fees creates misleading internal summaries if each donation fires as an independent payment charge instead of riding inside the main order capture.',
        ],
        table: {
          headers: ['Payment Channel Scenario', 'Assumed Rate + Fixed', 'Gross for $25 Net', 'Effective Fee % on $25', 'Gross for $250 Net', 'Effective Fee % on $250'],
          rows: [
            ['Confirmed charity discount (PayPal-style)', '1.99% + $0.49', '$26.01', '4.04%', '$255.58', '2.23%'],
            ['Nonprofit card rate (Stripe-style)', '2.20% + $0.30', '$25.87', '3.48%', '$255.93', '2.37%'],
            ['Standard online card', '2.90% + $0.30', '$26.06', '4.24%', '$257.78', '3.11%'],
            ['Cross-border + FX card', '4.40% + $0.30', '$26.46', '5.84%', '$261.82', '4.73%'],
            ['ACH / bank debit', '0.80% (capped $5)', '$25.20', '0.80%', '$252.02', '0.81%'],
          ],
        },
      },
      {
        heading: 'Modeling matching grant multipliers, caps, and expiration windows',
        paragraphs: [
          'Corporate and founder matching grants turn base supporter momentum into higher total goal attainment, yet sloppy match math routinely over-promises progress bars. A 2:1 match means every $1.00 of eligible net gift unlocks $2.00 from the matching sponsor, yielding 3x total face value—not 2x. Conversely, a 1:1 dollar-for-dollar match yields 2x total impact. Always write both the ratio label (for example, 1:1 Match) and the cap ceiling (for example, up to $15,000 sponsor pool) inside planning sheets so reviewers cannot confuse sponsor outlay with combined campaign total.',
          'Cap exhaustion is the second common modeling bug. Suppose a sponsor commits $10,000 at a 1:1 ratio and supporters pledge $14,000. Only the first $10,000 of eligible gifts receives matching dollars; the remaining $4,000 accrues at 1x face value, resulting in $24,000 total instead of $28,000. On a 2:1 match with a $10,000 sponsor cap, the sponsor pool fills once supporters reach just $5,000 in eligible net gifts, producing $15,000 combined from the first $5,000 and 1x on every dollar afterward.',
          'Time-boxed bonus matches also require clear eligibility rules around payment settlement dates and fee-cover amounts. Most corporate matching programs match only the core net gift amount and exclude optional processor-fee coverage or donor-advised fund pass-throughs. Separating core pledge amount from optional fee-offset add-ons in your planning workbook prevents accidental over-reporting to sponsors during end-of-quarter review.',
        ],
        table: {
          headers: ['Match Ratio', 'Sponsor Pool Cap', 'Base Gifts Needed to Exhaust Cap', 'Combined Total at Cap', 'Total if Supporters Give $18,000'],
          rows: [
            ['1:1 (2x impact)', '$5,000', '$5,000', '$10,000', '$23,000'],
            ['1:1 (2x impact)', '$15,000', '$15,000', '$30,000', '$33,000'],
            ['2:1 (3x impact)', '$10,000', '$5,000', '$15,000', '$28,000'],
            ['0.5:1 (1.5x impact)', '$10,000', '$20,000', '$30,000', '$27,000'],
            ['3:1 (4x impact)', '$12,000', '$4,000', '$16,000', '$30,000'],
          ],
        },
      },
      {
        heading: 'Designing optional fee-cover checkboxes without dark patterns',
        paragraphs: [
          'Transparent donor-optional fee coverage improves net campaign efficiency when framed honestly and left unchecked by default. Pre-checking fee-cover boxes or labeling platform maintenance tips as mandatory processing fees harms supporter trust, triggers chargebacks, and invites scrutiny from charity watchdog standards such as the BBB Wise Giving Alliance. Clear micro-copy should state the exact dollar add-on before confirmation, distinguish payment gateway fees from any software platform contribution, and allow supporters to opt out in a single click.',
          'Historical fundraising benchmarks show that opt-in fee coverage adoption varies sharply by gift size and audience warmth. Loyal community campaigns and returning customers typically opt in at 45% to 68% on gifts between $25 and $100 when the optional line item is worded neutrally ("Add $1.80 so 100% of your $50.00 gift goes toward the goal"). Above $500, adoption often dips toward 25% to 40% because larger dollar surcharges look steeper, making low-fee ACH or wire instructions a smarter suggestion at major tiers.',
          'Inside internal forecast models, multiply expected gross pledges by realistic opt-in coverage rates rather than assuming 100% donor fee reimbursement. Sensitivity testing three cases—30% low, 50% baseline, and 70% high adoption—gives campaign managers a defensible range when presenting final net budgets to founders, boards, or retail partners.',
        ],
        table: {
          headers: ['Campaign Profile', 'Avg Gift Tier', 'Fee-Cover Opt-In Assumption', 'Unrecovered Fee Drain ($50k Gross)', 'Recovered by Supporters', 'Net Goal Buffer Needed'],
          rows: [
            ['Cold social impulse drive', '$18.00', '28%', '$1,642', '$638', '$1,642 (3.3%)'],
            ['E-commerce cart add-on', '$12.00', '35%', '$1,755', '$945', '$1,755 (3.5%)'],
            ['Email newsletter appeal', '$65.00', '52%', '$806', '$874', '$806 (1.6%)'],
            ['Annual community gala', '$220.00', '44%', '$847', '$666', '$847 (1.7%)'],
            ['Major-gift ACH appeal', '$1,200.00', '60% (low-fee ACH)', '$220', '$180', '$220 (0.4%)'],
          ],
        },
      },
      {
        heading: 'Running a quarterly pre-launch goal budget stress test',
        paragraphs: [
          'Before printing campaign posters, scheduling newsletter drops, or embedding a progress card on a storefront, campaign leads should run a structured pre-launch stress test covering gross goal, refund and chargeback allowance, processor fee variance, match cap cutoffs, and fulfillment overhead for thank-you merchandise. Many teams celebrate hitting 100% on a storefront progress bar only to discover that 3% cancelled orders, 3.4% blended card fees, and branded tote shipping left them 11% short of the committed grant total.',
          'To build a reliable buffer, start from the non-negotiable target grant disbursement (for example, $40,000 net delivered). Add expected fulfillment or perk costs, divide by (1 - refund rate), apply the blended net processor fee gross-up based on your expected fee-cover opt-in rate, and finally subtract only signed, written matching grants capped at their contract ceiling. Document every assumption with a revision date and reviewer name so post-campaign reviews measure actual variance instead of relying on memory.',
          'Use the GiveBench fee calculator and DN01-DN10 rule checker to test these exact thresholds offline inside your browser before publishing any campaign summary. Remember that GiveBench does not store donor records on external servers when running local CSV checks and never generates official tax receipts; it exists strictly to make your planning arithmetic repeatable and auditable.',
        ],
        table: {
          headers: ['Budget Line Item', 'Base Assumption', 'Conservative Case', 'Dollar Impact ($40k Net)', 'Review Owner'],
          rows: [
            ['Target net grant commitment', '$40,000', '$40,000', '$40,000', 'Campaign Lead'],
            ['Refund / duplicate adjustment reserve', '1.5%', '3.0%', '+$609 to +$1,237', 'Operations'],
            ['Unrecovered card & FX fees', '1.8%', '3.6%', '+$744 to +$1,540', 'Finance Ops'],
            ['Optional thank-you perk fulfillment', '$1,200', '$1,950', '+$1,200 to +$1,950', 'Merchandise'],
            ['Signed matching grant offset', '-$10,000', '-$10,000 (verified)', '-$10,000', 'Sponsor Liaison'],
            ['Required gross supporter pledges', '$32,553', '$34,727', 'Target to publish', 'Executive Sponsor'],
          ],
        },
      },
    ],
    faqs: [
      { q: 'Why does adding 2.9% + $0.30 still come up short on the final deposit?', a: 'Because the payment processor charges 2.9% on the entire charged amount, including the extra dollars you added to cover the fee. Exact gross-up solves G = (Net + Fixed) / (1 - Rate) and rounds up to the next cent.' },
      { q: 'Does a 2:1 matching grant double or triple each dollar?', a: 'A 2:1 match adds two sponsor dollars for every one supporter dollar, tripling the combined total up to the sponsor cap. A 1:1 match doubles the combined total.' },
      { q: 'Should optional fee-cover checkboxes be pre-checked at checkout?', a: 'No. Pre-checking optional add-ons erodes donor trust, raises refund disputes, and conflicts with transparent fundraising guidelines. Keep the checkbox unchecked and clearly display the exact extra amount.' },
      { q: 'Are optional fee-cover dollars normally matched by corporate sponsors?', a: 'Usually not. Most corporate matching agreements cover only the core eligible gift amount and exclude processing fee offsets or tangible perk value. Track fee coverage separately in your planning sheet.' },
      { q: 'Does GiveBench process donations or issue tax-deductible receipts?', a: 'No. GiveBench is strictly an internal fundraising planning calculator and donor pledge CSV hygiene workbench. It never collects live donations, never holds funds, and never issues 501(c)(3) or tax receipts.' },
      { q: 'How should teams handle micro-gifts under $5 on credit cards?', a: 'Fixed fees of $0.30 to $0.49 take 6% to 10% of a $5 gift. Consider bundling checkout round-ups into the main order payment or suggesting higher milestone tiers like $15 or $25.' },
    ],
    citations: [
      { label: 'Stripe Pricing — Standard Online Card Fees', url: 'https://stripe.com/pricing' },
      { label: 'Stripe Nonprofit Fee Discount Eligibility', url: 'https://support.stripe.com/questions/fee-discount-for-nonprofit-organizations' },
      { label: 'PayPal Charity & Nonprofit Processing Rates', url: 'https://www.paypal.com/us/webapps/mpp/merchant-fees' },
      { label: 'IRS Publication 1771 — Charitable Contributions Substantiation', url: 'https://www.irs.gov/pub/irs-pdf/p1771.pdf' },
      { label: 'IRS Publication 526 — Charitable Contributions', url: 'https://www.irs.gov/publications/p526' },
      { label: 'BBB Wise Giving Alliance Standards for Charity Accountability', url: 'https://give.org/charity-standards' },
      { label: 'Double the Donation — Matching Gift Program Statistics', url: 'https://doublethedonation.com/matching-gift-statistics/' },
      { label: 'FTC Guidance on Honest Online Checkout Disclosures', url: 'https://www.ftc.gov/business-guidance' },
      { label: 'WooCommerce Donation Plugin Documentation', url: 'https://woocommerce.com/products/donation-product-for-woocommerce/' },
      { label: 'W3C Accessibility Guidelines for Form Labels', url: 'https://www.w3.org/WAI/tutorials/forms/' },
      { label: 'Mozilla MDN — Math.ceil for Currency Rounding', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/ceil' },
      { label: 'Federal Reserve — ACH Payment Overview', url: 'https://www.federalreserve.gov/paymentsystems/fedach_about.htm' },
    ],
  },
  zh: {
    title: '筹款手续费全额补齐公式与配捐倍数上限测算指南',
    summary: '详解内部筹款预算中手续费反推公式、不同支付通道费率对照、企业配捐封顶核算以及发起前风险检查表。',
    sections: [
      {
        heading: '为什么直接叠加百分比会导致净到账金额短缺',
        paragraphs: [
          '不少团队在内部表格里习惯直接给目标净额乘以 1.029 再加 0.30 美元。以 100.00 美元为例，若按 103.20 美元发起扣款，支付机构会对整笔 103.20 美元收取 2.9% 加 0.30 美元手续费，实际扣费 3.29 美元，净到账只剩 99.91 美元，凭空少了 9 美分。当活动累积到 2,500 笔且混入跨境卡或高费率商业卡时，这种误差会放大成数百至数千美元的拨款缺口。',
          '准确的补齐算式需要求解目标方程：净额 N 等于实收总额 G 减去 r × G 与固定费用 f。整理后得到 G = (N + f) / (1 - r)。把 100.00 美元、2.9% 与 0.30 美元代入公式，得出 103.2935 美元，并向上取整至 103.30 美元，这样扣完手续费后正好拿到不少于 100.00 美元的净额。在预算阶段坚持向上取整而非四舍五入，才能确保内部拨款目标不留尾差。',
          'GiveBench 仅作为内部筹款目标测算与认捐表格清洗工具使用，不收取真实捐款，不代管资金，不签发 501(c)(3) 或任何免税票据，也不构成税务或法律意见。上线前请以支付服务商合同费率为准，并由合规财务人员确认收据文案。',
        ],
        table: {
          headers: ['目标净额', '粗略算法 (2.9%+$0.30)', '准确补齐（向上取整）', '实际扣除费用', '实际净到账', '粗略算法短缺'],
          rows: [
            ['$10.00', '$10.59', '$10.61', '$0.61', '$10.00', '-$0.02'],
            ['$25.00', '$26.03', '$26.06', '$1.06', '$25.00', '-$0.03'],
            ['$50.00', '$51.75', '$51.80', '$1.80', '$50.00', '-$0.05'],
            ['$100.00', '$103.20', '$103.30', '$3.30', '$100.00', '-$0.09'],
            ['$250.00', '$257.55', '$257.78', '$7.78', '$250.00', '-$0.22'],
            ['$1,000.00', '$1,029.30', '$1,030.18', '$30.18', '$1,000.00', '-$0.88'],
          ],
        },
      },
      {
        heading: '不同支付通道与跨境卡的实际费率差异',
        paragraphs: [
          '跨地区公益活动常常低估标准商户、已认证非营利组织、银行借记与跨境卡之间的费率差距。常见美国线上刷卡费率约 2.9% 加 0.30 美元，而符合资格的注册公益账户在 PayPal 或 Stripe 上可能申请到 1.99% 加 0.49 美元或 2.2% 加 0.30 美元的折扣。若支持者使用外币卡片，货币转换还会额外增加 1.0% 到 2.5% 费用。',
          '预算表里不能只按最低单价测算，而应采用加权混合费率。常见电商公益结账通常包含约 78% 国内标准卡、12% 商业或高返现卡、6% 跨境卡与 4% 钱包或银行扣款。固定费用对 5 美元以内的小额捐助影响极重，例如 0.49 美元固定费在 5.00 美元里直接占去 9.8%，还没算比例费率。',
          '若店铺打算在订单里增加 1、3、5 美元顺带凑整，尽量将金额并入主订单一次扣款，避免单独触发第二次刷卡手续费。同时在内部复盘里单独列出净额与毛额，防止误把手续费算作可用拨款。',
        ],
        table: {
          headers: ['支付渠道情景', '参考费率与固定费', '$25 净额实收', '$25 实际费率', '$250 净额实收', '$250 实际费率'],
          rows: [
            ['认证公益折扣（PayPal 类）', '1.99% + $0.49', '$26.01', '4.04%', '$255.58', '2.23%'],
            ['非营利刷卡价（Stripe 类）', '2.20% + $0.30', '$25.87', '3.48%', '$255.93', '2.37%'],
            ['常规线上银行卡', '2.90% + $0.30', '$26.06', '4.24%', '$257.78', '3.11%'],
            ['跨境加换汇费用', '4.40% + $0.30', '$26.46', '5.84%', '$261.82', '4.73%'],
            ['银行 ACH 扣款', '0.80%（封顶 $5）', '$25.20', '0.80%', '$252.02', '0.81%'],
          ],
        },
      },
      {
        heading: '配捐比例、出资上限与到期规则的精确核算',
        paragraphs: [
          '企业或发起人配捐能明显提升活动号召力，但也最容易算错上限。2:1 配捐是指支持者每出资 1 美元，赞助方额外配出 2 美元，合计价值为 3 倍而非 2 倍；1:1 配捐合计才是 2 倍。内部表格中必须同时写明比例标签与赞助资金池封顶额，以免审核人员把赞助出资上限误看成总筹款额。',
          '第二个常见错误是忽略封顶后的衰减。假设赞助方承诺 1:1 配捐且池子上限为 10,000 美元，支持者认捐达到 14,000 美元时，只有前 10,000 美元能获得等额配捐，超出的 4,000 美元只按 1 倍计算，总计 24,000 美元而非 28,000 美元。若是 2:1 配捐且池子 10,000 美元，支持者只需达到 5,000 美元即可把配捐池用完。',
          '大多数企业配捐协议仅匹配基础认捐本金，不包含支持者自愿补齐的刷卡手续费或周边实物成本。提前把本金列、手续费补贴列和实物回馈价值分开记录，能在季度汇总时减少返工与误报。',
        ],
        table: {
          headers: ['配捐比例', '赞助池封顶', '触发封顶所需本金', '封顶时合计金额', '支持者出资 $18,000 总计'],
          rows: [
            ['1:1（2 倍合计）', '$5,000', '$5,000', '$10,000', '$23,000'],
            ['1:1（2 倍合计）', '$15,000', '$15,000', '$30,000', '$33,000'],
            ['2:1（3 倍合计）', '$10,000', '$5,000', '$15,000', '$28,000'],
            ['0.5:1（1.5 倍合计）', '$10,000', '$20,000', '$30,000', '$27,000'],
            ['3:1（4 倍合计）', '$12,000', '$4,000', '$16,000', '$30,000'],
          ],
        },
      },
      {
        heading: '设计自愿补齐手续费选项时的信任规范',
        paragraphs: [
          '清晰的“自愿覆盖手续费”勾选框能有效提升净到账比例，但前提是默认不勾选且文案如实说明。强制默认勾选、隐藏收费金额或把软件平台小费伪装成支付机构手续费，都会损伤支持者信任并引发退款争议，也不符合 BBB Wise Giving Alliance 等行业倡议的公开标准。',
          '过往筹款经验显示，自愿勾选率与单笔金额和受众熟络度密切相关。面向老客户或社区成员的 25 至 100 美元档位，若文案明确写出金额（例如“额外增加 1.80 美元，让 50.00 美元全部计入目标”），勾选率通常在 45% 至 68% 之间。金额超过 500 美元时勾选率常降至 25% 至 40%，此时提供低费率银行转账指引更合适。',
          '在内部预算模型里，建议分别模拟 30% 保守、50% 基准与 70% 乐观三档勾选率，不要盲目按 100% 有人补贴手续费计算。',
        ],
        table: {
          headers: ['活动来源类型', '客单均额', '补贴勾选假设', '$50k 毛额下的未补费损失', '预计由支持者覆盖', '需预留净额缓冲'],
          rows: [
            ['社交冷流量冲动捐助', '$18.00', '28%', '$1,642', '$638', '$1,642 (3.3%)'],
            ['电商购物车凑整', '$12.00', '35%', '$1,755', '$945', '$1,755 (3.5%)'],
            ['邮件订阅老客募集', '$65.00', '52%', '$806', '$874', '$806 (1.6%)'],
            ['年度社区答谢会', '$220.00', '44%', '$847', '$666', '$847 (1.7%)'],
            ['大额银行转账募集', '$1,200.00', '60%（低费 ACH）', '$220', '$180', '$220 (0.4%)'],
          ],
        },
      },
      {
        heading: '上线前季度预算压力测试步骤',
        paragraphs: [
          '在印制海报、排期邮件或嵌入网页进度卡前，运营负责人应完成一次压力测试，逐项核对净目标、退款与重复记录预留、手续费波动、配捐封顶以及周边寄送开销。许多团队看到进度条到了 100% 便提前庆祝，结账时才发现退款、刷卡费与帆布包邮费拉低了 11% 的可用总额。',
          '稳妥的计算顺序是从不可退让的净拨款额出发（如净交付 40,000 美元），先加回预计周边履约成本，除以 (1 - 退款率)，再按预期补贴率计入手续费差额，最后扣减已签署书面承诺的配捐金额。所有假设都应标注修订日期与复核人，便于结束后对照真实偏差。',
          '借助 GiveBench 费用计算器与 DN01–DN10 风险规则检查，可在浏览器本地重复核算以上边界。GiveBench 不在外部服务器留存认捐个人资料，也不出具任何正式税务票据，仅供规划核算与内部核查参考。',
        ],
        table: {
          headers: ['预算明细项', '基准假设', '保守假设', '$40k 净额影响', '复核人角色'],
          rows: [
            ['目标净拨款承诺', '$40,000', '$40,000', '$40,000', '活动负责人'],
            ['退款与重复扣款预留', '1.5%', '3.0%', '+$609 至 +$1,237', '运营专员'],
            ['未覆盖刷卡与换汇费', '1.8%', '3.6%', '+$744 至 +$1,540', '财务协作'],
            ['答谢周边寄送成本', '$1,200', '$1,950', '+$1,200 至 +$1,950', '周边管理'],
            ['已签书面配捐抵扣', '-$10,000', '-$10,000（已确认）', '-$10,000', '赞助对接'],
            ['需公示的支持者毛目标', '$32,553', '$34,727', '对外参考值', '项目审批人'],
          ],
        },
      },
    ],
    faqs: [
      { q: '为什么加了 2.9% 再加 $0.30 还是会少几美分？', a: '因为支付机构会对包含补费在内的整笔金额再次收取 2.9%，准确公式应为 G = (Net + Fixed) / (1 - Rate) 并向上取整到分。' },
      { q: '2:1 配捐是两倍还是三倍？', a: '2:1 表示支持者出 1 美元，赞助方加 2 美元，在达到上限前合计为 3 倍；1:1 配捐才是 2 倍。' },
      { q: '自愿补齐手续费选项可以默认勾选吗？', a: '不建议默认勾选。默认不勾选并写明具体增加金额，有助于维护信任并减少退款争议。' },
      { q: '自愿补贴的手续费能算进企业配捐吗？', a: '通常不能。大部分配捐协议仅涵盖基础认捐本金，建议把手续费补贴与本金分开列示。' },
      { q: 'GiveBench 会代收资金或签发免税票据吗？', a: '不会。GiveBench 仅作内部筹款规划与认捐 CSV 表格清洗参考，不代收资金、不托管款项、不签发任何税务收据。' },
      { q: '小于 5 美元的微额捐助怎么减少费率损耗？', a: '固定费 0.30 至 0.49 美元会占去微额的 6% 至 10%，可并入电商主订单一次性结算，或提高推荐档位。' },
    ],
    citations: [
      { label: 'Stripe 标准线上卡费率页', url: 'https://stripe.com/pricing' },
      { label: 'Stripe 非营利组织费率折扣说明', url: 'https://support.stripe.com/questions/fee-discount-for-nonprofit-organizations' },
      { label: 'PayPal 公益与商户手续费表', url: 'https://www.paypal.com/us/webapps/mpp/merchant-fees' },
      { label: 'IRS 1771 号出版物（慈善捐赠凭证参考）', url: 'https://www.irs.gov/pub/irs-pdf/p1771.pdf' },
      { label: 'IRS 526 号出版物（慈善捐赠规则参考）', url: 'https://www.irs.gov/publications/p526' },
      { label: 'BBB Wise Giving Alliance 公益问责标准', url: 'https://give.org/charity-standards' },
      { label: 'Double the Donation 企业配捐统计', url: 'https://doublethedonation.com/matching-gift-statistics/' },
      { label: 'FTC 线上结账真实披露指引', url: 'https://www.ftc.gov/business-guidance' },
      { label: 'WooCommerce Donation 插件文档', url: 'https://woocommerce.com/products/donation-product-for-woocommerce/' },
      { label: 'W3C 表单标签无障碍指南', url: 'https://www.w3.org/WAI/tutorials/forms/' },
      { label: 'MDN Math.ceil 向上取整说明', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/ceil' },
      { label: '美联储 ACH 转账系统说明', url: 'https://www.federalreserve.gov/paymentsystems/fedach_about.htm' },
    ],
  },
};
