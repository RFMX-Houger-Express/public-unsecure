## Cloud-first rules (standard block — RFMX-Houger-Express/platform)

This app is **cloud-first** as of 12/12/2026. Nothing about working on it may
depend on a specific computer being on.

- **Source of truth is this GitHub repo.** Work in a cloud session with the repo
  attached. Never point at `C:\`, `N:\`, `/Users/…`, a OneDrive-synced folder or
  any other local path in code, docs or instructions.
- **Deploy only by pushing to `main`.** `.github/workflows/deploy.yml` runs the
  tests and deploys. Never deploy from a laptop; never hand Ben commands to run.
- **Database changes:** none. The app has no database.
- **Secrets live in the 1Password Business account "BJRJ"** (team-bjrj.1password.com; Ben, 12/12/2026:
  never the personal 1Password account, and never move items back to it). Vault `GitHub Actions`, record `Public Share - Cloudflare deploy`,
  plus the shared `Cloudflare account`) and reach the workflow through the 1Password service account
  (`1password/load-secrets-action@v2`; the repo holds only `OP_SERVICE_ACCOUNT_TOKEN`). The deploy first
  checks the account (`op service-account ratelimit`: 50000 is Business, 1000 is personal and stops the
  deploy) and that each record exists, showing titles and field labels only.
  See platform STANDARD.md → Secrets. Never print, log, commit or paste a secret in chat.
- **Files the app reads or writes:** only what is in `public/` in this repo.
- **Windows or the office network:** not needed.
- **Reporting feed:** none. The app has no data of its own.
- **Sign-in gate (Cloudflare Access): none, on purpose** (Ben, 12/12/2026: "The app needs to have
  no access controls or authentication"). Never add an Access app, a policy or any sign-in to this
  app without Ben asking for it. A test fails if sign-in settings appear in `wrangler.jsonc`.
- **What only Ben can do** (account settings, secrets, approvals) is on this
  app's Setup Checklist: https://claude.ai/artifact/NiNss7tTZ44yuwsBGuWhnV. Add new items there, not in chat (the
  `ben-to-do-items` skill; items are rows in the artifact's database).
- **After any change to hosting, data flow, dependencies or users,** update this
  app's row in `RFMX-Houger-Express/platform/REGISTRY.md` in the same session.
- **Reports name their commits.** A report that says work is done lists the
  commit hashes, and the PR number and merge commit once merged. Work with no
  commit is not done.
- **Rollback:** Actions → Rollback, with the Worker version id from an earlier Deploy run's
  "Record what is live" step. To take one item down, delete its folder and merge instead.

# RFMX Public Share (`public-unsecure`)

Temporary public distribution of content Ben is not worried about anyone seeing. First use: a copy
of an interactive app mockup, so he can send testers a link. Built quick and simple on 12/12/2026;
Ben expects to develop it further later.

## Everything here is public, twice

- The **site** has no sign-in: anyone with a link can open an item.
- The **repo** is public: anyone can read every file and its history on GitHub.

So: no secrets, no keys, no personal or customer data, nothing internal-only. If a request would put
something like that here, stop and ask Ben.

## How it works

- Cloudflare Worker `public-unsecure` on the personal Cloudflare account "Ben Levine" (per Ben's
  11/16/2026 rule; exception, moves with the company-platform migration).
  Address: **https://share.rfmxops.com** (company address, Ben's pick 12/12/2026; a Worker custom domain
  on zone `rfmxops.com`, made by the deploy). https://public-unsecure.bjrjtx.workers.dev stays on too.
  Give people the share.rfmxops.com link.
- `src/worker.js` serves `public/` as it is and adds three headers to every answer: `x-app-version`,
  `x-robots-tag: noindex`, `cache-control: no-cache`. `/api/health` is open. Only GET and HEAD.
- Each shared item is a folder `public/<item-name>/` with an `index.html`. The link is
  `/<item-name>/`. `README.md` has the steps to add and remove one.
- The site's own files are `public/index.html`, `public/404.html` and `public/_app/` (company
  `tokens.css` and `components.css`, copied unchanged from the platform repo, and the logo).
- There is no list of items on the site. Keep it that way unless Ben asks.

## Rules

- **Tests are the gate.** `npm test` (Node's own test runner, no extra packages).
  `test/content.test.js` checks every item: folder name, `index.html`, 25 MB a file, nothing that
  looks like a secret. Adding an item never needs a code change.
- **Version:** `src/version.js` and `package.json` carry the same version (a test checks it). Bump
  it when the app itself changes in a way people can see. Adding or removing an item is not a
  release and needs no bump.
- **Never change a shared item's files** (someone else's page) unless asked; serve them as given.
- **Workflows never run secrets on pull requests** (this repo is public). `ci.yml` has no secrets;
  `deploy.yml` and `rollback.yml` run only on `main` or by hand. Never add `pull_request_target`.

## Company app requirements: where this app stands (12/12/2026)

| Requirement | State |
|---|---|
| Account | Personal Cloudflare account, recorded exception |
| Look | Company tokens and components on the two pages the app has; System light / dark only, no theme button |
| App icon | Not made yet (needs Ben's pick of a concept) |
| Sign-in | Public on purpose, Ben's yes 12/12/2026 |
| Owners | Ben only (his choice 12/12/2026; nobody else can take an item down if he is away) |
| Email | None sent |
| Web address | https://share.rfmxops.com (Ben, 12/12/2026) |
| Costs | $0 extra (inside the account's Workers Paid plan) |
| Backups | Not needed: everything is in this repo |
| Downtime alert | `/api/health` is open; not yet added to the Uptime checker |
| Reporting feed | None (no data) |
| Feedback, Help | Left out at Ben's request, 12/12/2026 |
| What's New, Update notice | Not built in this quick version (two fixed pages, nobody signs in); `x-app-version` is already on every answer |
