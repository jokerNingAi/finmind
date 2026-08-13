import { getKnowledgePointsByModule } from "./knowledge-points";

export type ModuleCategory = "微观" | "宏观" | "金融";

export interface LearningModule {
  id: string;
  order: number;
  title: string;
  subtitle: string;
  category: ModuleCategory;
  description: string;
  chapters: string[];
  books: string[];
  pblQuestionId: string;
  icon: string;
  color: string;
  difficulty: "入门" | "进阶" | "高阶";
  topicIds: string[];
  knowledgePointCount: number;
  estimatedMinutes: number;
}

const moduleSeeds: Array<
  Omit<LearningModule, "topicIds" | "knowledgePointCount" | "estimatedMinutes">
> = [
  {
    id: "module-1",
    order: 1,
    title: "经济学思维与市场基础",
    subtitle: "稀缺、选择与供需机制",
    category: "微观",
    description: "从经济学十大原理出发，建立供需、弹性与市场均衡的基本分析框架。",
    chapters: ["曼昆微观第1-4章"],
    books: ["曼昆《经济学原理：微观经济学分册》第8版"],
    pblQuestionId: "pbl-1",
    icon: "Scale",
    color: "#e94560",
    difficulty: "入门",
  },
  {
    id: "module-2",
    order: 2,
    title: "消费者选择与福利分析",
    subtitle: "效用、剩余与税收归宿",
    category: "微观",
    description: "理解消费者如何选择、市场如何创造剩余，以及政府政策如何影响福利。",
    chapters: ["曼昆微观第5-7、12-13、21章"],
    books: ["曼昆《经济学原理：微观经济学分册》第8版"],
    pblQuestionId: "pbl-2",
    icon: "ShoppingBag",
    color: "#e94560",
    difficulty: "入门",
  },
  {
    id: "module-3",
    order: 3,
    title: "市场结构与博弈",
    subtitle: "竞争、垄断与策略互动",
    category: "微观",
    description: "比较不同市场结构，并用博弈论理解寡头竞争与策略行为。",
    chapters: ["曼昆微观第14-20章"],
    books: ["曼昆《经济学原理：微观经济学分册》第8版"],
    pblQuestionId: "pbl-3",
    icon: "Network",
    color: "#e94560",
    difficulty: "进阶",
  },
  {
    id: "module-4",
    order: 4,
    title: "市场失灵与信息经济",
    subtitle: "外部性、公共品与信息不对称",
    category: "微观",
    description: "分析外部性、公共物品、公共资源与信息不对称如何导致市场失灵。",
    chapters: ["曼昆微观第8-11、22章"],
    books: ["曼昆《经济学原理：微观经济学分册》第8版"],
    pblQuestionId: "pbl-4",
    icon: "TriangleAlert",
    color: "#e94560",
    difficulty: "进阶",
  },
  {
    id: "module-5",
    order: 5,
    title: "宏观经济指标与核算",
    subtitle: "GDP、CPI、失业与通胀",
    category: "宏观",
    description: "掌握国民收入核算、价格指数与失业率等核心宏观指标。",
    chapters: ["曼昆宏观第1-5章"],
    books: ["曼昆《经济学原理：宏观经济学分册》第8版"],
    pblQuestionId: "pbl-5",
    icon: "BarChart3",
    color: "#0f766e",
    difficulty: "入门",
  },
  {
    id: "module-6",
    order: 6,
    title: "货币、银行与金融体系",
    subtitle: "货币创造、金融中介与利率",
    category: "金融",
    description: "理解货币本质、银行体系、金融中介和利率行为。",
    chapters: ["米什金第1-6章", "曼昆宏观第11章"],
    books: ["米什金《货币金融学》第12版", "曼昆《经济学原理：宏观经济学分册》第8版"],
    pblQuestionId: "pbl-6",
    icon: "Landmark",
    color: "#7c3aed",
    difficulty: "入门",
  },
  {
    id: "module-7",
    order: 7,
    title: "金融市场与资产定价",
    subtitle: "股票债券、利率结构与有效市场",
    category: "金融",
    description: "分析股票与债券市场、利率期限结构、有效市场假说与风险收益。",
    chapters: ["米什金第7-11章"],
    books: ["米什金《货币金融学》第12版"],
    pblQuestionId: "pbl-7",
    icon: "CandlestickChart",
    color: "#7c3aed",
    difficulty: "进阶",
  },
  {
    id: "module-8",
    order: 8,
    title: "央行与货币政策",
    subtitle: "央行、货币创造与 IS-LM",
    category: "金融",
    description: "掌握央行职能、货币政策工具、货币供给过程与 IS-LM 模型。",
    chapters: ["米什金第12-16章", "曼昆宏观第11-12章"],
    books: ["米什金《货币金融学》第12版", "曼昆《经济学原理：宏观经济学分册》第8版"],
    pblQuestionId: "pbl-8",
    icon: "Banknote",
    color: "#7c3aed",
    difficulty: "高阶",
  },
  {
    id: "module-9",
    order: 9,
    title: "通胀、失业与菲利普斯曲线",
    subtitle: "通胀成因、自然失业率与权衡",
    category: "宏观",
    description: "结合宏观和货币金融学，理解通胀、失业与短期政策权衡。",
    chapters: ["曼昆宏观第6-9章", "米什金第24章"],
    books: ["曼昆《经济学原理：宏观经济学分册》第8版", "米什金《货币金融学》第12版"],
    pblQuestionId: "pbl-9",
    icon: "Activity",
    color: "#0f766e",
    difficulty: "进阶",
  },
  {
    id: "module-10",
    order: 10,
    title: "经济波动与增长",
    subtitle: "AD-AS、经济周期与索洛模型",
    category: "宏观",
    description: "用 AD-AS、经济周期和增长模型解释经济波动与长期增长。",
    chapters: ["曼昆宏观第10-13章"],
    books: ["曼昆《经济学原理：宏观经济学分册》第8版"],
    pblQuestionId: "pbl-10",
    icon: "TrendingUp",
    color: "#0f766e",
    difficulty: "高阶",
  },
  {
    id: "module-11",
    order: 11,
    title: "财政政策与公共债务",
    subtitle: "财政工具、挤出效应与国债",
    category: "宏观",
    description: "理解财政政策、税收乘数、挤出效应、公共债务与拉弗曲线。",
    chapters: ["曼昆宏观第14-16章", "米什金第16章"],
    books: ["曼昆《经济学原理：宏观经济学分册》第8版", "米什金《货币金融学》第12版"],
    pblQuestionId: "pbl-11",
    icon: "FileText",
    color: "#0f766e",
    difficulty: "高阶",
  },
  {
    id: "module-12",
    order: 12,
    title: "国际金融、汇率与金融危机",
    subtitle: "汇率、国际收支与金融稳定",
    category: "金融",
    description: "掌握汇率决定、国际收支、三元悖论、金融危机与金融监管。",
    chapters: ["曼昆宏观第17-18章", "米什金第17-25章"],
    books: ["曼昆《经济学原理：宏观经济学分册》第8版", "米什金《货币金融学》第12版"],
    pblQuestionId: "pbl-12",
    icon: "Globe2",
    color: "#7c3aed",
    difficulty: "高阶",
  },
];

export const modules: LearningModule[] = moduleSeeds.map((seed) => {
  const points = getKnowledgePointsByModule(seed.id);
  return {
    ...seed,
    topicIds: points.map((point) => point.id),
    knowledgePointCount: points.length,
    estimatedMinutes: points.reduce((sum, point) => sum + point.estimatedMinutes, 0),
  };
});

export function getModule(id: string) {
  return modules.find((module) => module.id === id);
}

export function getModulesByCategory(category: ModuleCategory) {
  return modules.filter((module) => module.category === category);
}

export const moduleCategories: ModuleCategory[] = ["微观", "宏观", "金融"];
