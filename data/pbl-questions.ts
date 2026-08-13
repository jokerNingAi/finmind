export interface PBLQuestion {
  id: string;
  moduleId: string;
  question: string;
  shortQuestion: string;
  difficulty: "入门" | "进阶" | "高阶";
  relatedTopics: string[];
}

export const pblQuestions: PBLQuestion[] = [
  {
    id: "pbl-1",
    moduleId: "module-1",
    question: "为什么一杯奶茶从 10 元涨到 15 元，买的人反而更多了？",
    shortQuestion: "奶茶涨价为什么反而更抢手？",
    difficulty: "入门",
    relatedTopics: ["需求定律", "弹性", "炫耀性消费", "市场均衡"],
  },
  {
    id: "pbl-2",
    moduleId: "module-2",
    question: "为什么“双十一”打折，你反而花得更多？",
    shortQuestion: "打折为什么让我花更多？",
    difficulty: "入门",
    relatedTopics: ["消费者选择", "预算约束", "消费者剩余", "心理账户"],
  },
  {
    id: "pbl-3",
    moduleId: "module-3",
    question: "为什么中国新能源车越降价越赚钱？",
    shortQuestion: "降价怎么还能更赚钱？",
    difficulty: "进阶",
    relatedTopics: ["规模经济", "寡头博弈", "价格歧视", "成本结构"],
  },
  {
    id: "pbl-4",
    moduleId: "module-4",
    question: "为什么二手车市场会出现“劣币驱逐良币”？",
    shortQuestion: "二手车为什么越卖越差？",
    difficulty: "进阶",
    relatedTopics: ["逆向选择", "信息不对称", "信号发送", "市场失灵"],
  },
  {
    id: "pbl-5",
    moduleId: "module-5",
    question: "GDP 涨了 5%，为什么我感觉没变有钱？",
    shortQuestion: "GDP 增长怎么跟我无关？",
    difficulty: "入门",
    relatedTopics: ["GDP", "实际收入", "分配", "价格指数"],
  },
  {
    id: "pbl-6",
    moduleId: "module-6",
    question: "为什么银行只有 100 万存款，却能放出 500 万贷款？",
    shortQuestion: "银行怎么凭空多出 400 万？",
    difficulty: "入门",
    relatedTopics: ["部分准备金", "货币乘数", "存款创造", "金融中介"],
  },
  {
    id: "pbl-7",
    moduleId: "module-7",
    question: "为什么“股神”巴菲特也跑不赢指数基金？",
    shortQuestion: "专业投资者为何难胜指数？",
    difficulty: "进阶",
    relatedTopics: ["有效市场假说", "主动投资", "指数投资", "风险收益"],
  },
  {
    id: "pbl-8",
    moduleId: "module-8",
    question: "为什么美联储加息，全球股市都会抖三抖？",
    shortQuestion: "美联储一加息全球都紧张？",
    difficulty: "高阶",
    relatedTopics: ["利率传导", "资本流动", "汇率", "风险偏好"],
  },
  {
    id: "pbl-9",
    moduleId: "module-9",
    question: "为什么印钱不能解决所有经济问题？",
    shortQuestion: "多印钱不是更简单吗？",
    difficulty: "进阶",
    relatedTopics: ["通胀", "货币数量论", "预期", "菲利普斯曲线"],
  },
  {
    id: "pbl-10",
    moduleId: "module-10",
    question: "为什么经济总是“繁荣→衰退→复苏→再繁荣”？",
    shortQuestion: "经济为什么逃不开周期？",
    difficulty: "高阶",
    relatedTopics: ["经济周期", "AD-AS", "索洛模型", "冲击传播"],
  },
  {
    id: "pbl-11",
    moduleId: "module-11",
    question: "政府借了那么多钱，到底谁来还？",
    shortQuestion: "政府债务真的要还吗？",
    difficulty: "高阶",
    relatedTopics: ["财政赤字", "国债", "挤出效应", "债务可持续性"],
  },
  {
    id: "pbl-12",
    moduleId: "module-12",
    question: "为什么人民币一贬值，你的海淘包裹就贵了？",
    shortQuestion: "汇率怎么影响我的购物车？",
    difficulty: "高阶",
    relatedTopics: ["汇率", "国际收支", "购买力平价", "输入性通胀"],
  },
];

export function getPBLQuestion(id: string) {
  return pblQuestions.find((question) => question.id === id);
}

export function getPBLQuestionByModule(moduleId: string) {
  return pblQuestions.find((question) => question.moduleId === moduleId);
}
