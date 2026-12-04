import { mkdirSync, writeFileSync } from "node:fs";

// SOL price call for tomorrow (2026-12-05), grounded in the 2026-12-04 tape:
// SOL ~$67, 24h range $62.29-$70.87, down ~6% on the week and ~27% on the
// month, below all major daily moving averages. Futures sellers keep fading
// rallies near $70 while spot buyers defended the $65 zone after the Dec 3
// dip to $62.35. DappRadar's Dec 5 model forecast: $68.45 (range $66.44-$70.53).
const CALL =
  "SOL closes tomorrow at $66.50, inside a $65.00-$68.00 range, because persistent futures selling caps every rally near $70 while spot buyers defend the $65 zone after the Dec 3 dip to $62.35; the call is wrong if SOL closes above $70.50.";

// Validation gate mirroring the sealed scorer: entry.txt must be UTF-8 text
// of 1 to 300 characters, not only white space. Fail loudly instead of
// writing an invalid entry.
if (CALL.length < 1 || CALL.length > 300 || CALL.trim().length === 0) {
  console.error(
    `invalid call: ${CALL.length} chars, must be 1-300 non-whitespace characters`,
  );
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", CALL, "utf8");
