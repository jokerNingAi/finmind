import { generateLearningPath } from "@/lib/ai/learning-path";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const path = await generateLearningPath({
    progress: body.progress ?? {},
    quizAccuracy: body.quizAccuracy ?? {},
    errorDistribution: body.errorDistribution ?? {},
    dueFlashcards: Number(body.dueFlashcards ?? 0),
    studyMinutes: Number(body.studyMinutes ?? 0),
    preferences: body.preferences,
  });

  return Response.json(path);
}
