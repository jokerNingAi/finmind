"use client";

import { RefreshCcw, TriangleAlert } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center rounded-card border border-dashed p-10 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-fin-accent/10">
        <TriangleAlert className="h-7 w-7 text-fin-accent" />
      </div>
      <h1 className="mt-4 text-xl font-semibold">这个页面暂时没有加载出来</h1>
      <p className="mt-2 max-w-md text-sm text-muted-foreground">
        页面遇到了一点问题，点击下面按钮可以重新加载。
      </p>
      <Button className="mt-5" onClick={reset}>
        <RefreshCcw className="mr-2 h-4 w-4" />
        重新加载
      </Button>
    </div>
  );
}
