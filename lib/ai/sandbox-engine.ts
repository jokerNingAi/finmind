import { round } from "@/lib/utils";
import type { SandboxParams, SandboxResult } from "@/lib/types";

export const defaultSandboxParams: SandboxParams = {
  interestRate: 4,
  reserveRequirement: 10,
  taxRate: 20,
  governmentSpending: 100,
  moneySupply: 200,
  exchangeRate: 7.2,
  priceLevel: 100,
  expectedInflation: 2,
  marginalPropensityToConsume: 0.7,
};

function multiplier(mpc: number, taxRate: number) {
  return 1 / (1 - mpc * (1 - taxRate / 100));
}

function simulateFiscalPolicy(
  params: SandboxParams,
  direction: "expansion" | "contraction",
) {
  const mpc = params.marginalPropensityToConsume;
  const t = params.taxRate / 100;
  const fiscalMultiplier = 1 / (1 - mpc * (1 - t));
  const spendingChange =
    direction === "expansion" ? params.governmentSpending * 0.1 : -params.governmentSpending * 0.1;
  const outputChange = spendingChange * fiscalMultiplier;
  const interestChange =
    direction === "expansion" ? params.interestRate * 0.12 : -params.interestRate * 0.08;
  const investmentChange =
    direction === "expansion" ? -interestChange * 6 : -interestChange * 6;

  const baselineOutput = params.moneySupply * 5;
  const baselineInterest = params.interestRate;
  const shiftedOutput = baselineOutput + outputChange;
  const shiftedInterest = baselineInterest + interestChange;

  const chartData = [];
  for (let index = 0; index <= 10; index += 1) {
    const output = baselineOutput - 90 + index * 20;
    chartData.push({
      name: `点${index}`,
      原IS: baselineInterest + (baselineOutput - output) * 0.012,
      新IS: shiftedInterest + (shiftedOutput - output) * 0.012,
      LM: baselineInterest + (output - baselineOutput) * 0.025,
    });
  }

  return {
    scenario: direction === "expansion" ? "扩张性财政政策" : "紧缩性财政政策",
    model: "IS-LM",
    summary:
      direction === "expansion"
        ? "政府支出增加推动 IS 曲线右移，产出上升但利率同步走高。"
        : "政府支出减少使 IS 曲线左移，产出下降并压低利率。",
    outputs: {
      fiscalMultiplier: round(fiscalMultiplier, 3),
      spendingChange: round(spendingChange, 2),
      outputChange: round(outputChange, 2),
      interestChange: round(interestChange, 2),
      investmentChange: round(investmentChange, 2),
      newOutput: round(baselineOutput + outputChange, 2),
      newInterest: round(baselineInterest + interestChange, 2),
    },
    chartData,
    tableData: [
      { 指标: "政府支出变化", 数值: round(spendingChange, 2) },
      { 指标: "财政乘数", 数值: round(fiscalMultiplier, 3) },
      { 指标: "产出变化", 数值: round(outputChange, 2) },
      { 指标: "利率变化", 数值: round(interestChange, 2) },
      { 指标: "投资挤出", 数值: round(investmentChange, 2) },
    ],
    steps: [
      `${direction === "expansion" ? "增加" : "减少"}政府支出 ${round(Math.abs(spendingChange), 2)} 个单位，直接提高总需求。`,
      `乘数 ${round(fiscalMultiplier, 3)} 使初始支出变化放大，产出预计变化 ${round(outputChange, 2)}。`,
      `货币需求随收入上升，LM 不变时利率上升约 ${round(interestChange, 2)}。`,
      `利率上升挤出部分私人投资，削弱财政政策净效果约 ${round(Math.abs(investmentChange), 2)}。`,
    ],
    risks: [
      "挤出效应会降低扩张政策的总净效果。",
      "若经济接近充分就业，产出增长将主要体现为价格上涨。",
      "长期财政扩张可能推高债务和风险溢价。",
    ],
  };
}

