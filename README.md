# Free Privacy & Security Resources Directory

A category-organized directory of privacy and security tools that are actually free forever — no free trials that auto-charge, no affiliate links, open licenses only, with plain-English beginner usage steps for every tool.

Built and maintained by Asdale Dynamics, LLC.

## The problem

When people search for "best free privacy tools," they usually land on ad-heavy affiliate sites that recommend "free trials" and freemium services — tools that expire, cap usage, or ask for a credit card up front. This directory only lists tools with a genuine free option (no credit card required to start), verified open licenses, and no affiliate links.

## Usage

### View the directory

```bash
# 1. Generate the website from the curated data
node build.js

# 2. Open it in your browser
open index.html
```

On Windows, use `start index.html` instead of `open index.html`.

### Run the tests

```bash
# Verify the resource data validates cleanly
npm test
```

### Add or edit a resource

1. Open `resources.json`.
2. Add an object to the `resources` array with these fields: `id`, `name`, `category`, `description`, `cost`, `license`, `url`, `source` (optional), `platforms`, `best_for`, `steps`.
3. Use only `https` URLs and no affiliate links.
4. Run `npm test` to validate, then `node build.js` to rebuild the site.

## What's inside

Each entry lists:
- What the tool does, in plain English
- Whether it is free forever or a free tier (with no credit card required)
- Its open license
- Supported platforms
- Step-by-step beginner instructions for getting started

Categories:

- Passwords
- Encryption
- Browsing
- Messaging
- Email & Identity
- File Sync & Backup
- Browser Extensions
- Operating Systems

## No affiliate links

This directory contains no affiliate links, referral codes, or sponsored placements. Every URL links directly to the tool's own website or source repository.

## License

This project is licensed under the MIT License.

Copyright (c) 2026 Asdale Dynamics, LLC

See the [LICENSE](LICENSE) file for details.

## Credit

Created by Asdale Dynamics, LLC — beginner-friendly AI education, books and guides, and practical tools.
