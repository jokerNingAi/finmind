import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
      <div className="text-6xl font-semibold text-fin-accent">404</div>
      <h1 className="mt-3 text-xl font-semibold">没有找到这个页面</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        链接可能已经变化，或这个学习内容尚未创建。
      </p>
      <Button asChild className="mt-5">
        <Link href="/">
          <ArrowLeft className="mr-2 h-4 w-4" />
          返回学习仪表盘
        </Link>
      </Button>
    </div>
  );
}
