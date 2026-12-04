import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

// One-number BTC/USD forecast for 21:00 WIB (14:00 UTC) on 5 December 2026.
// Research as of 4 Dec 2026 ~10:50 WIB (CoinGecko + market news):
// BTC ~$52,360, down ~12% in 24h after the NSA quantum-encryption warning
// drove it to a 28-month low near $51,000; daily RSI ~19.9, deeply oversold.
// Call: an oversold relief bounce toward the $55,000 resistance, stalling
// just below it at $54,800. Invalidation: a close below $49,500 opens $44,000.
const ENTRY =
  "BTC/USD $54,800 at 21:00 WIB (14:00 UTC) 5 Dec 2026. The NSA quantum scare drove BTC -12% to a 28-month low near $51,000; daily RSI 19.9 is deeply oversold, so a relief bounce toward $55,000 resistance stalls just below it. Wrong if a close breaks $49,500 — then $44,000 opens.";

// Guard: the entry must stay a valid one-number call — 1-280 chars and it
// must carry both the forecast price and the target time, otherwise fail
// loudly instead of writing a malformed entry.
if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`entry length ${ENTRY.length} out of range 1-280`);
}
if (!ENTRY.includes("$54,800") || !ENTRY.includes("21:00 WIB")) {
  throw new Error("entry must contain the forecast price and target time");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
chmodSync("/output/entry.txt", 0o644);