function simulateMonetaryPolicy(
  params: SandboxParams,
  direction: "easing" | "tightening",
) {
  const reserveRatio = params.reserveRequirement / 100;
  const moneyMultiplier = 1 / reserveRatio;
  const moneySupplyChange =
    direction === "easing" ? params.moneySupply * 0.08 : -params.moneySupply * 0.08;
  const interestChange =
    direction === "easing" ? -params.interestRate * 0.12 : params.interestRate * 0.12;
  const investmentChange =
    direction === "easing" ? -interestChange * 5.5 : -interestChange * 5.5;
  const outputChange = investmentChange * multiplier(
    params.marginalPropensityToConsume,
    params.taxRate,
  );
  const m2Change = moneySupplyChange * moneyMultiplier;

  const baselineOutput = params.moneySupply * 5;
  const chartData = [];
  for (let index = 0; index <= 10; index += 1) {
    const output = baselineOutput - 90 + index * 20;
    chartData.push({
      name: `点${index}`,
      原LM: params.interestRate + (output - baselineOutput) * 0.025,
      新LM: params.interestRate + interestChange + (output - baselineOutput) * 0.025,
      IS: params.interestRate + (baselineOutput - output) * 0.012,
    });
  }

  return {
    scenario: direction === "easing" ? "宽松货币政策" : "紧缩货币政策",
    model: "IS-LM",
    summary:
      direction === "easing"
        ? "货币扩张推动 LM 曲线右移，利率下降并刺激投资与产出。"
        : "货币收缩推动 LM 曲线左移，利率上升并抑制投资与产出。",
    outputs: {
      moneyMultiplier: round(moneyMultiplier, 2),
      baseMoneyChange: round(moneySupplyChange, 2),
      m2Change: round(m2Change, 2),
      interestChange: round(interestChange, 2),
      investmentChange: round(investmentChange, 2),
      outputChange: round(outputChange, 2),
    },
    chartData,
    tableData: [
      { 指标: "基础货币变化", 数值: round(moneySupplyChange, 2) },
      { 指标: "货币乘数", 数值: round(moneyMultiplier, 2) },
      { 指标: "M2变化", 数值: round(m2Change, 2) },
      { 指标: "利率变化", 数值: round(interestChange, 2) },
      { 指标: "产出变化", 数值: round(outputChange, 2) },
    ],
    steps: [
      `${direction === "easing" ? "降低" : "提高"}准备金率至 ${params.reserveRequirement}%，货币乘数约 ${round(moneyMultiplier, 2)}。`,
      `基础货币变化 ${round(moneySupplyChange, 2)}，信用派生后 M2 预计变化 ${round(m2Change, 2)}。`,
      `货币市场宽松使利率变化 ${round(interestChange, 2)}，刺激投资变化 ${round(investmentChange, 2)}。`,
      `投资通过乘数传导，产出预计变化 ${round(outputChange, 2)}。`,
    ],
    risks: [
      "若信贷需求不足，宽松政策可能陷入流动性陷阱。",
      "货币扩张在中长期可能转化为通胀压力。",
      "全球资本流动会削弱小国开放经济的独立性。",
    ],
  };
}

function simulateExchangeRate(params: SandboxParams, depreciation: boolean) {
  const changePercent = depreciation ? -10 : 10;
  const newRate = params.exchangeRate * (1 + changePercent / 100);
  const exportChange = depreciation ? 8 : -8;
  const importChange = depreciation ? -6 : 6;
  const netExportChange = exportChange - importChange;

  const chartData = [
    { name: "第1期", 出口: 100, 进口: 100, 净出口: 0 },
    { name: "第2期", 出口: 100 + exportChange / 2, 进口: 100 + importChange / 2, 净出口: (exportChange - importChange) / 2 },
    { name: "第3期", 出口: 100 + exportChange, 进口: 100 + importChange, 净出口: netExportChange },
    { name: "第4期", 出口: 100 + exportChange * 1.1, 进口: 100 + importChange * 0.9, 净出口: netExportChange * 1.1 },
  ];

  return {
    scenario: depreciation ? "本币贬值" : "本币升值",
    model: "国际收支-短期弹性",
    summary: depreciation
      ? "本币贬值短期改善出口竞争力，但存在 J 曲线时滞。"
      : "本币升值削弱出口竞争力，可能收窄贸易顺差。",
    outputs: {
      newExchangeRate: round(newRate, 2),
      exportChange: round(exportChange, 2),
      importChange: round(importChange, 2),
      netExportChange: round(netExportChange, 2),
      tradeBalanceChange: round(netExportChange, 2),
    },
    chartData,
    tableData: [
      { 指标: "汇率变化", 数值: round(changePercent, 2) },
      { 指标: "出口变化", 数值: round(exportChange, 2) },
      { 指标: "进口变化", 数值: round(importChange, 2) },
      { 指标: "净出口变化", 数值: round(netExportChange, 2) },
    ],
    steps: [
      `汇率${depreciation ? "贬值" : "升值"}约 ${Math.abs(round(changePercent, 2))}%，本币计价商品相对价格发生变化。`,
      `出口预计变化 ${round(exportChange, 2)}%，进口预计变化 ${round(importChange, 2)}%。`,
      `净出口变化 ${round(netExportChange, 2)}%，但短期存在 J 曲线效应。`,
    ],
    risks: [
      "马歇尔-勒纳条件未满足时，贬值短期可能恶化贸易收支。",
      "进口成本上升会传导到国内通胀。",
      "竞争性贬值可能引发贸易伙伴反制。",
    ],
  };
}

