#!/usr/bin/env node
// Makes the ADMIN_PASSWORD_HASH value for the /admin sign-in (Brief 000d).
//
// Usage, in awsp-website/:  npm run hash-password
//
// - The password is typed twice with the input hidden. It is never taken from a
//   command-line argument, an environment variable or a file, and never written to disk.
// - Prompts go to stderr. Only the hash is printed, to stdout.
// - Output form: scrypt:N:r:p:salt:hash (salt and hash in base64url), read by
//   awsp-website/src/lib/auth.ts. See docs/runbook-admin-credentials.md.

import { randomBytes, scrypt } from 'node:crypto';

const MIN_LENGTH = 16; // Product Owner, Brief 000d, 2026-12-11.
const N = 2 ** 15;
const r = 8;
const p = 1;
const SALT_BYTES = 16;
const KEY_BYTES = 64;

function fail(message) {
  process.stderr.write(`hash-password: ${message}\n`);
  process.exit(1);
}

if (process.argv.length > 2) {
  fail('takes no arguments. Run it with no arguments and type the password when asked.');
}
if (!process.stdin.isTTY) {
  fail('needs an interactive terminal, so the password can be typed with the input hidden.');
}

/** Reads one line from the terminal without echoing it. */
function readHidden(prompt) {
  return new Promise((resolve) => {
    process.stderr.write(prompt);
    const stdin = process.stdin;
    stdin.setRawMode(true);
    stdin.resume();
    stdin.setEncoding('utf8');
    let value = '';
    const onData = (chunk) => {
      for (const ch of chunk) {
        if (ch === '\r' || ch === '\n') {
          stdin.setRawMode(false);
          stdin.pause();
          stdin.removeListener('data', onData);
          process.stderr.write('\n');
          resolve(value);
          return;
        }
        if (ch === '\u0003') { // Ctrl+C
          stdin.setRawMode(false);
          process.stderr.write('\n');
          process.exit(130);
        }
        if (ch === '\u007f' || ch === '\b') value = value.slice(0, -1);
        else if (ch >= ' ') value += ch;
      }
    };
    stdin.on('data', onData);
  });
}

const first = await readHidden('New admin password (input hidden): ');
if ([...first].length < MIN_LENGTH) fail(`the password must have at least ${MIN_LENGTH} characters.`);
const second = await readHidden('Type it again: ');
if (first !== second) fail('the two entries do not match. Nothing was made.');

const salt = randomBytes(SALT_BYTES);
const key = await new Promise((resolve, reject) => {
  scrypt(first, salt, KEY_BYTES, { N, r, p, maxmem: 128 * N * r * p + 32 * 1024 * 1024 }, (err, k) =>
    err ? reject(err) : resolve(k));
});

process.stdout.write(`scrypt:${N}:${r}:${p}:${salt.toString('base64url')}:${key.toString('base64url')}\n`);
