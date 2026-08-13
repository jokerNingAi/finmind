import { Bookmark, Library } from "lucide-react";

export default function BookmarksPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <section>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Bookmark className="h-4 w-4" />
          收藏夹
        </div>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">我的收藏</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          收藏知识点、闪卡、笔记、AI 对话和项目成果，方便快速回看。
        </p>
      </section>

      <div className="flex min-h-80 flex-col items-center justify-center rounded-card border border-dashed p-10 text-center">
        <Library className="h-10 w-10 text-muted-foreground" />
        <h2 className="mt-4 text-lg font-medium">还没有收藏内容</h2>
        <p className="mt-2 max-w-md text-sm text-muted-foreground">
          在知识点、闪卡、笔记或项目页面点击收藏，内容就会出现在这里。
        </p>
      </div>
    </div>
  );
}
