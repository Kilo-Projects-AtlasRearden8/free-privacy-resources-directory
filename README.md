# Free Privacy & Security Resources Directory

A beginner-friendly, category-organized directory of privacy and security tools that are actually free forever — no free trials that expire, no credit cards required to start, no affiliate links, open licenses only.

Built and maintained by Asdale Dynamics, LLC.

## The problem

When people search for "best free privacy tools," they usually land on ad-heavy affiliate sites that recommend "free trials" and freemium services. Those tools often expire, cap usage, or ask for a credit card up front — so a "free" VPN can turn into an unexpected charge.

This directory is different. Every tool listed here has a genuine free option (no credit card required to get started), a verified open license, a direct link to the tool's own website, and plain-English, step-by-step instructions for getting started. Think of it as a friendly guide written by someone who's been there, not a sales page.

## Who this is for

Anyone who wants to protect their privacy without spending money or wading through confusing jargon — especially beginners who want clear, step-by-step instructions they can follow at their own pace.

## Usage

### View the directory

```bash
# 1. Generate the website from the curated resource data
node build.js

# 2. Open it in your web browser
open index.html
```

On Windows, use `start index.html` instead of `open index.html`.

The generated `index.html` is a single static file — open it directly, no server or internet connection needed once it's built.

### Run the automated tests

```bash
# Verify the resource data validates cleanly
npm test
```

### Add or edit a resource

1. Open `resources.json`.
2. Add or edit an object in the `resources` array with these fields: `id`, `name`, `category`, `description`, `cost`, `license`, `url`, `source` (optional), `platforms`, `best_for`, `steps`.
3. Use only `https` URLs and never affiliate or referral links.
4. Run `npm test` to validate, then `node build.js` to rebuild the site.

## What's inside

Each entry lists:

- What the tool does, in plain English
- Whether it is free forever or a free tier (with no credit card required)
- Its open-source license
- Supported platforms
- Step-by-step beginner instructions for getting started

Categories:

- Passwords
- Encryption
- Browsing
- Messaging
- File Sync & Backup
- Browser Extensions
- Operating Systems

## No affiliate links

This directory contains no affiliate links, referral codes, sponsored placements, or tracking links. Every URL goes straight to the tool's own website or source repository.

## License

This project is licensed under the MIT License.

Copyright (c) 2026 Asdale Dynamics, LLC

See the [LICENSE](LICENSE) file for details.

## Credit

Created by Asdale Dynamics, LLC — beginner-friendly AI education, books and guides, and practical tools. Learn more at dylanasdale.github.io.
