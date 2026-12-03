# Wenxi Gao homepage

Hosted source is in public/; server implementation is in worker/index.mjs. Edit public/profile.js for personal details and publications.

Build: node scripts/build.mjs
Check: node scripts/check-worker.mjs

The Worker embeds all assets and uses the Sites-managed BUCKET R2 binding for anonymous visit records. Only approximate country, city and minute-level timestamp are saved; no full IP address, name or device identifiers are retained. The public visitor panel summarizes the latest 1,000 records and refreshes every 30 seconds. Browser session storage suppresses repeat visits within 30 minutes in the same tab; counts are approximate, not unique people. Bots are excluded on a best-effort basis. Source records persist in the bucket.

The QR encodes https://wenxi-gao-research.chattydragonfly16.chatgpt.site and is served locally at assets/website-qr.png.

GitHub Pages: copy contents of public/ into a Pages repository. The worker analytics endpoints require this hosted Worker and do not run on GitHub Pages. The Pages workflow publishes public/ as a static fallback.

Education, conference labels and author lists follow the owner's supplied content. LiteVAR's linked arXiv version additionally lists Xuefei Ning; the homepage follows the owner-supplied workshop author list.

Browser QA was unavailable in this environment. Worker request handling, embedded assets and analytics have automated checks.

Public hosted site: https://wenxi-gao-research.chattydragonfly16.chatgpt.site

This repository excludes Sites hosting identity. For GitHub Pages, the page is static; the visitor panel requires a separately configured analytics backend.
