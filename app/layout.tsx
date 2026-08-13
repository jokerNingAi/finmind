import type { Metadata } from "next";

import "./globals.css";
import { Providers } from "@/components/providers";
import { Sidebar } from "@/components/layout/Sidebar";
import { TopBar } from "@/components/layout/TopBar";
import { MobileNav } from "@/components/layout/MobileNav";
import { MarketTicker } from "@/components/finance/MarketTicker";

export const metadata: Metadata = {
  title: "FinMind · 金融经济学AI深度研习平台",
  description:
    "面向金融专硕研究生的 AI 深度学习平台，覆盖曼昆微观、宏观与米什金货币金融学。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body>
        <Providers>
          <div className="flex min-h-screen bg-background text-foreground">
            <Sidebar />
            <div className="flex min-w-0 flex-1 flex-col">
              <TopBar />
              <MarketTicker />
              <main className="flex-1 px-4 py-5 pb-24 md:px-6 lg:pb-6">
                {children}
              </main>
            </div>
          </div>
          <MobileNav />
        </Providers>
      </body>
    </html>
  );
}
