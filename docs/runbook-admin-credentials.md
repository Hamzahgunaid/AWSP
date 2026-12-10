# Runbook: admin credentials

How to set or change the /admin sign-in details. Written for the Product Owner. Introduced by Brief 000d (register items SEC-01 and SEC-02).

The site never stores the admin password. It stores a one-way hash of it in `ADMIN_PASSWORD_HASH`. Values are entered only in Vercel. Never paste them into chat, issues, pull requests, commits or documents.

## What the site needs
Three environment variables, set in Vercel:

| Variable | What it holds |
|---|---|
| `ADMIN_USERNAME` | The admin username. Choose one that is not easy to guess. |
| `ADMIN_PASSWORD_HASH` | The hash made by the hash tool (step 2). It starts with `scrypt:`. |
| `NEXTAUTH_SECRET` | A long random value that signs the sign-in session. |

If any of the three is missing or blank, admin sign-in is refused for everyone. The server log then names the missing variable, never a value.

`ADMIN_PASSWORD` is no longer used. Delete it from Vercel (step 4).

## When to do this
- Before the first deployment that includes Brief 000d. Until the new variables are set, admin sign-in is refused.
- Whenever a password may be known to someone who should not have it, or a person with access leaves.

## Steps

### 1. Choose the new details
- A username that is not a common word such as a role name.
- A password of at least 16 characters. A password manager can generate and keep it.

### 2. Make the password hash
On your own computer, in a copy of the repository, with Node.js 22:

```bash
cd awsp-website
npm run --silent hash-password
```

- Type the password when asked, then type it again. Nothing shows while you type.
- The tool prints one line starting with `scrypt:`. That line is the value for `ADMIN_PASSWORD_HASH`.
- The tool never takes the password as an argument and never writes it to disk.
- Use `--silent`. Without it, npm adds its own lines above the hash.
- The same tool can be run from the repository root with `node scripts/hash-password.mjs`. It needs no packages installed.
- Each run gives a different hash, even for the same password. Any of them works.

### 3. Make a new session secret
On your own computer:

```bash
openssl rand -base64 32
```

Changing `NEXTAUTH_SECRET` signs out every open admin session. That is expected.

### 4. Set the values in Vercel
1. Open the project in Vercel, then Settings, then Environment Variables.
2. For each environment the admin is used in (Production, and Preview if used), add or edit:
   - `ADMIN_USERNAME`
   - `ADMIN_PASSWORD_HASH` (paste the whole `scrypt:` line)
   - `NEXTAUTH_SECRET` (the new value from step 3)
   Mark each one as Sensitive.
3. Delete `ADMIN_PASSWORD`.
4. Redeploy. Vercel applies changed variables only to new deployments (Deployments, then the latest deployment, then Redeploy).

### 5. Check
1. Open `/admin/login` on the deployed site and sign in with the new details.
2. Sign out.
3. If sign-in fails with the correct details, open the deployment's logs in Vercel and look for a line starting with `[auth]`:
   - "missing environment variable(s)": a variable is not set for this environment.
   - "ADMIN_PASSWORD_HASH is not in the expected format": the hash was not pasted whole. Paste the full line again and redeploy.
   - "too many failed attempts": see Lockout below.

## Lockout
- After 5 failed sign-ins within 15 minutes, from the same network address or for the same username, sign-in is refused for 15 minutes, even with the correct details.
- Every failed attempt also waits about one second.
- The message on the page is the same for every failure. It does not say whether the username, the password or the lockout was the cause.
- The counters are kept in the server's memory (Stage 1). They reset when Vercel starts a new server instance, for example after a redeploy. Each instance keeps its own counters. A lasting lockout comes in Stage 2 with the database.
- Anyone who knows the username can set off the lockout for it. A username that is hard to guess makes this unlikely. Do not reuse any earlier admin username or password.
- To clear a lockout sooner, redeploy.
