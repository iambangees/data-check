# DataCheck Naija 📶

Compare Nigerian data bundle prices — MTN, Airtel, Glo, T2 — by ₦ per GB.
Telegram Mini App + bot, following the PrepNaija/Orange Hunt pattern.

- **84 bundles** verified 2026-12-15 (MTN 29, Airtel 27, Glo 12, T2 16).
  Sources + confidence in [SOURCES.md](SOURCES.md). T2 prices come from its
  NCC tariff filing (T2 publishes none on its own site) and are flagged.
- **Finders:** "I have ₦X" and "I need X GB for Y days", plus full compare
  with network/category filters and best-value badges.
- **Honesty:** ₦/GB uses main/anytime data only; bonuses are notes.
  Prices change — confirm on *312# before buying.
- **Bot:** /best, /budget, /network, /alerts. Price Alert Pass 25⭐/30 days;
  alerts sent manually on verified data updates (`/setup?key=…&alerts=1`),
  not live scraping.
- Site: `site/` (GitHub Pages). Bot: `bot/worker.js` (Cloudflare Worker,
  Git-connected). Relay: `proxy/` (Vercel edge, for Telegram WebView).
- Tests: `node test-unit.js` (22), `node bot/test-bot.js` (18),
  `node test-browser.js` (10).
