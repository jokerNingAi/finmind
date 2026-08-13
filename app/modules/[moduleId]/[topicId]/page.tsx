"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Clock3,
  Send,
  Star,
} from "lucide-react";

import {
  getKnowledgePoint,
  getKnowledgePointNeighbors,
  type DepthLevel,
} from "@/data/knowledge-points";
import { getQuizBankByModule } from "@/data/quiz-bank";
import { DepthSelector } from "@/components/knowledge/DepthSelector";
import { ConceptExplainer } from "@/components/knowledge/ConceptExplainer";
import { ExampleCase } from "@/components/knowledge/ExampleCase";
import { AIDeepDive } from "@/components/knowledge/AIDeepDive";
import { CrossLink } from "@/components/knowledge/CrossLink";
import { FeynmanScore } from "@/components/feynman/FeynmanScore";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function TopicDetailPage() {
  const params = useParams<{ moduleId: string; topicId: string }>();
  const [depth, setDepth] = useState<DepthLevel>("通识");
  const [feynmanInput, setFeynmanInput] = useState("");
  const [feynmanResult, setFeynmanResult] = useState<any>(null);
  const [feynmanLoading, setFeynmanLoading] = useState(false);

  const point = getKnowledgePoint(params.topicId);
  if (!point) {
    return (
      <div className="rounded-card border p-10 text-center">
        未找到该知识点。
      </div>
    );
  }

  const neighbors = getKnowledgePointNeighbors(point.id);
  const quizQuestions = getQuizBankByModule(point.moduleId).slice(0, 2);

  const submitFeynman = async () => {
    if (!feynmanInput.trim() || feynmanLoading) return;
    setFeynmanLoading(true);
    try {
      const response = await fetch("/api/feynman", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          concept: point.title,
          standardDefinition: point.oneLiner,
          userExplanation: feynmanInput,
        }),
      });
      setFeynmanResult(await response.json());
    } finally {
      setFeynmanLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
        <Link href="/modules" className="hover:text-foreground">
          主题模块
        </Link>
        <span>/</span>
        <Link
          href={`/modules/${point.moduleId}`}
          className="hover:text-foreground"
        >
          {point.moduleId}
        </Link>
        <span>/</span>
        <span className="text-foreground">{point.title}</span>
      </div>

      <section className="flex flex-col gap-4 rounded-card border bg-card p-5 md:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="accent">{point.chapter}</Badge>
              <Badge variant="outline">
                难度{"★".repeat(point.difficulty)}
              </Badge>
              <Badge variant="secondary">
                <Clock3 className="mr-1 h-3 w-3" />
                {point.estimatedMinutes} 分钟
              </Badge>
            </div>
            <h1 className="mt-4 text-3xl font-semibold tracking-tight">
              {point.title}
            </h1>
            <p className="mt-2 text-muted-foreground">{point.subtitle}</p>
          </div>
          <Button variant="outline" size="sm">
            <Bookmark className="mr-2 h-4 w-4" />
            加入收藏
          </Button>
        </div>

        <DepthSelector value={depth} onChange={setDepth} />
      </section>

      <section className="rounded-card border bg-card p-5">
        <div className="mb-4 rounded-control bg-fin-accent/5 p-4">
          <div className="text-sm font-medium text-fin-accent">一句话理解</div>
          <p className="mt-2 text-lg">{point.oneLiner}</p>
          <p className="mt-2 text-sm text-muted-foreground">
            生活化比喻：{point.analogy}
          </p>
        </div>
        <ConceptExplainer section={point.depth[depth]} title={point.title} />
      </section>

      <section>
        <h2 className="mb-4 text-xl font-semibold">时事案例</h2>
        <div className="grid gap-4 lg:grid-cols-2">
          {point.cases.map((caseStudy) => (
            <ExampleCase key={caseStudy.title} caseStudy={caseStudy} />
          ))}
        </div>
      </section>

      <AIDeepDive
        topicId={point.id}
        defaultQuestion={`请用“先通俗直觉，再学术定义，再公式，再案例”的方式讲解“${point.title}”`}
      />

      <section className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">费曼检验区</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-sm text-muted-foreground">
              请用自己的话，像给完全不懂经济学的朋友解释“{point.title}”。
            </p>
            <Textarea
              value={feynmanInput}
              onChange={(event) => setFeynmanInput(event.target.value)}
              placeholder="开始你的解释..."
              className="min-h-28"
            />
            <Button
              onClick={submitFeynman}
              disabled={feynmanLoading || !feynmanInput.trim()}
            >
              <Send className="mr-2 h-4 w-4" />
              {feynmanLoading ? "评估中..." : "提交并评分"}
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">随堂小测</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {quizQuestions.map((question) => (
              <div key={question.id} className="rounded-control bg-muted p-3">
                <div className="text-sm font-medium">{question.stem}</div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {question.options?.map((option) => (
                    <Badge key={option} variant="outline">
                      {option}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-semibold">跨模块关联</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {point.crossLinks.map((link) => (
            <CrossLink key={link.label} link={link} />
          ))}
        </div>
      </section>

      {feynmanResult && <FeynmanScore evaluation={feynmanResult} />}

      <section className="flex items-center justify-between border-t pt-5">
        {neighbors.previous ? (
          <Link
            href={`/modules/${neighbors.previous.moduleId}/${neighbors.previous.id}`}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            上一节：{neighbors.previous.title}
          </Link>
        ) : (
          <span />
        )}
        {neighbors.next && (
          <Link
            href={`/modules/${neighbors.next.moduleId}/${neighbors.next.id}`}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
          >
            下一节：{neighbors.next.title}
            <ArrowRight className="h-4 w-4" />
          </Link>
        )}
      </section>
    </div>
  );
}
