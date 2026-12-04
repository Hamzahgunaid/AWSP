#!/usr/bin/env node
// audit-check.mjs: npm audit gate for CI (CLAUDE.md hard rule 10, Brief 000c).
//
// Runs `npm audit --json` in awsp-website/ and fails when any high or critical
// advisory is found, except the advisory IDs listed in ALLOWED below.
//
// Usage (from the repository root): node scripts/audit-check.mjs
// Exit codes: 0 pass, 1 high or critical finding, 2 audit could not run.

import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

// Temporary exceptions. Each entry needs the brief that allows it.
// Brief 000c: xlsx 0.18.5 has no fixed release on npm. The Product Owner
// decides its replacement or removal (docs/briefs/000c-baseline-fixes.md,
// scope item 3). Remove these entries when that decision is built.
const ALLOWED = new Map([
  [1108110, 'xlsx: GHSA-4r6h-8v6p-xvw6 prototype pollution (Brief 000c, decision open)'],
  [1108111, 'xlsx: GHSA-5pgg-2g8v-p4x9 ReDoS (Brief 000c, decision open)'],
]);

const SEVERE = new Set(['high', 'critical']);
const appDir = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'awsp-website');

let raw;
try {
  raw = execFileSync('npm', ['audit', '--json'], { cwd: appDir, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
} catch (err) {
  // npm audit exits non-zero when it finds anything; the JSON is still on stdout.
  raw = err.stdout;
}

let report;
try {
  report = JSON.parse(raw);
} catch {
  console.error('audit-check: could not parse npm audit output.');
  process.exit(2);
}
if (report.error) {
  console.error(`audit-check: npm audit failed: ${report.error.summary || report.error.code}`);
  process.exit(2);
}

const blocking = [];
const allowedSeen = new Set();
for (const [name, vuln] of Object.entries(report.vulnerabilities || {})) {
  for (const via of vuln.via) {
    if (typeof via !== 'object' || !SEVERE.has(via.severity)) continue;
    if (ALLOWED.has(via.source)) { allowedSeen.add(via.source); continue; }
    blocking.push(`${via.severity.padEnd(8)} ${name}  ${via.title}  (${via.url}, id ${via.source})`);
  }
}

for (const id of allowedSeen) console.log(`audit-check: allowed by exception: ${id} ${ALLOWED.get(id)}`);
for (const id of ALLOWED.keys()) {
  if (!allowedSeen.has(id)) console.log(`audit-check: NOTE: exception ${id} no longer needed. Remove it from scripts/audit-check.mjs.`);
}

if (blocking.length > 0) {
  console.error(`audit-check: FAILED. ${blocking.length} high or critical advisory(ies):`);
  for (const line of [...new Set(blocking)]) console.error('  ' + line);
  process.exit(1);
}
console.log('audit-check: OK. No high or critical advisories outside the listed exceptions.');
