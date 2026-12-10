import { createHash, scrypt, timingSafeEqual, type ScryptOptions } from 'node:crypto';
import type { NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import { beginAttempt, clearFailures, failureDelay, lockoutKeys, usernameKey } from './auth-lockout';

// Admin sign-in (Brief 000d, SEC-02). The password is checked against an
// scrypt hash; the plain password is never stored or compared.

// Admin login is refused unless all of these are set (fail closed).
const REQUIRED_AUTH_ENV = ['ADMIN_USERNAME', 'ADMIN_PASSWORD_HASH', 'NEXTAUTH_SECRET'] as const;

/**
 * Client IP for the lockout. Vercel sets x-vercel-forwarded-for to the public IP
 * of the client, and a proxy in front of Vercel cannot replace it
 * (https://vercel.com/docs/headers/request-headers). The client's own
 * x-forwarded-for is not used.
 */
const CLIENT_IP_HEADER = 'x-vercel-forwarded-for';

/** Longest password and username accepted, so a huge input cannot tie up the server. */
const MAX_PASSWORD_LENGTH = 1024;
const MAX_USERNAME_LENGTH = 256;
/** Memory one scrypt check may use (the hash tool's settings need 32 MiB). */
const MAX_SCRYPT_MEMORY = 256 * 1024 * 1024;

type StoredHash = { N: number; r: number; p: number; salt: Buffer; hash: Buffer };

/**
 * Reads the ADMIN_PASSWORD_HASH value, in the form scrypt:N:r:p:salt:hash with
 * salt and hash in base64url (written by scripts/hash-password.mjs). Returns null when the value
 * is malformed or its cost settings are outside safe limits.
 */
function parseStoredHash(value: string): StoredHash | null {
  const parts = value.trim().split(':');
  if (parts.length !== 6 || parts[0] !== 'scrypt') return null;
  const [N, r, p] = parts.slice(1, 4).map((n) => (/^\d+$/.test(n) ? Number(n) : NaN));
  const salt = Buffer.from(parts[4], 'base64url');
  const hash = Buffer.from(parts[5], 'base64url');
  const powerOfTwo = Number.isInteger(N) && N > 1 && (N & (N - 1)) === 0;
  if (!powerOfTwo || N < 2 ** 14 || N > 2 ** 17) return null;
  if (!(r >= 1 && r <= 16) || !(p >= 1 && p <= 4)) return null;
  if (128 * N * r * p > MAX_SCRYPT_MEMORY) return null;
  if (salt.length < 16 || hash.length < 32 || hash.length > 128) return null;
  return { N, r, p, salt, hash };
}

function scryptAsync(password: string, salt: Buffer, keylen: number, options: ScryptOptions): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    scrypt(password, salt, keylen, options, (err, key) => (err ? reject(err) : resolve(key)));
  });
}

async function passwordMatches(password: string, stored: StoredHash): Promise<boolean> {
  const { N, r, p, salt, hash } = stored;
  const maxmem = 128 * N * r * p + 16 * 1024 * 1024;
  const candidate = await scryptAsync(password, salt, hash.length, { N, r, p, maxmem });
  return timingSafeEqual(candidate, hash);
}

/** Constant-time username check: compares fixed-length digests. */
function usernameMatches(input: string, expected: string): boolean {
  const a = createHash('sha256').update(input, 'utf8').digest();
  const b = createHash('sha256').update(expected, 'utf8').digest();
  return timingSafeEqual(a, b);
}

function clientIp(headers: Record<string, unknown> | undefined): string {
  const raw = headers?.[CLIENT_IP_HEADER];
  const value = Array.isArray(raw) ? raw[0] : raw;
  return typeof value === 'string' && value.trim() ? value.split(',')[0].trim() : 'unknown';
}

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        username: { label: 'Username', type: 'text' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials, req) {
        const username = typeof credentials?.username === 'string' ? credentials.username : '';
        const password = typeof credentials?.password === 'string' ? credentials.password : '';

        const missing = REQUIRED_AUTH_ENV.filter((name) => !process.env[name]?.trim());
        if (missing.length > 0) {
          // Fail closed. Log variable names only, never values.
          console.error(`[auth] Admin login refused: missing environment variable(s): ${missing.join(', ')}`);
          await failureDelay();
          return null;
        }
        const stored = parseStoredHash(process.env.ADMIN_PASSWORD_HASH ?? '');
        if (!stored) {
          console.error('[auth] Admin login refused: ADMIN_PASSWORD_HASH is not in the expected format');
          await failureDelay();
          return null;
        }

        // The attempt is counted before the password is checked (see beginAttempt).
        const adminUsername = process.env.ADMIN_USERNAME ?? '';
        const keys = lockoutKeys(clientIp(req?.headers), username);
        if (!beginAttempt(keys, usernameKey(adminUsername))) {
          console.warn('[auth] Admin login refused: too many failed attempts');
          await failureDelay();
          return null;
        }

        // Both checks always run, whatever the first one returns.
        const userOk = username.length <= MAX_USERNAME_LENGTH && usernameMatches(username, adminUsername);
        const passOk = password.length <= MAX_PASSWORD_LENGTH && (await passwordMatches(password, stored));
        if (userOk && passOk) {
          clearFailures(keys);
          return { id: '1', name: 'AWSP Admin', email: 'admin@awsp.gov.ye' };
        }

        await failureDelay();
        return null;
      },
    }),
  ],
  session: { strategy: 'jwt', maxAge: 8 * 60 * 60 },
  pages: { signIn: '/admin/login' },
  secret: process.env.NEXTAUTH_SECRET,
};
