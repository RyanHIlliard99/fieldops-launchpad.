#!/usr/bin/env node
// Builds the HTML for the downloadable starter sheet from src/config.js,
// so the PDF always matches the app's picks and links.
// Usage: node scripts/build-starter-sheet.mjs > /tmp/starter-sheet.html
// Then render it to public/starter-sheet.pdf with any headless browser
// (e.g. Chrome: "Print → Save as PDF", Letter size, no margins/headers).
import { SITE, TOOLS_CONFIG, STEPS, VENDORS, FIELD_KIT, ABOUT } from '../src/config.js';

const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const short = (u) => u.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

// Next four federal estimated-tax due dates (weekend → Monday).
function taxDates(today = new Date()) {
  const shift = (d) => { if (d.getDay() === 6) d.setDate(d.getDate() + 2); if (d.getDay() === 0) d.setDate(d.getDate() + 1); return d; };
  const out = [];
  for (let y = today.getFullYear() - 1; y <= today.getFullYear() + 1; y++) {
    out.push(['Q1 ' + y, shift(new Date(y, 3, 15))], ['Q2 ' + y, shift(new Date(y, 5, 15))], ['Q3 ' + y, shift(new Date(y, 8, 15))], ['Q4 ' + y, shift(new Date(y + 1, 0, 15))]);
  }
  return out.filter(([, d]) => d >= today).sort((a, b) => a[1] - b[1]).slice(0, 4);
}

const updated = new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
const rows = STEPS.filter((s) => !s.isDirectory).map((s, i) => {
  const tools = s.picks.flatMap((p) => (p.tool ? (Array.isArray(p.tool) ? p.tool : [p.tool]) : [])).map((t) => TOOLS_CONFIG[t]);
  const pick = tools.length ? tools.map((t) => t.name).join(' / ') : s.picks.map((p) => p.name).join(' / ');
  const links = tools.map((t) => `<a href="${esc(t.url)}">${esc(short(t.url))}</a>`).join('<br>');
  return `<tr><td class="box">☐</td><td><b>${i + 1}. ${esc(s.title)}</b><div class="why">${esc(s.proTip)}</div></td><td>${esc(pick)}</td><td class="link">${links || '—'}</td></tr>`;
}).join('');

const vendors = VENDORS.map((v) => `<tr><td class="box">☐</td><td><b>${esc(v.name)}</b><div class="why">${esc(v.workType)}</div></td><td>${esc(v.requirement)}</td><td class="link"><a href="${esc(v.url)}">${esc(short(v.url))}</a></td></tr>`).join('');

console.log(`<!doctype html><html><head><meta charset="utf-8"><title>FieldOps Launchpad Starter Sheet</title>
<style>
@page{size:letter;margin:0.45in}
*{box-sizing:border-box}
body{font:10px/1.35 -apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;color:#111;margin:0}
.top{display:flex;justify-content:space-between;align-items:flex-end;border-bottom:3px solid #10B981;padding-bottom:6px}
h1{font-size:20px;margin:0;letter-spacing:-.3px}
h1 span{color:#047857}
.sub{color:#444;margin-top:2px}
.meta{text-align:right;color:#555}
h2{font-size:12px;margin:12px 0 4px;text-transform:uppercase;letter-spacing:.5px;color:#047857}
table{width:100%;border-collapse:collapse}
td{border-bottom:1px solid #e5e7eb;padding:4px 5px;vertical-align:top}
td.box{width:14px;font-size:12px}
td.link{word-break:break-all;width:28%}
.why{color:#555;margin-top:1px}
a{color:#047857;text-decoration:none}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:4px}
.card{border:1px solid #e5e7eb;border-radius:6px;padding:6px 8px}
.card b{display:block;margin-bottom:2px}
.flags li{margin:1px 0}
.foot{margin-top:10px;color:#666;font-size:8.5px;border-top:1px solid #e5e7eb;padding-top:5px}
</style></head><body>
<div class="top"><div><h1>FieldOps <span>Launchpad</span>: $0/Month Starter Sheet</h1>
<div class="sub">The setup checklist for new 1099 field inspectors. Interactive version: <a href="https://fieldops-launchpad.netlify.app">fieldops-launchpad.netlify.app</a></div></div>
<div class="meta">Updated ${esc(updated)}<br>${esc(ABOUT.tagline)}</div></div>

<h2>Your setup, in order</h2>
<table>${rows}</table>

<div class="grid">
<div class="card"><b>Next IRS estimated-tax due dates</b>${taxDates().map(([q, d]) => `${esc(q)}: ${d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}`).join('<br>')}<br><span class="why">Pay free with IRS Direct Pay. Dates move to the next business day on weekends/holidays.</span></div>
<div class="card"><b>Key numbers</b>IRS Business &amp; Specialty Tax Line (EIN help / Letter 147C): 1-800-829-4933<br>${SITE.irsMileageYear} IRS mileage rate: $${SITE.irsMileageRate}/mile (verify yearly at irs.gov)<br>Report scams: reportfraud.ftc.gov</div>
</div>

<h2>Apply to vendor networks</h2>
<table>${vendors}</table>

<div class="grid">
<div class="card"><b>Day-1 field kit</b>${FIELD_KIT.map((k) => '☐ ' + esc(k.label)).join('<br>')}</div>
<div class="card flags"><b>Scam red flags: walk away</b>☐ Deposit a check, send part of it back<br>☐ "Training" or "activation" fee by gift card / app transfer<br>☐ Recruited by text, WhatsApp or Telegram<br>☐ Guaranteed high pay before your first job</div>
</div>

<div class="foot">Some links on FieldOps Launchpad may earn a referral credit at $0 extra cost to you. Every recommended tool has a free tier, except insurance (free quotes, paid coverage). Free-tier limits and vendor terms change; verify before signing up. Not tax, legal or insurance advice. © ${new Date().getFullYear()} FieldOps Launchpad.</div>
</body></html>`);
