// Comparison page (/compare): renders the step list, applies the saved theme,
// and tracks clicks on the "start" buttons.
import './index.css';
import { initAnalytics, track } from './analytics.js';

try {
  const saved = JSON.parse(localStorage.getItem('fieldops-launchpad-v1') || '{}');
  if (saved.theme === 'sun') document.documentElement.classList.add('sun');
} catch { /* ignore */ }
initAnalytics();

// [step, what you'd figure out alone, typical DIY time, what the launchpad gives you]
const STEPS = [
  ['Learn the job', 'What field inspection is, what it pays, which companies hire: Reddit, YouTube, Facebook groups', '2–5 hrs', 'Vetted vendor networks listed and linked'],
  ['Get an EIN', 'EIN vs. SSN, finding the real IRS site, avoiding paid "filing" sites', '30–60 min', 'Direct link to the free IRS assistant'],
  ['Business bank account', 'Comparing banks, fees and minimums for 1099 workers', '1–3 hrs', '$0/month pick + compared alternatives'],
  ['Quarterly taxes', 'No withholding on 1099 pay, 4 due dates, how much to set aside, how to pay', '1–2 hrs', 'Next due date + add all 4 to your calendar'],
  ['Mileage tracking', 'Comparing apps and their free-tier trip limits', '1–2 hrs', 'Free unlimited tracker picked'],
  ['Route planning', 'Finding a free optimizer (Google Maps won’t reorder stops)', '≈1 hr', 'Free optimizer + CSV tip'],
  ['Photo proof & scanning', 'GPS timestamp camera and a free, watermark-free scanner', '30–60 min', 'Both picked, iOS and Android links'],
  ['Insurance', 'What vendors require, what your auto policy covers, getting quotes', '1–3 hrs', 'The two questions to ask first + quote sites'],
  ['Apply to vendors', 'Spotting scams, learning what an Aspen Grove ABC# is, finding real application pages', '2–4 hrs', 'Scam red flags + direct "Apply" links'],
  ['Day-1 field kit', 'Figuring out what gear you need', '≈30 min', 'Tap-to-check gear list'],
];

const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

document.getElementById('steps').innerHTML = STEPS.map(([title, diy, time, pad], i) => `
  <li class="rounded-xl bg-zinc-900 p-4 ring-1 ring-zinc-800">
    <div class="flex items-start justify-between gap-3">
      <div class="flex min-w-0 items-start gap-3">
        <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-zinc-800 font-mono text-sm font-black text-zinc-300 ring-1 ring-zinc-700">${i + 1}</span>
        <div class="min-w-0">
          <h3 class="font-black leading-snug text-white">${esc(title)}</h3>
          <p class="mt-0.5 text-sm text-zinc-400">${esc(diy)}</p>
        </div>
      </div>
      <span class="shrink-0 whitespace-nowrap rounded-md bg-amber-400/10 px-2 py-1 font-mono text-xs font-black text-amber-300">${esc(time)}</span>
    </div>
    <p class="mt-2 flex items-start gap-2 pl-11 text-sm font-semibold text-emerald-300">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
      <span>Launchpad: ${esc(pad)}</span>
    </p>
  </li>`).join('');

document.querySelectorAll('[data-cta]').forEach((a) =>
  a.addEventListener('click', () => track('Compare CTA Click', { position: a.dataset.cta }))
);
