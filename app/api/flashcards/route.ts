import {
  sm2Review,
  type ReviewQuality,
} from "@/lib/spaced-repetition/sm2";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const card = body.card ?? {
    easinessFactor: 2.5,
    intervalDays: 0,
    repetitions: 0,
    lapses: 0,
  };
  const quality = Number(body.quality) as ReviewQuality;

  if (!Number.isInteger(quality) || quality < 0 || quality > 4) {
    return Response.json({ error: "quality 必须在 0-4 之间" }, { status: 400 });
  }

  return Response.json(sm2Review(card, quality));
}
