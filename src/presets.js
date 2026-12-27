/**
 * GiveBench 三套公益与品牌善因筹款预设及标准/缺陷捐款认捐 CSV 示例。
 */
export const PRESETS = [
  {
    id: 'community_food',
    labelEn: 'Community Food Drive',
    labelZh: '社区食物银行筹款',
    campaignName: 'Autumn Food Pantry Drive',
    goalUsd: 25000,
    baseGiftsUsd: 11200,
    matchCapUsd: 10000,
    matchRatioPct: 50,
    feePct: 2.9,
    feeFixedUsd: 0.30,
    coverFeeSharePct: 65,
    avgGiftUsd: 55,
    attachNotice: true,
    showGoalBar: true,
  },
  {
    id: 'watershed_cause',
    labelEn: '1% Cause Checkout Round-Up',
    labelZh: '电商结账零钱公益',
    campaignName: 'Clean Rivers Round-Up Fund',
    goalUsd: 15000,
    baseGiftsUsd: 8400,
    matchCapUsd: 5000,
    matchRatioPct: 100,
    feePct: 2.9,
    feeFixedUsd: 0.30,
    coverFeeSharePct: 40,
    avgGiftUsd: 25,
    attachNotice: true,
    showGoalBar: true,
  },
  {
    id: 'school_library',
    labelEn: 'School Library Annual Appeal',
    labelZh: '校园图书角年度募捐',
    campaignName: 'Spring Reading Room Appeal',
    goalUsd: 40000,
    baseGiftsUsd: 18500,
    matchCapUsd: 15000,
    matchRatioPct: 50,
    feePct: 2.5,
    feeFixedUsd: 0.30,
    coverFeeSharePct: 75,
    avgGiftUsd: 100,
    attachNotice: true,
    showGoalBar: true,
  },
];

export const CLEAN_CSV = `pledge_id,supporter_code,amount_usd,fee_covered,match_eligible,pledge_date,campaign_tag,notes
PLG-501,SUP-101,50,yes,yes,2026-11-01,autumn-food,Bank transfer verified
PLG-502,SUP-102,100,yes,yes,2026-11-02,autumn-food,Donor chose fee coverage
PLG-503,SUP-103,25,no,yes,2026-11-03,autumn-food,Standard checkout round-up
PLG-504,SUP-104,250,yes,yes,2026-11-04,autumn-food,Board sponsor matching pool
PLG-505,SUP-105,75,yes,no,2026-11-05,autumn-food,Recurring supporter pledge
PLG-506,SUP-106,40,no,yes,2026-11-06,autumn-food,Community event box
PLG-507,SUP-107,150,yes,yes,2026-11-07,autumn-food,Autumn newsletter gift
PLG-508,SUP-108,35,yes,yes,2026-11-08,autumn-food,Matched tier eligible`;

export const ISSUE_CSV = `pledge_id,supporter_code,amount_usd,fee_covered,match_eligible,pledge_date,campaign_tag,notes
PLG-601,SUP-201,100,yes,yes,2026-11-01,autumn-food,Valid baseline row
PLG-601,SUP-202,50,no,yes,2026-11-02,autumn-food,Duplicate pledge ID
PLG-603,SUP-203,-25,yes,yes,2026-11-03,autumn-food,Negative gift amount
PLG-604,,75,yes,no,2026-11-04,autumn-food,Missing supporter code
PLG-605,SUP-205,60,maybe,yes,2026-11-05,autumn-food,Invalid yes/no flag
PLG-606,SUP-206,120,yes,yes,2026-11-06,autumn-food,Donor donor@home.example
PLG-607,SUP-207,=SUM(A1:A2),yes,yes,2026-11-07,autumn-food,Formula risk cell`;
