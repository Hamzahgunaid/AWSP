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

/** Kept in order of last use: the first entry is the least recently used. */
const entries = new Map<string, Entry>();

function digest(value: string): string {
  return createHash('sha256').update(value, 'utf8').digest('hex');
}

/** Lockout key for a username. Stored as a fixed-length digest, never as the name. */
export function usernameKey(username: string): string {
  return `user:${digest(username.trim().toLowerCase())}`;
}

/** Lockout keys for one attempt: the client IP and the normalised username. */
export function lockoutKeys(ip: string, username: string): string[] {
  return [`ip:${digest(ip)}`, usernameKey(username)];
}

function isLocked(keys: string[], now: number): boolean {
  return keys.some((key) => (entries.get(key)?.lockedUntil ?? 0) > now);
}

/**
 * Starts an attempt. Returns false when a key is locked: sign-in is refused.
 *
 * The attempt is counted as a failure before the password is checked, so
 * attempts sent at the same moment cannot pass the limit together. A successful
 * sign-in then clears the counters (clearFailures).
 *
 * `keep` is the key of the configured admin username. It is never evicted, so a
 * flood of other keys cannot clear its lock.
 */
export function beginAttempt(keys: string[], keep: string, now = Date.now()): boolean {
  if (isLocked(keys, now)) return false;
  for (const key of keys) {
    const entry = entries.get(key) ?? { failures: [], lockedUntil: 0 };
    entry.failures = entry.failures.filter((t) => now - t < WINDOW_MS);
    entry.failures.push(now);
    if (entry.failures.length >= MAX_FAILURES) {
      entry.lockedUntil = now + LOCK_MS;
      entry.failures = [];
    }
    entries.delete(key); // Re-insert so the map stays in order of last use.
    entries.set(key, entry);
  }
  evict(keep);
  return true;
}

/** Clears the counters for these keys after a successful sign-in. */
export function clearFailures(keys: string[]): void {
  for (const key of keys) entries.delete(key);
}

export function failureDelay(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, FAILURE_DELAY_MS));
}

/** Keeps the table within MAX_ENTRIES by dropping the least recently used keys, except `keep`. */
function evict(keep: string): void {
  while (entries.size > MAX_ENTRIES) {
    const oldest = entries.keys().next().value as string;
    const entry = entries.get(oldest);
    entries.delete(oldest);
    if (oldest === keep && entry) entries.set(oldest, entry); // Move it to the end instead.
  }
}
