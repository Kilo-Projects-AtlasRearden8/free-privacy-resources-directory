# STATUS

## What was built

A beginner-friendly, category-organized directory of free privacy and security resources:

- `resources.json` — 12 curated tools across 8 categories (Passwords, Encryption, Browsing, Messaging, File Sync & Backup, Browser Extensions, Operating Systems). Every entry is verified free forever (no credit card required to start), has an open-source license, a direct https URL, no affiliate/referral links, and plain-English step-by-step usage instructions.
- `build.js` — validates `resources.json` and generates the static `index.html`.
- `test.js` — 9 automated tests run with `node --test`.
- `README.md` — project overview, the "free vs free trial" problem, Usage section with copy-paste commands, contributing steps, no-affiliate policy, license, and Asdale Dynamics, LLC credit.
- `LICENSE` — MIT License, copyright line exactly `Copyright (c) 2026 Asdale Dynamics, LLC`.
- `index.html` — generated static site (single file, opens directly in a browser).
- `idea.md` — idea record with VERDICT: BUILD.

## How to run it

```bash
# Generate the website
node build.js

# Open it (macOS/Linux)
open index.html

# Open it (Windows)
start index.html

# Run the automated test suite
npm test
```

## Verification results

- `npm test` (`node --test`): 9 tests, 9 pass, 0 fail. Covers valid JSON, required top-level fields, all required resource fields, unique resource ids, declared categories only, https-only URLs, no affiliate-style tokens in URLs, valid source URLs, non-empty usage steps, and generated `index.html` containing every resource name plus the Asdale Dynamics, LLC credit.
- `node build.js`: succeeds and writes `index.html` with 12 resources across 8 categories.
- `index.html` is a valid HTML5 static file; opens in a browser with no server or internet needed once built.
- All URLs verified `https`; no affiliate/referral tokens detected; every license is open source.

## Known gaps

- The directory is static and hand-curated; there is no automated link checker, submission form, or CI workflow (`.github/workflows` intentionally omitted per requirements).
- Some "free tier" entries (e.g. Bitwarden) offer paid upgrades, but the free tier itself has no expiration and no credit-card requirement.
- SearXNG's primary deployment model is self-hosting on Linux; public instances are third-party run. Listed transparently in cost/platforms.
