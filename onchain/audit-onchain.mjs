import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";

const file = new URL("./index-onchain.html", import.meta.url);
const source = await readFile(file, "utf8");
const manifest = JSON.parse(
  await readFile(new URL("./manifest.json", import.meta.url), "utf8"),
);
const bytes = Buffer.byteLength(source);
const sha256 = createHash("sha256").update(source).digest("hex");

const forbidden = {
  fetch: /\bfetch\s*\(/i,
  xhr: /\bXMLHttpRequest\b/i,
  websocket: /\bWebSocket\b/i,
  event_source: /\bEventSource\b/i,
  localhost: /\b(?:localhost|127\.0\.0\.1)\b/i,
  pyodide: /\bPyodide\b/i,
  python: /\bPython\b/i,
  cdn: /\bcdn\b/i,
  external_script: /<script\b[^>]*\bsrc\s*=/i,
  external_stylesheet: /<link\b[^>]*\brel\s*=\s*["']?stylesheet/i,
  remote_font: /fonts\.(?:googleapis|gstatic)\.com/i,
};

const blockers = Object.entries(forbidden)
  .filter(([, pattern]) => pattern.test(source))
  .map(([name]) => name);

const scripts = [...source.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)];
const styles = [...source.matchAll(/<style(?:\s[^>]*)?>([\s\S]*?)<\/style>/gi)];

let javascriptParses = false;
let javascriptError = null;
try {
  for (const script of scripts) new Function(script[1]);
  javascriptParses = true;
} catch (error) {
  javascriptError = error instanceof Error ? error.message : String(error);
  blockers.push("javascript_syntax");
}

const requiredStrings = [
  "507999.bitmap",
  "3,510",
  "Hood</dt><dd>251",
  "2505f63d9bf8aad28ddfc7b6dc49e0fa38a3196f7d159f29235585d3fd6958d0i0",
  "Discoverability never calls the connectivity function.",
  "No external dependencies",
];

const missingRequiredStrings = requiredStrings.filter(
  (text) => !source.includes(text),
);
if (missingRequiredStrings.length) blockers.push("required_content");
if (manifest.file.bytes !== bytes) blockers.push("manifest_size");
if (manifest.file.sha256 !== sha256) blockers.push("manifest_sha256");

const report = {
  status: blockers.length === 0 ? "PASS" : "FAIL",
  file: "onchain/index-onchain.html",
  bytes,
  sha256,
  content_type: "text/html;charset=utf-8",
  inline_style_blocks: styles.length,
  inline_script_blocks: scripts.length,
  javascript_parses: javascriptParses,
  javascript_error: javascriptError,
  outbound_requests_declared: 0,
  blockers,
  missing_required_strings: missingRequiredStrings,
};

console.log(JSON.stringify(report, null, 2));
if (blockers.length) process.exitCode = 1;
