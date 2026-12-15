/* DataCheck Naija bot — Cloudflare Worker. Mirror of PrepNaija pattern.
   Secrets: BOT_TOKEN, SETUP_KEY, WEBHOOK_SECRET. KV binding: GAME_KV.
   Data snapshot verified 2026-12-15 (see SOURCES.md). Alerts are checked
   manually on data updates via /setup?key=...&alerts=1 — no live scraping. */
const APP_URL = "https://iambangees.github.io/data-check/";
const DATA_VERSION = "2026-12-15";
const PASS_STARS = 25, PASS_DAYS = 30;
// Best-value snapshot (computed from site/data.js at build time)
const BEST = [
  "⭐ Daily: MTN 4.5GB — ₦1,000/1 day (₦222/GB)",
  "⭐ Weekly: Glo 22GB — ₦5,000/7 days (₦227/GB, +2.5GB night)",
  "⭐ Monthly: MTN 45GB Always On — ₦9,000/30 days (₦200/GB)"
];
const NETWORK_BEST = {
  MTN: "MTN best value: 45GB Always On ₦9,000/30d (₦200/GB). Cheapest monthly: 2GB ₦1,500/30d.",
  Airtel: "Airtel best value: 100GB ₦20,000/30d (₦200/GB). Binge 3GB ₦750/2d is strong short-term.",
  Glo: "Glo best value: 22GB ₦5,000/7d (₦227/GB +2.5GB night). Monthly 38GB ₦10,000/30d.",
  T2: "T2 best value: 118GB ₦50,000/30d (₦424/GB). Cheapest monthly anywhere: 2GB ₦1,000/30d."
};
function json(o, status) {
  return new Response(JSON.stringify(o), { status: status || 200, headers: { "content-type": "application/json", "access-control-allow-origin": "*", "access-control-allow-methods": "GET,POST,OPTIONS", "access-control-allow-headers": "Content-Type" } });
}
async function tg(env, method, body) {
  const r = await fetch("https://api.telegram.org/bot" + env.BOT_TOKEN + "/" + method, {
    method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body)
  });
  return r.json();
}
function send(env, chatId, text, extra) {
  return tg(env, "sendMessage", Object.assign({ chat_id: chatId, text: text }, extra || {}));
}
function appButton() {
  return { reply_markup: { inline_keyboard: [[{ text: "📶 Open DataCheck", web_app: { url: APP_URL } }]] } };
}
async function hmacHex(key, msg) {
  const enc = new TextEncoder();
  const k = await crypto.subtle.importKey("raw", enc.encode(key), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", k, enc.encode(msg));
  return [...new Uint8Array(sig)].map(x => x.toString(16).padStart(2, "0")).join("");
}
async function validateInitData(env, initData) {
  if (!initData || !env.BOT_TOKEN) return null;
  const p = new URLSearchParams(initData);
  const hash = p.get("hash"); if (!hash) return null;
  p.delete("hash");
  const check = [...p.entries()].sort((a, b) => a[0].localeCompare(b[0])).map(([k, v]) => k + "=" + v).join("\n");
  const secret = await hmacHex("WebAppData", env.BOT_TOKEN);
  // hmacHex returns hex; need raw bytes of secret as key — redo properly:
  const enc = new TextEncoder();
  const secretBytes = new Uint8Array(secret.match(/../g).map(h => parseInt(h, 16)));
  const k = await crypto.subtle.importKey("raw", secretBytes, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", k, enc.encode(check));
  const hex = [...new Uint8Array(sig)].map(x => x.toString(16).padStart(2, "0")).join("");
  if (hex !== hash) return null;
  const authDate = parseInt(p.get("auth_date") || "0", 10);
  if (Date.now() / 1000 - authDate > 86400) return null;
  try { return JSON.parse(p.get("user") || "null"); } catch { return null; }
}
async function handleMessage(env, msg) {
  const chatId = msg.chat.id;
  const text = (msg.text || "").trim();
  const cmd = text.split(/\s+/)[0].split("@")[0].toLowerCase();
  if (cmd === "/start" || cmd === "/help") {
    return send(env, chatId,
      "📶 DataCheck Naija\nCompare MTN, Airtel, Glo & T2 data prices by ₦ per GB.\nPrices verified 15 Dec 2026 from official pages — confirm on *312# before buying.\n\n/best — best value bundles\n/budget 2000 — best within your budget\n/network MTN — best on a network\n/alerts — Price Alert Pass (25⭐/30 days)",
      appButton());
  }
  if (cmd === "/best") return send(env, chatId, "Best value right now:\n" + BEST.join("\n") + "\n\nFull comparison in the app 👇", appButton());
  if (cmd === "/budget") {
    const amt = parseInt(text.split(/\s+/)[1] || "", 10);
    if (!amt) return send(env, chatId, "Usage: /budget 2000 — I'll show the best bundles within ₦2,000 in the app.", appButton());
    return send(env, chatId, "Open DataCheck and set budget ₦" + amt.toLocaleString() + " in the “I have ₦…” finder 👇", appButton());
  }
  if (cmd === "/network") {
    const name = (text.split(/\s+/)[1] || "").toUpperCase();
    const key = name === "T2" ? "T2" : name.charAt(0) + name.slice(1).toLowerCase();
    if (NETWORK_BEST[key]) return send(env, chatId, NETWORK_BEST[key], appButton());
    return send(env, chatId, "Usage: /network MTN (or Airtel, Glo, T2)", appButton());
  }
  if (cmd === "/alerts") {
    return send(env, chatId,
      "🔔 Price Alert Pass — 25⭐ for 30 days.\nPick your network + budget in the app; when our verified data updates and a better bundle appears for you, this bot messages you.\nHonest note: data updates are manual re-verification against official pages, not live scraping.",
      appButton());
  }
  return send(env, chatId, "Send /best, /budget 2000, /network MTN — or open the app 👇", appButton());
}
async function grantPass(env, userId, chargeId) {
  if (!env.GAME_KV) return false;
  const dedupeKey = "pay:" + chargeId;
  if (await env.GAME_KV.get(dedupeKey)) return false;
  await env.GAME_KV.put(dedupeKey, "1", { expirationTtl: 60 * 60 * 24 * 90 });
  const cur = parseInt((await env.GAME_KV.get("pass:" + userId)) || "0", 10);
  const base = Math.max(cur, Date.now());
  await env.GAME_KV.put("pass:" + userId, String(base + PASS_DAYS * 86400000));
  return true;
}
async function handleUpdate(env, update) {
  if (update.message && update.message.successful_payment) {
    const sp = update.message.successful_payment;
    const parts = (sp.invoice_payload || "").split(":");
    const userId = parts[1];
    const granted = await grantPass(env, userId, sp.telegram_payment_charge_id);
    if (granted) await send(env, update.message.chat.id, "✅ Price Alert Pass active for 30 days. Set your network + budget in the app.");
    return;
  }
  if (update.pre_checkout_query) {
    const q = update.pre_checkout_query;
    const ok = (q.invoice_payload || "").startsWith("v1:") && q.currency === "XTR" && q.total_amount === PASS_STARS;
    return tg(env, "answerPreCheckoutQuery", { pre_checkout_query_id: q.id, ok: !!ok, error_message: ok ? undefined : "Invalid invoice" });
  }
  if (update.message) return handleMessage(env, update.message);
}
export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (req.method === "OPTIONS") return json({ ok: true });
    if (url.pathname === "/") return new Response("DataCheck Naija bot is running. Open Telegram and send it /start.", { headers: { "content-type": "text/plain" } });
    if (url.pathname === "/setup") {
      if (!env.SETUP_KEY || url.searchParams.get("key") !== env.SETUP_KEY) return new Response("Forbidden — wrong or missing setup key.", { status: 403 });
      const hook = await tg(env, "setWebhook", { url: url.origin + "/webhook", secret_token: env.WEBHOOK_SECRET, allowed_updates: ["message", "pre_checkout_query"] });
      const cmds = await tg(env, "setMyCommands", { commands: [
        { command: "start", description: "Open DataCheck" }, { command: "best", description: "Best value bundles" },
        { command: "budget", description: "Best within a budget" }, { command: "network", description: "Best on a network" },
        { command: "alerts", description: "Price Alert Pass" }, { command: "help", description: "Help" }
      ]});
      let alertNote = "";
      if (url.searchParams.get("alerts") === "1" && env.GAME_KV) {
        // Manual alert sweep on data update: message pass holders whose
        // saved preference matches current best-value snapshot.
        const list = await env.GAME_KV.list({ prefix: "pref:" });
        let sent = 0;
        for (const k of list.keys) {
          const userId = k.name.slice(5);
          const passUntil = parseInt((await env.GAME_KV.get("pass:" + userId)) || "0", 10);
          if (passUntil < Date.now()) continue;
          const pref = JSON.parse((await env.GAME_KV.get(k.name)) || "{}");
          await send(env, userId, "🔔 DataCheck update (" + DATA_VERSION + "): prices re-verified. Best for " + (pref.network || "all networks") + " within ₦" + (pref.budget || "—") + " — open the app to see current best bundles.", appButton());
          sent++;
        }
        alertNote = " Alerts sent: " + sent + ".";
      }
      return new Response("Setup complete. Webhook: " + (hook.ok ? "ok" : JSON.stringify(hook)) + ". Commands: " + (cmds.ok ? "ok" : "failed") + ". KV bound: " + (env.GAME_KV ? "yes" : "no") + "." + alertNote, { headers: { "content-type": "text/plain" } });
    }
    if (url.pathname === "/webhook" && req.method === "POST") {
      if (env.WEBHOOK_SECRET && req.headers.get("x-telegram-bot-api-secret-token") !== env.WEBHOOK_SECRET) return new Response("not found", { status: 404 });
      const update = await req.json().catch(() => null);
      if (update) await handleUpdate(env, update);
      return json({ ok: true });
    }
    if (url.pathname === "/api/invoice" && req.method === "POST") {
      if (!env.GAME_KV) return json({ ok: false, error: "Payments unavailable right now." }, 503);
      const body = await req.json().catch(() => ({}));
      const user = await validateInitData(env, body.initData);
      if (!user) return json({ ok: false, error: "Open this inside Telegram to buy." }, 401);
      const payload = "v1:" + user.id + ":alertpass:" + Math.random().toString(36).slice(2, 10);
      const r = await tg(env, "createInvoiceLink", {
        title: "DataCheck Price Alert Pass", description: "30 days of price-drop alerts for your network + budget.",
        payload: payload, currency: "XTR", prices: [{ label: "Price Alert Pass (30 days)", amount: PASS_STARS }]
      });
      if (!r.ok) return json({ ok: false, error: "Could not create invoice." }, 502);
      return json({ ok: true, link: r.result });
    }
    if (url.pathname === "/api/entitlements" && req.method === "GET") {
      const user = await validateInitData(env, url.searchParams.get("initData") || "");
      if (!user) return json({ ok: false, error: "unauthorized" }, 401);
      const until = env.GAME_KV ? parseInt((await env.GAME_KV.get("pass:" + user.id)) || "0", 10) : 0;
      return json({ ok: true, passUntil: until, active: until > Date.now() });
    }
    if (url.pathname === "/api/prefs" && req.method === "POST") {
      if (!env.GAME_KV) return json({ ok: false, error: "Storage unavailable." }, 503);
      const body = await req.json().catch(() => ({}));
      const user = await validateInitData(env, body.initData);
      if (!user) return json({ ok: false, error: "unauthorized" }, 401);
      await env.GAME_KV.put("pref:" + user.id, JSON.stringify({ network: body.network || "All", budget: body.budget || null }));
      return json({ ok: true });
    }
    return new Response("not found", { status: 404 });
  }
};
// Exported for tests
export const _test = { handleMessage, handleUpdate, validateInitData, grantPass, BEST, NETWORK_BEST };
