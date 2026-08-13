export const runtime = "nodejs";

export async function GET() {
  return Response.json({
    overallProgress: 68,
    totalStudySeconds: 168480,
    streakDays: 12,
    moduleProgress: {
      "module-1": 82,
      "module-2": 71,
      "module-3": 64,
      "module-4": 58,
      "module-5": 77,
      "module-6": 69,
      "module-7": 61,
      "module-8": 45,
      "module-9": 52,
      "module-10": 39,
      "module-11": 31,
      "module-12": 24,
    },
    weakTopics: ["货币政策传导机制", "汇率决定理论", "索洛模型"],
  });
}
