// Activity ping (work/2026-11-15-marketing-emails T24b). At most one per 10 minutes (chrome.storage.local).
export const ACTIVITY_KEY = 'activityPingAt';
export const ACTIVITY_INTERVAL_MS = 10 * 60 * 1000;

export function shouldPing(lastAt: number | null | undefined, now: number): boolean {
  return lastAt == null || !Number.isFinite(lastAt) || now - lastAt >= ACTIVITY_INTERVAL_MS || now < lastAt;
}
