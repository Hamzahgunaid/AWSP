import { createHash } from 'node:crypto';

// Failed sign-in lockout for /admin (Brief 000d, SEC-02).
//
// Counts sign-in attempts per client IP and per username, in server memory.
// After MAX_FAILURES failures within WINDOW_MS, sign-in is refused for LOCK_MS,
// even with correct details. Accepted limits for Stage 1 (Product Owner,
// 2026-12-10): the counters reset when a server instance restarts, and each
// instance keeps its own counters. A lasting store comes in Stage 2.

export const MAX_FAILURES = 5;
export const WINDOW_MS = 15 * 60 * 1000;
export const LOCK_MS = 15 * 60 * 1000;
/** Fixed wait added to every failed attempt. */
export const FAILURE_DELAY_MS = 1000;
/** Upper bound on tracked keys, so a flood of attempts cannot exhaust memory. */
const MAX_ENTRIES = 10_000;

type Entry = { failures: number[]; lockedUntil: number };

const entries = new Map<string, Entry>();

/**
 * Lockout keys for one attempt: the client IP and the normalised username.
 * The username is stored as a fixed-length digest, so its size is bounded and
 * the attempted names are not kept in memory.
 */
export function lockoutKeys(ip: string, username: string): string[] {
  const user = createHash('sha256').update(username.trim().toLowerCase(), 'utf8').digest('hex');
  return [`ip:${ip}`, `user:${user}`];
}

function isLocked(keys: string[], now: number): boolean {
  return keys.some((key) => (entries.get(key)?.lockedUntil ?? 0) > now);
}

/**
 * Starts an attempt. Returns false when sign-in must be refused: a key is
 * locked, or the table is full of locked keys (fail closed).
 *
 * The attempt is counted as a failure before the password is checked, so
 * attempts sent at the same moment cannot pass the limit together. A successful
 * sign-in then clears the counters (clearFailures).
 */
export function beginAttempt(keys: string[], now = Date.now()): boolean {
  if (isLocked(keys, now)) return false;
  for (const key of keys) {
    let entry = entries.get(key);
    if (!entry) {
      prune(now);
      if (entries.size >= MAX_ENTRIES) return false;
      entry = { failures: [], lockedUntil: 0 };
    }
    entry.failures = entry.failures.filter((t) => now - t < WINDOW_MS);
    entry.failures.push(now);
    if (entry.failures.length >= MAX_FAILURES) {
      entry.lockedUntil = now + LOCK_MS;
      entry.failures = [];
    }
    entries.delete(key); // Re-insert so the map stays in order of last use.
    entries.set(key, entry);
  }
  return true;
}

/** Clears the counters for these keys after a successful sign-in. */
export function clearFailures(keys: string[]): void {
  for (const key of keys) entries.delete(key);
}

export function failureDelay(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, FAILURE_DELAY_MS));
}

/** Frees room in a full table. Locked keys are never dropped. */
function prune(now: number): void {
  if (entries.size < MAX_ENTRIES) return;
  for (const [key, entry] of entries) {
    const recent = entry.failures.some((t) => now - t < WINDOW_MS);
    if (entry.lockedUntil <= now && !recent) entries.delete(key);
  }
  // Still full: drop the least recently used keys that are not locked.
  for (const [key, entry] of entries) {
    if (entries.size < MAX_ENTRIES) break;
    if (entry.lockedUntil <= now) entries.delete(key);
  }
}
