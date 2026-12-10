// Failed sign-in lockout for /admin (Brief 000d, SEC-02).
//
// Counts failed sign-ins per client IP and per username, in server memory.
// After MAX_FAILURES failures within WINDOW_MS, sign-in is refused for LOCK_MS,
// even with correct details. Accepted limits for Stage 1 (Product Owner,
// 2026-12-10): the counters reset when a server instance restarts, and each
// instance keeps its own counters. A lasting store comes in Stage 2.

export const MAX_FAILURES = 5;
export const WINDOW_MS = 15 * 60 * 1000;
export const LOCK_MS = 15 * 60 * 1000;
/** Fixed wait added to every failed attempt. */
export const FAILURE_DELAY_MS = 1000;
/** Upper bound on tracked keys, so a flood of usernames cannot exhaust memory. */
const MAX_ENTRIES = 10_000;

type Entry = { failures: number[]; lockedUntil: number };

const entries = new Map<string, Entry>();

/** Lockout keys for one attempt: the client IP and the normalised username. */
export function lockoutKeys(ip: string, username: string): string[] {
  return [`ip:${ip}`, `user:${username.trim().toLowerCase()}`];
}

/** True while any of the keys is locked. */
export function isLocked(keys: string[], now = Date.now()): boolean {
  return keys.some((key) => (entries.get(key)?.lockedUntil ?? 0) > now);
}

/** Records one failed attempt for each key and locks a key at MAX_FAILURES. */
export function recordFailure(keys: string[], now = Date.now()): void {
  for (const key of keys) {
    const entry = entries.get(key) ?? { failures: [], lockedUntil: 0 };
    if (entry.lockedUntil > now) continue; // Already locked: the lock is not extended.
    entry.failures = entry.failures.filter((t) => now - t < WINDOW_MS);
    entry.failures.push(now);
    if (entry.failures.length >= MAX_FAILURES) {
      entry.lockedUntil = now + LOCK_MS;
      entry.failures = [];
    }
    entries.delete(key); // Re-insert so the map stays in order of last use.
    entries.set(key, entry);
  }
  prune(now);
}

/** Clears the counters for these keys after a successful sign-in. */
export function clearFailures(keys: string[]): void {
  for (const key of keys) entries.delete(key);
}

export function failureDelay(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, FAILURE_DELAY_MS));
}

function prune(now: number): void {
  if (entries.size <= MAX_ENTRIES) return;
  for (const [key, entry] of entries) {
    const recent = entry.failures.some((t) => now - t < WINDOW_MS);
    if (entry.lockedUntil <= now && !recent) entries.delete(key);
  }
  // Still too many: drop the least recently used keys.
  for (const key of entries.keys()) {
    if (entries.size <= MAX_ENTRIES) break;
    entries.delete(key);
  }
}
