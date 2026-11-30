#!/usr/bin/env node
// Checks every URL in src/config.js. Run: npm run check-links
//   ✓ OK       2xx/3xx
//   ! BLOCKED  401/403/405/429/503: the site blocks bots; open it by hand to confirm
//   ✗ BROKEN   404/410/other errors: fix before you deploy (exit code 1)
import { TOOLS_CONFIG, VENDORS, SITE } from '../src/config.js';

const urls = new Map();
for (const [id, t] of Object.entries(TOOLS_CONFIG)) if (t.url) urls.set(t.url, t.name || id);
for (const v of VENDORS) urls.set(v.url, v.name);
urls.set(SITE.irsMileageSource, 'IRS mileage rates');
urls.set(SITE.ftcReportUrl, 'FTC fraud report');

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130 Safari/537.36';
const SOFT = new Set([401, 403, 405, 406, 429, 503]);

async function hit(url, method) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), 15000);
  try {
    const res = await fetch(url, { method, redirect: 'follow', signal: ctrl.signal, headers: { 'User-Agent': UA, Accept: 'text/html,*/*' } });
    return res.status;
  } finally { clearTimeout(t); }
}

async function check(url) {
  try {
    let status = await hit(url, 'HEAD');
    if (status >= 400) status = await hit(url, 'GET');
    if (status < 400) return { kind: 'ok', status };
    return { kind: SOFT.has(status) ? 'blocked' : 'broken', status };
  } catch (e) {
    return { kind: 'broken', status: e.name === 'AbortError' ? 'timeout' : e.cause?.code || e.message };
  }
}

const entries = [...urls.entries()];
const results = [];
const queue = [...entries];
await Promise.all(Array.from({ length: 6 }, async () => {
  while (queue.length) {
    const [url, name] = queue.shift();
    results.push({ url, name, ...(await check(url)) });
  }
}));

const icon = { ok: '✓ OK     ', blocked: '! BLOCKED', broken: '✗ BROKEN ' };
for (const r of results.sort((a, b) => a.kind.localeCompare(b.kind))) console.log(`${icon[r.kind]} ${String(r.status).padEnd(8)} ${r.name}  ${r.url}`);
const broken = results.filter((r) => r.kind === 'broken').length;
const blocked = results.filter((r) => r.kind === 'blocked').length;
console.log(`\n${results.length} links · ${results.length - broken - blocked} ok · ${blocked} blocked (check by hand) · ${broken} broken`);
process.exit(broken ? 1 : 0);