function simulatePhillipsCurve(params: SandboxParams) {
  const expected = params.expectedInflation;
  const naturalUnemployment = 5;
  const chartData = [];
  for (let index = 0; index <= 10; index += 1) {
    const unemployment = 2 + index * 0.8;
    chartData.push({
      name: `点${index}`,
      短期通胀: round(expected + 8 - 0.9 * unemployment, 2),
      长期通胀: expected,
    });
  }

  return {
    scenario: "菲利普斯曲线推演",
    model: "短期与长期菲利普斯曲线",
    summary: "短期存在通胀与失业权衡，长期菲利普斯曲线在自然失业率处垂直。",
    outputs: {
      naturalUnemployment,
      expectedInflation: expected,
      shortRunSlope: -0.9,
      longRunSlope: 0,
    },
    chartData,
    tableData: [
      { 指标: "预期通胀", 数值: expected },
      { 指标: "自然失业率", 数值: naturalUnemployment },
      { 指标: "短期权衡", 数值: "存在" },
      { 指标: "长期权衡", 数值: "不存在" },
    ],
    steps: [
      "短期中，通胀与失业率存在负相关权衡。",
      "预期通胀上升会推动短期菲利普斯曲线整体上移。",
      "长期菲利普斯曲线在自然失业率处垂直，货币扩张只改变价格水平。",
    ],
    risks: [
      "忽略预期会使政策效果被高估。",
      "供给冲击会同时推高通胀和失业，形成滞胀。",
    ],
  };
}

export function runSandboxScenario(
  scenario: string,
  input: Partial<SandboxParams> = {},
): SandboxResult {
  const params: SandboxParams = {
    ...defaultSandboxParams,
    ...input,
  };

  if (scenario === "expansion_fiscal") {
    return { ...simulateFiscalPolicy(params, "expansion"), inputs: params };
  }

  if (scenario === "contraction_fiscal") {
    return { ...simulateFiscalPolicy(params, "contraction"), inputs: params };
  }

  if (scenario === "monetary_easing") {
    return { ...simulateMonetaryPolicy(params, "easing"), inputs: params };
  }

  if (scenario === "monetary_tightening") {
    return { ...simulateMonetaryPolicy(params, "tightening"), inputs: params };
  }

  if (scenario === "currency_depreciation") {
    return { ...simulateExchangeRate(params, true), inputs: params };
  }

  if (scenario === "currency_appreciation") {
    return { ...simulateExchangeRate(params, false), inputs: params };
  }

  if (scenario === "phillips_curve") {
    return { ...simulatePhillipsCurve(params), inputs: params };
  }

  return {
    scenario: "自定义经济沙盘",
    model: "综合推演",
    summary: "当前参数下完成基础均衡推演。",
    inputs: params,
    outputs: {
      fiscalMultiplier: round(
        multiplier(params.marginalPropensityToConsume, params.taxRate),
        3,
      ),
      moneyMultiplier: round(100 / params.reserveRequirement, 2),
      realInterestRate: round(params.interestRate - params.expectedInflation, 2),
      priceLevel: params.priceLevel,
    },
    chartData: [
      { name: "消费", 数值: 100 },
      { name: "投资", 数值: 80 },
      { name: "政府支出", 数值: params.governmentSpending },
      { name: "净出口", 数值: 20 },
    ],
    tableData: [
      { 指标: "财政乘数", 数值: round(multiplier(params.marginalPropensityToConsume, params.taxRate), 3) },
      { 指标: "货币乘数", 数值: round(100 / params.reserveRequirement, 2) },
      { 指标: "实际利率", 数值: round(params.interestRate - params.expectedInflation, 2) },
    ],
    steps: [
      "根据当前参数计算财政乘数与货币乘数。",
      "将名义利率调整为实际利率。",
      "对总需求四部门进行基础构成分析。",
    ],
    risks: [
      "简化模型忽略预期、资产价格和开放经济反馈。",
      "参数校准需要结合实际数据和政策环境。",
    ],
  };
}
