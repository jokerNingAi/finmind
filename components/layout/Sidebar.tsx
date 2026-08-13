"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  Bot,
  BookOpen,
  BrainCircuit,
  CalendarClock,
  ClipboardCheck,
  FileText,
  Flame,
  FolderKanban,
  GraduationCap,
  LayoutDashboard,
  Library,
  MessageSquare,
  Network,
  ScrollText,
  Sparkles,
  Target,
  TestTube2,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";

const navigation = [
  {
    section: "学习",
    items: [
      { href: "/", label: "学习仪表盘", icon: LayoutDashboard },
      { href: "/modules", label: "主题模块", icon: BookOpen },
      { href: "/mindmap", label: "知识图谱", icon: Network },
      { href: "/progress", label: "学习进度", icon: Activity },
      { href: "/bookmarks", label: "收藏夹", icon: Library },
    ],
  },
  {
    section: "AI 工具",
    items: [
      { href: "/ai-chat", label: "AI 问答", icon: MessageSquare },
      { href: "/ai-tutor", label: "AI 学习路径", icon: Sparkles },
      { href: "/ai-sandbox", label: "AI 经济沙盘", icon: TestTube2 },
    ],
  },
  {
    section: "训练",
    items: [
      { href: "/quiz", label: "测验中心", icon: ClipboardCheck },
      { href: "/flashcards", label: "闪卡复习", icon: Target },
      { href: "/feynman", label: "费曼中心", icon: BrainCircuit },
      { href: "/exam", label: "模拟考试", icon: GraduationCap },
    ],
  },
  {
    section: "创作",
    items: [
      { href: "/projects", label: "项目式学习", icon: FolderKanban },
      { href: "/notes", label: "笔记本", icon: FileText },
      { href: "/pomodoro", label: "番茄钟", icon: CalendarClock },
    ],
  },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden h-screen w-64 shrink-0 border-r bg-sidebar lg:flex lg:flex-col">
      <div className="flex h-16 items-center gap-3 px-5">
        <div className="flex h-9 w-9 items-center justify-center rounded-card bg-fin-accent text-white">
          <Flame className="h-5 w-5" />
        </div>
        <div>
          <div className="text-sm font-semibold">FinMind</div>
          <div className="text-xs text-muted-foreground">金融经济学AI研习平台</div>
        </div>
      </div>

      <ScrollArea className="flex-1 px-3 py-2">
        {navigation.map((group) => (
          <div key={group.section} className="mb-4">
            <div className="px-2 py-2 text-xs font-medium text-muted-foreground">
              {group.section}
            </div>
            <nav className="space-y-1">
              {group.items.map((item) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "flex items-center gap-3 rounded-control px-3 py-2 text-sm transition-colors",
                      active
                        ? "bg-fin-accent/10 font-medium text-fin-accent"
                        : "text-foreground/70 hover:bg-muted hover:text-foreground",
                    )}
                  >
                    <item.icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>
        ))}
      </ScrollArea>

      <div className="p-4">
        <Separator className="mb-4" />
        <div className="flex items-center gap-3 rounded-card bg-muted p-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-fin-indigo text-white">
            <Bot className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <div className="truncate text-sm font-medium">AI 学习助手</div>
            <div className="truncate text-xs text-muted-foreground">
              基于三本教材 RAG 回答
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
