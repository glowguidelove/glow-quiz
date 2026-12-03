/**
 * Soft client-side unlock for the personalized routine chart.
 * Mirrors the results-page email thank-you state so /chart stays gated
 * after navigation without changing Kit subscribe behavior.
 */

export const CHART_UNLOCK_KEY = "gq_chart_unlocked";
export const CHART_ROUTINE_KEY = "gq_chart_routine_id";
export const CHART_SLUG_KEY = "gq_chart_slug";

export type ChartUnlockPayload = {
  routineId: string;
  slug: string;
};

export function unlockRoutineChart(payload: ChartUnlockPayload): void {
  try {
    localStorage.setItem(CHART_UNLOCK_KEY, "1");
    localStorage.setItem(CHART_ROUTINE_KEY, payload.routineId);
    localStorage.setItem(CHART_SLUG_KEY, payload.slug);
  } catch {
    /* private mode / quota */
  }
}

export function isRoutineChartUnlocked(): boolean {
  try {
    return localStorage.getItem(CHART_UNLOCK_KEY) === "1";
  } catch {
    return false;
  }
}

export function getUnlockedChartRoutineId(): string | null {
  try {
    return localStorage.getItem(CHART_ROUTINE_KEY);
  } catch {
    return null;
  }
}

export function getUnlockedChartSlug(): string | null {
  try {
    return localStorage.getItem(CHART_SLUG_KEY);
  } catch {
    return null;
  }
}

export function chartPath(slug: string, routineId?: string): string {
  const path = `/chart/${slug}`;
  if (!routineId) return path;
  return `${path}?r=${encodeURIComponent(routineId)}`;
}
