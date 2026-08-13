"use client";

import { ArrowDownRight, ArrowUpRight } from "lucide-react";

const markets = [
  { name: "上证指数", value: "3,456.78", change: 0.82 },
  { name: "深证成指", value: "10,982.34", change: 1.16 },
  { name: "沪深300", value: "4,021.55", change: 0.64 },
  { name: "恒生指数", value: "21,338.42", change: -0.31 },
  { name: "标普500", value: "6,082.19", change: 0.47 },
  { name: "纳斯达克", value: "20,314.88", change: 0.73 },
  { name: "美元指数", value: "104.32", change: -0.12 },
  { name: "美元/人民币", value: "7.1862", change: -0.08 },
  { name: "COMEX黄金", value: "2,485.60", change: 1.24 },
  { name: "WTI原油", value: "68.42", change: -1.08 },
  { name: "10Y美债", value: "4.18%", change: 0.03 },
  { name: "BTC/USD", value: "96,480", change: 2.14 },
];

export function MarketTicker() {
  return (
    <div className="relative overflow-hidden border-b bg-fin-deep text-white">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-fin-deep to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-fin-deep to-transparent" />
      <div className="flex w-max animate-ticker gap-8 px-6 py-2 text-xs">
        {[...markets, ...markets].map((market, index) => {
          const positive = market.change >= 0;
          return (
            <div
              key={`${market.name}-${index}`}
              className="flex items-center gap-2 whitespace-nowrap"
            >
              <span className="text-white/65">{market.name}</span>
              <span className="font-medium tabular-nums">{market.value}</span>
              <span
                className={
                  positive ? "text-emerald-400" : "text-red-400"
                }
              >
                {positive ? (
                  <ArrowUpRight className="mr-0.5 inline h-3 w-3" />
                ) : (
                  <ArrowDownRight className="mr-0.5 inline h-3 w-3" />
                )}
                {Math.abs(market.change).toFixed(2)}%
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
