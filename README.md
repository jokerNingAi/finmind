# FinMind · 金融经济学 AI 深度研习平台

FinMind 是一个面向金融专硕（MF）研究生的全栈 AI 学习平台。它把三本核心教材、RAG 智能问答、个性化学习路径、SM-2 间隔重复、费曼学习法、问题式学习与项目式学习整合在同一个产品里。

## 核心能力

- 智能导师：基于 RAG 检索教材内容，按“通俗直觉 → 学术定义 → 公式推导 → 时事案例”回答，并标注引用来源。
- 学习规划师：根据进度、错题、闪卡到期情况生成今日任务和本周计划。
- 案例工程师：IS-LM、货币政策、汇率、菲利普斯曲线等交互式经济沙盘。
- 费曼挑战：AI 从准确性、通俗性、完整性、逻辑性四个维度评分。
- 间隔重复：SM-2 算法、3D 翻转卡、主动回忆和遗忘曲线。
- 知识体系：12 个主题模块，覆盖曼昆微观 22 章、曼昆宏观 18 章、米什金 25 章。
- 项目式学习：6 个递进式实战项目，从经济体检到宏观年度展望。

## 技术栈

- 前端：Next.js 15 App Router、TypeScript、Tailwind CSS 4、shadcn/ui、Lucide、Zustand
- 可视化：Recharts、React Flow、D3
- 编辑器与渲染：Tiptap、react-markdown、remark-gfm、KaTeX
- 后端：Next.js API Routes、Supabase Auth/Storage/PostgreSQL/pgvector、Prisma
- AI：智谱 GLM-4-Flash、Embedding-3、Vercel AI SDK、LangChain.js、pdf-parse
- 部署：Vercel + Supabase

## 项目结构

```text
finmind/
├── app/                    # App Router 页面与 API Routes
│   ├── modules/            # 12 个主题模块与知识点页面
│   ├── ai-chat/            # AI RAG 对话
│   ├── ai-tutor/           # AI 学习路径
│   ├── ai-sandbox/         # 经济沙盘
│   ├── quiz/               # 测验中心
│   ├── flashcards/         # 闪卡复习
│   ├── feynman/            # 费曼中心
│   ├── projects/           # 项目式学习
│   ├── notes/              # Tiptap 笔记
│   ├── progress/           # 学习进度
│   ├── mindmap/            # 知识图谱
│   ├── exam/               # 模拟考试
│   ├── bookmarks/          # 收藏夹
│   ├── pomodoro/           # 番茄钟
│   └── api/                # Chat/RAG/学习路径/沙盘等接口
├── components/             # 布局、知识、AI、测验、闪卡、项目等组件
├── data/                   # 12 模块、知识点、题库、闪卡、项目数据
├── lib/                    # AI、RAG、Supabase、SM-2、沙盘引擎
├── prisma/schema.prisma    # Prisma 数据模型
├── supabase/migrations/    # pgvector 与 RLS 迁移
├── scripts/rag-ingest.ts   # PDF 向量化入库脚本
├── middleware.ts           # Supabase 会话刷新
└── .env.local              # 本地环境变量
```

## 环境要求

- Node.js 20.11 或更高版本
- npm 或 pnpm
- Supabase 免费项目
- 智谱 AI API Key

## 本地启动

### 1. 安装依赖

```bash
npm install
```

或使用 pnpm：

```bash
pnpm install
```

### 2. 配置环境变量

复制 `.env.example` 为 `.env.local`，并填入真实值：

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=你的-anon-key
SUPABASE_SERVICE_ROLE_KEY=你的-service-role-key

ZHIPU_API_KEY=你的智谱-API-Key
ZHIPU_BASE_URL=https://open.bigmodel.cn/api/paas/v4
ZHIPU_MODEL=glm-4-flash
ZHIPU_EMBEDDING_MODEL=embedding-3

DATABASE_URL=postgresql://postgres.xxxx:密码@aws-0-xxxx.pooler.supabase.com:5432/postgres
DIRECT_URL=postgresql://postgres.xxxx:密码@aws-0-xxxx.supabase.com:5432/postgres
```

### 3. 初始化数据库

先安装 Prisma Client：

```bash
npx prisma generate
```

创建普通业务表：

```bash
npx prisma db push
```

然后在 Supabase SQL Editor 中依次执行：

1. `supabase/migrations/20260813100000_init.sql`
2. `supabase/migrations/20260813100001_rls.sql`

`20260813100000_init.sql` 会启用 `vector` 扩展，为 `knowledge_chunks` 添加 `vector(1024)` 列、HNSW 索引和 `match_knowledge_chunks` 检索函数。

### 4. 导入教材 PDF

确保已经完成向量迁移，然后运行：

```bash
npx tsx scripts/rag-ingest.ts -- --file "D:/下载/曼昆《经济学原理》（微观经济学分册）（第8版）1-compressed.pdf" --sourceBook "曼昆《微观经济学分册》第8版" --chapter "第1章" --moduleId 1 --depthLevel "教材"
```

也可以分章节多次运行。参数：

- `--file`：PDF 绝对路径
- `--sourceBook`：教材名称
- `--chapter`：章节
- `--moduleId`：模块编号，例如 1-12
- `--depthLevel`：通识、教材、考研、前沿
- `--pageRange`：可选页码范围

### 5. 启动开发服务器

```bash
npm run dev
```

打开 `http://localhost:3000`。

没有配置智谱 Key 或 Supabase 时，平台仍可浏览页面和本地沙盘；AI 回答、费曼评估和学习路径会使用本地降级逻辑。

## 部署到 Vercel

1. 将 `finmind` 目录推送到 GitHub、GitLab 或 Bitbucket。
2. 在 Vercel 中导入该仓库。
3. 构建命令使用默认的 `next build`。
4. 在 Vercel 项目设置中配置与 `.env.local` 相同的环境变量。
5. 部署完成后，Supabase 的 `site_url` 和 `additional_redirect_urls` 需要加入 Vercel 域名。

Supabase 免费计划已经包含 PostgreSQL、Auth、Storage 和 pgvector，Vercel Hobby 计划可免费托管 Next.js。

## 主要 API

- `POST /api/chat`：RAG 对话
- `POST /api/learning-path`：生成个性化学习路径
- `POST /api/sandbox`：经济沙盘推演
- `POST /api/quiz`：出题
- `POST /api/flashcards`：SM-2 复习调度
- `POST /api/feynman`：费曼解释评分
- `POST /api/project`：项目成果评审
- `POST /api/rag/search`：向量检索
- `POST /api/rag/ingest`：PDF 向量化入库

## 数据模型

核心表包括 `users`、`learning_progress`、`quiz_records`、`quiz_answers`、`error_book`、`flashcards`、`flashcard_reviews`、`feynman_records`、`project_progress`、`notes`、`bookmarks`、`study_sessions`、`chat_history`、`learning_paths` 和 `knowledge_chunks`。

详细定义见 [prisma/schema.prisma](./prisma/schema.prisma)。

## 注意事项

- 教材版权内容仅可用于个人学习研究，请勿公开分发解析后的原始 PDF 文本。
- `react-katex` 当前缺少官方类型声明，项目通过 `types/react-katex.d.ts` 补充。
- 生产环境请务必使用 Supabase 行级安全策略，并通过 `service_role` 仅在服务端访问。
- 当前题库是初始种子数据；配置智谱 API 后，可让 AI 按知识点动态扩展题目。
