# STATUS

## What was built

A small, category-organized directory of free privacy and security resources for beginners:

- `resources.json` — 12 curated tools across 8 categories (Passwords, Encryption, Browsing, Messaging, Email & Identity, File Sync & Backup, Browser Extensions, Operating Systems). Every entry is verified free forever (no credit card required to start), has an open license, a direct https URL, no affiliate links, and beginner step-by-step usage instructions.
- `build.js` — validates `resources.json` and generates `index.html`.
- `test.js` — 9 automated tests run with `node --test`.
- `README.md` — project overview, Usage section with copy-paste commands, contributing steps, no-affiliate policy, license, and Asdale Dynamics, LLC credit.
- `LICENSE` — MIT License, copyright line exactly `Copyright (c) 2026 Asdale Dynamics, LLC`.
- `index.html` — generated static site.
- `idea.md` — idea record with VERDICT: BUILD.

## How to run it

```bash
# Generate the website
node build.js

# Open it
open index.html        # macOS/Linux
start index.html       # Windows

# Run the automated test suite
npm test
```

## Verification results

- `npm test` (node --test): 9 tests, 9 pass, 0 fail. Covers valid JSON, required fields, unique ids, declared categories, https-only URLs, no affiliate-style tokens, valid source URLs, non-empty usage steps, and generated index.html containing every resource name and the Asdale Dynamics, LLC credit.
- `node build.js`: succeeds and writes `index.html` with 12 resources across 8 categories.
- `index.html` opens as a valid HTML5 document in a browser (static file, no server required).

## Known gaps

- DuckDuckGo is listed with a proprietary (free service, not open source) license; every other entry is open source. It is included because its search service is free and requires no account, but it does not meet the "open licenses only" preference as strictly as the rest.
- Some "free tier" entries (Bitwarden) have paid upgrades; the free tier itself has no expiration and no credit card requirement.
- No CI workflows (`.github/workflows` intentionally omitted per requirements).
- The directory is static and hand-curated; there is no automated link checker or submission form yet.
