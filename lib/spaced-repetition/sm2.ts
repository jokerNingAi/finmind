import { round } from "@/lib/utils";

export interface SM2Card {
  easinessFactor: number;
  intervalDays: number;
  repetitions: number;
  lapses: number;
}

export type ReviewQuality = 0 | 1 | 2 | 3 | 4;

export const qualityLabels: Record<ReviewQuality, string> = {
  0: "完全忘了",
  1: "很模糊",
  2: "想起来了",
  3: "记住了",
  4: "太简单",
};

export function sm2Review(card: SM2Card, quality: ReviewQuality) {
  const q = quality;
  let easinessFactor = card.easinessFactor;
  easinessFactor =
    easinessFactor + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02));

  if (easinessFactor < 1.3) {
    easinessFactor = 1.3;
  }

  let repetitions = card.repetitions;
  let intervalDays = card.intervalDays;
  let lapses = card.lapses;

  if (q < 2) {
    repetitions = 0;
    intervalDays = 1;
    lapses += 1;
  } else {
    repetitions += 1;

    if (repetitions === 1) {
      intervalDays = 1;
    } else if (repetitions === 2) {
      intervalDays = 6;
    } else {
      intervalDays = Math.round(intervalDays * easinessFactor);
    }
  }

  return {
    easinessFactor: round(easinessFactor, 2),
    intervalDays,
    repetitions,
    lapses,
    nextReviewAt: addDays(new Date(), intervalDays),
  };
}

export function addDays(date: Date, days: number) {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

export function isDue(nextReviewAt: Date | string, now = new Date()) {
  return new Date(nextReviewAt).getTime() <= now.getTime();
}

export function getDueCards<T extends { nextReviewAt: Date | string }>(
  cards: T[],
  now = new Date(),
) {
  return cards.filter((card) => isDue(card.nextReviewAt, now));
}

export function getNextReviewSummary(card: SM2Card, quality: ReviewQuality) {
  const result = sm2Review(card, quality);
  return {
    ...result,
    label:
      result.intervalDays === 0
        ? "稍后再次复习"
        : `${result.intervalDays} 天后复习`,
  };
}

export function calculateForgettingCurve(reviews: Array<{ quality: number }>) {
  const intervals = [0, 1, 2, 4, 7, 15, 30, 60];
  const retention = intervals.map((days) => {
    if (reviews.length === 0) return 1;
    const averageQuality =
      reviews.reduce((sum, review) => sum + review.quality, 0) / reviews.length;
    return Math.max(0.2, Math.min(1, Math.exp((-days * (4 - averageQuality)) / 18)));
  });

  return intervals.map((days, index) => ({
    days,
    retention: round(retention[index], 3),
    ebbinghaus: round(Math.exp(-days / 12), 3),
  }));
}
