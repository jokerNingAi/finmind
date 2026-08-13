"use client";

import { useEffect, useState } from "react";
import { BrainCircuit, Timer } from "lucide-react";

import type { FeynmanEvaluation } from "@/lib/types";
import { evaluateFeynman } from "@/lib/ai/feynman-eval";
import { knowledgePoints } from "@/data/knowledge-points";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { FeynmanScore } from "./FeynmanScore";

export function FeynmanChallenge() {
  const [point, setPoint] = useState(knowledgePoints[0]);
  const [seconds, setSeconds] = useState(180);
  const [running, setRunning] = useState(false);
  const [explanation, setExplanation] = useState("");
  const [evaluation, setEvaluation] = useState<FeynmanEvaluation | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => {
      setSeconds((current) => {
        if (current <= 1) {
          setRunning(false);
          return 0;
        }
        return current - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [running]);

  const randomPoint = () => {
    const next =
      knowledgePoints[Math.floor(Math.random() * knowledgePoints.length)];
    setPoint(next);
    setSeconds(180);
    setExplanation("");
    setEvaluation(null);
    setRunning(true);
  };

  const submit = async () => {
    if (!explanation.trim()) return;
    setLoading(true);
    setRunning(false);
    const result = await evaluateFeynman({
      concept: point.title,
      standardDefinition: point.oneLiner,
      userExplanation: explanation,
    });
    setEvaluation(result);
    setLoading(false);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-4 rounded-card bg-fin-deep p-6 text-white md:flex-row md:items-center md:justify-between">
        <div>
          <div className="text-xs uppercase tracking-[0.2em] text-white/60">
            费曼挑战
          </div>
          <h2 className="mt-2 text-xl font-semibold">{point.title}</h2>
          <p className="mt-2 max-w-2xl text-sm text-white/70">
            请用自己的话，像给一个完全不懂经济学的朋友解释这个概念。
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="rounded-control bg-white/10 px-4 py-2 text-lg font-semibold">
            {Math.floor(seconds / 60)}:
            {String(seconds % 60).padStart(2, "0")}
          </div>
          <Button
            variant="outline"
            className="border-white/30 bg-transparent text-white hover:bg-white/10"
            onClick={randomPoint}
          >
            <BrainCircuit className="mr-2 h-4 w-4" />
            随机抽题
          </Button>
        </div>
      </div>

      <Textarea
        value={explanation}
        onChange={(event) => setExplanation(event.target.value)}
        placeholder="开始你的解释..."
        className="min-h-40"
      />

      <div className="flex items-center gap-3">
        <Button onClick={submit} disabled={loading || !explanation.trim()}>
          <Timer className="mr-2 h-4 w-4" />
          {loading ? "评估中..." : "提交解释"}
        </Button>
        <Button variant="outline" onClick={() => setRunning((current) => !current)}>
          {running ? "暂停计时" : "开始计时"}
        </Button>
      </div>

      {evaluation && <FeynmanScore evaluation={evaluation} />}
    </div>
  );
}
