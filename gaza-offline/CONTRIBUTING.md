# Contributing

Thank you for considering a contribution to Gaza Offline.

- Open an issue describing a reproducible bug or proposed improvement. Do not post private notes, sensitive data or identifying details.
- Fork the repository and create a focused branch.
- Keep all runtime assets local; avoid external dependencies, tracking and large files.
- Update both Arabic and English labels. Check right-to-left and left-to-right layouts, keyboard usage and mobile sizing.
- Test online and after the service worker is ready, test offline. Run `node --check app.js` and `node tests/smoke.cjs` (see README).
- If changing cached assets, update the service-worker cache version so users receive the new release.
- Open a pull request with a clear explanation, test details and screenshots if relevant.
- Respect the MIT license and communicate respectfully. Never fabricate metrics.

Possible future work: more original educational materials, stronger accessibility, improved storage portability, and community feedback. These are proposals, not completed features.
