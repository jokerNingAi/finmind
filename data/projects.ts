export interface ProjectTask {
  id: string;
  title: string;
  description: string;
  estimatedMinutes: number;
}

export interface ProjectDefinition {
  id: string;
  order: number;
  title: string;
  subtitle: string;
  level: "入门" | "进阶" | "高阶" | "综合";
  description: string;
  goals: string[];
  tasks: ProjectTask[];
  requiredKnowledge: string[];
  aiRole: string;
  deliverable: string;
  referenceDraft: string;
}

export const projects: ProjectDefinition[] = [
  {
    id: "project-1",
    order: 1,
    title: "经济体检报告",
    subtitle: "用宏观指标为一个经济体做诊断",
    level: "入门",
    description: "选择一个国家，收集 GDP、CPI、失业率、M2 增速、利率等数据，用图表和宏观框架完成一份经济体检。",
    goals: ["掌握核心宏观指标", "学会用图表表达数据", "训练结构化诊断逻辑"],
    tasks: [
      { id: "p1-1", title: "选择国家并确定报告框架", description: "选择中国、美国或日本，列出分析维度。", estimatedMinutes: 25 },
      { id: "p1-2", title: "收集与整理数据", description: "整理近三年 GDP、CPI、失业率、M2、利率数据。", estimatedMinutes: 60 },
      { id: "p1-3", title: "生成可视化图表", description: "用平台图表工具绘制趋势图和对比图。", estimatedMinutes: 40 },
      { id: "p1-4", title: "撰写诊断报告", description: "按总需求、通胀、就业和金融条件写出诊断。", estimatedMinutes: 90 },
      { id: "p1-5", title: "提交并获取 AI 反馈", description: "提交报告，请 AI 检查逻辑与数据使用。", estimatedMinutes: 30 },
    ],
    requiredKnowledge: ["module-5", "module-9", "module-10"],
    aiRole: "提供数据模板、检验分析逻辑、给出修改建议。",
    deliverable: "一份图文并茂的经济体检报告。",
    referenceDraft: "围绕“增长、通胀、就业、金融条件”四部分展开，每个判断都附数据证据与政策含义。",
  },
  {
    id: "project-2",
    order: 2,
    title: "货币政策沙盘推演",
    subtitle: "扮演央行行长设计政策组合",
    level: "进阶",
    description: "面对“经济下行 + 通胀温和”的局面，设计一套货币政策组合拳，并推演其对 GDP、就业和资产价格的影响。",
    goals: ["理解货币政策工具", "训练政策权衡思维", "学会沙盘推演与反事实分析"],
    tasks: [
      { id: "p2-1", title: "判断经济形势", description: "根据给定数据识别产出缺口和通胀压力。", estimatedMinutes: 30 },
      { id: "p2-2", title: "设计政策组合", description: "选择利率、准备金率、公开市场操作等工具。", estimatedMinutes: 40 },
      { id: "p2-3", title: "运行沙盘推演", description: "用 AI 沙盘调整参数，观察传导结果。", estimatedMinutes: 50 },
      { id: "p2-4", title: "撰写政策方案书", description: "说明目标、工具、传导路径和风险。", estimatedMinutes: 90 },
      { id: "p2-5", title: "接受评审委员会质询", description: "由 AI 扮演委员会指出方案漏洞。", estimatedMinutes: 40 },
    ],
    requiredKnowledge: ["module-8", "module-9", "module-11"],
    aiRole: "扮演“政策评审委员会”，质疑方案漏洞并提供改进建议。",
    deliverable: "政策方案书 + 推演结果分析。",
    referenceDraft: "先明确政策目标，再选择中间目标与工具，最后分析利率、信贷、汇率和预期四条传导路径。",
  },
  {
    id: "project-3",
    order: 3,
    title: "金融危机复盘",
    subtitle: "用金融脆弱性理论拆解真实危机",
    level: "进阶",
    description: "选择 2008 次贷危机、2023 硅谷银行或 1997 亚洲金融风暴，完成危机时间线、因果链和政策反思。",
    goals: ["理解金融脆弱性", "训练历史案例研究", "掌握危机传播机制"],
    tasks: [
      { id: "p3-1", title: "选择危机案例", description: "选择一次真实危机并界定时间范围。", estimatedMinutes: 20 },
      { id: "p3-2", title: "整理危机时间线", description: "标记关键事件与政策响应。", estimatedMinutes: 50 },
      { id: "p3-3", title: "构建因果链", description: "用米什金框架梳理资产泡沫、杠杆与挤兑。", estimatedMinutes: 70 },
      { id: "p3-4", title: "撰写政策反思报告", description: "评估央行与监管应对，提出改进建议。", estimatedMinutes: 80 },
      { id: "p3-5", title: "AI 补充遗漏视角", description: "请 AI 检查遗漏的分析角度。", estimatedMinutes: 30 },
    ],
    requiredKnowledge: ["module-6", "module-7", "module-12"],
    aiRole: "提供历史数据、检验因果逻辑、补充被遗漏的分析角度。",
    deliverable: "危机时间线 + 因果链分析图 + 政策反思报告。",
    referenceDraft: "按“脆弱性积累—触发事件—恐慌扩散—政策介入—事后改革”五阶段复盘。",
  },
  {
    id: "project-4",
    order: 4,
    title: "投资组合分析报告",
    subtitle: "用 CAPM 与分散化构建配置逻辑",
    level: "高阶",
    description: "构建包含股票、债券、基金、商品的投资组合，用 CAPM、有效市场假说和风险分散理论论证配置逻辑。",
    goals: ["掌握资产定价基础", "理解风险分散", "训练组合配置表达"],
    tasks: [
      { id: "p4-1", title: "确定风险偏好与约束", description: "设定目标收益、风险承受和期限。", estimatedMinutes: 25 },
      { id: "p4-2", title: "选择资产类别", description: "配置股票、债券、基金和商品。", estimatedMinutes: 35 },
      { id: "p4-3", title: "计算收益与风险", description: "估算预期收益、波动率和相关性。", estimatedMinutes: 60 },
      { id: "p4-4", title: "生成收益-风险散点图", description: "用图表工具展示组合边界。", estimatedMinutes: 40 },
      { id: "p4-5", title: "撰写分析报告", description: "说明理论依据、数据支撑和风险提示。", estimatedMinutes: 90 },
    ],
    requiredKnowledge: ["module-7", "module-9"],
    aiRole: "协助生成交互式收益-风险散点图，检查配置逻辑。",
    deliverable: "投资分析报告，含理论依据、数据支撑与风险提示。",
    referenceDraft: "用 CAPM 说明必要收益率，用有效前沿说明分散化收益，用有效市场假说讨论主动管理空间。",
  },
  {
    id: "project-5",
    order: 5,
    title: "政策辩论赛",
    subtitle: "为正反方撰写辩词并接受 AI 反驳",
    level: "高阶",
    description: "选择一个争议性经济政策，撰写正反方辩词，并让 AI 扮演对方辩手实时反驳。",
    goals: ["训练政策分析", "培养批判性思维", "提升学术表达"],
    tasks: [
      { id: "p5-1", title: "确定辩题", description: "选择是否对富人加税、央行购买 ETF 等议题。", estimatedMinutes: 20 },
      { id: "p5-2", title: "收集正反方论据", description: "从效率、公平、可行性角度整理论据。", estimatedMinutes: 60 },
      { id: "p5-3", title: "撰写正反方辩词", description: "每方包含立论、论证和结辩。", estimatedMinutes: 80 },
      { id: "p5-4", title: "与 AI 模拟辩论", description: "请 AI 扮演对方辩手实时反驳。", estimatedMinutes: 45 },
      { id: "p5-5", title: "提交并获取裁判点评", description: "由 AI 综合评分。", estimatedMinutes: 30 },
    ],
    requiredKnowledge: ["module-2", "module-11", "module-12"],
    aiRole: "扮演对方辩手，实时反驳你的论点，并作为裁判综合评分。",
    deliverable: "正反方辩词 + 裁判点评。",
    referenceDraft: "每个论点都给出“主张—证据—反驳—回应”，避免只列观点不回应反方。",
  },
  {
    id: "project-6",
    order: 6,
    title: "宏观经济年度展望",
    subtitle: "综合三本教材撰写下一年度展望",
    level: "综合",
    description: "综合运用微观、宏观和货币金融知识，撰写下一年度宏观经济展望，包含增长、通胀、政策与风险。",
    goals: ["整合三本教材知识", "训练宏观预测表达", "建立完整研究框架"],
    tasks: [
      { id: "p6-1", title: "确定报告框架", description: "设计增长、通胀、政策、风险四部分。", estimatedMinutes: 30 },
      { id: "p6-2", title: "梳理数据与假设", description: "收集关键数据并设定基准情景。", estimatedMinutes: 70 },
      { id: "p6-3", title: "完成分模块分析", description: "分别分析消费、投资、货币金融与外部环境。", estimatedMinutes: 120 },
      { id: "p6-4", title: "撰写年度展望", description: "给出增长预测、通胀判断、政策预判和风险提示。", estimatedMinutes: 120 },
      { id: "p6-5", title: "AI 模拟审稿", description: "检查逻辑一致性并修改。", estimatedMinutes: 40 },
    ],
    requiredKnowledge: ["module-5", "module-8", "module-9", "module-10", "module-11", "module-12"],
    aiRole: "提供数据支持、检验逻辑一致性、模拟审稿人给出修改意见。",
    deliverable: "下一年度宏观经济展望报告。",
    referenceDraft: "使用情景分析，区分基准、上行和下行风险，并明确政策假设。",
  },
];

export function getProject(id: string) {
  return projects.find((project) => project.id === id);
}
