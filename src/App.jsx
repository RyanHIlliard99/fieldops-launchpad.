import React, { useEffect, useMemo, useState } from 'react';
import {
  SITE, TOOLS_CONFIG, STEPS, VENDORS, VENDOR_FILTERS, FIELD_KIT, US_STATES,
  EMAIL_CAPTURE, RED_FLAGS, LICENSE_NOTE, ABOUT, PAY_REALITY, CALC_DEFAULTS, ASK_FAQ, JOB_INTRO,
} from './config.js';
import { track } from './analytics.js';

const TOTAL_MINUTES = STEPS.reduce((a, s) => a + s.minutes, 0);

// ---------------------------------------------------------------------------
// localStorage persistence (wrapped: storage can be blocked or unavailable)
// ---------------------------------------------------------------------------
const DEFAULT_STATE = { completed: {}, skipped: {}, region: '', notes: {}, kit: {}, theme: 'night' };

function loadState() {
  try {
    const raw = localStorage.getItem(SITE.storageKey);
    return raw ? { ...DEFAULT_STATE, ...JSON.parse(raw) } : DEFAULT_STATE;
  } catch {
    return DEFAULT_STATE;
  }
}
function saveState(s) {
  try { localStorage.setItem(SITE.storageKey, JSON.stringify(s)); } catch { /* ignore */ }
}

// Backup codes: base64 of the JSON state (UTF-8 safe)
const encodeState = (s) => btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(s))));
function decodeState(code) {
  const bytes = Uint8Array.from(atob(code.trim()), (c) => c.charCodeAt(0));
  const obj = JSON.parse(new TextDecoder().decode(bytes));
  if (typeof obj !== 'object' || !obj || typeof obj.completed !== 'object') throw new Error('bad');
  return { ...DEFAULT_STATE, ...obj };
}

// ---------------------------------------------------------------------------
// Estimated tax due dates (Apr 15, Jun 15, Sep 15, Jan 15; weekend → Monday)
// ---------------------------------------------------------------------------
function shiftWeekend(d) {
  const day = d.getDay();
  if (day === 6) d.setDate(d.getDate() + 2);
  if (day === 0) d.setDate(d.getDate() + 1);
  return d;
}
function upcomingTaxDates(today = new Date(), count = 4) {
  const start = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const out = [];
  for (let y = today.getFullYear() - 1; y <= today.getFullYear() + 1; y++) {
    out.push(
      { label: `Q1 ${y}`, date: shiftWeekend(new Date(y, 3, 15)) },
      { label: `Q2 ${y}`, date: shiftWeekend(new Date(y, 5, 15)) },
      { label: `Q3 ${y}`, date: shiftWeekend(new Date(y, 8, 15)) },
      { label: `Q4 ${y}`, date: shiftWeekend(new Date(y + 1, 0, 15)) },
    );
  }
  return out.filter((d) => d.date >= start).sort((a, b) => a.date - b.date).slice(0, count);
}
const fmtDate = (d) => d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
const icsDate = (d) => `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;

function downloadIcs(dates) {
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
  const events = dates.map((d) => [
    'BEGIN:VEVENT',
    `UID:fieldops-${icsDate(d.date)}@fieldopslaunchpad`,
    `DTSTAMP:${stamp}`,
    `DTSTART;VALUE=DATE:${icsDate(d.date)}`,
    `SUMMARY:IRS estimated tax payment due (${d.label})`,
    'DESCRIPTION:Pay with IRS Direct Pay (Estimated Tax / 1040-ES). Move the same amount out of your Tax Pocket.',
    'BEGIN:VALARM', 'TRIGGER:-P3D', 'ACTION:DISPLAY', 'DESCRIPTION:Estimated tax due in 3 days', 'END:VALARM',
    'END:VEVENT',
  ].join('\r\n'));
  const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//FieldOps Launchpad//EN', ...events, 'END:VCALENDAR'].join('\r\n');
  try {
    const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
    const a = Object.assign(document.createElement('a'), { href: url, download: 'estimated-tax-dates.ics' });
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
    track('Calendar Download');
  } catch { /* ignore */ }
}

// ---------------------------------------------------------------------------
// Icons
// ---------------------------------------------------------------------------
const Icon = {
  Check: (p) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>),
  Chevron: (p) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M6 9l6 6 6-6" /></svg>),
  Ext: (p) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M7 17L17 7M9 7h8v8" /></svg>),
  Bolt: (p) => (<svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" /></svg>),
  Box: (p) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M21 8l-9-5-9 5 9 5 9-5zM3 8v8l9 5 9-5V8M12 13v8" /></svg>),
  Print: (p) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M6 9V3h12v6M6 18H4a1 1 0 01-1-1v-6a2 2 0 012-2h14a2 2 0 012 2v6a1 1 0 01-1 1h-2M7 14h10v7H7z" /></svg>),
  Search: (p) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" {...p}><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>),
  Close: (p) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" {...p}><path d="M6 6l12 12M18 6L6 18" /></svg>),
  Shield: (p) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z" /><path d="M9 12l2 2 4-4" /></svg>),
  Alert: (p) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 3L2 20h20L12 3z" /><path d="M12 10v4M12 17.5v.01" /></svg>),
  Sun: (p) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" {...p}><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>),
  Moon: (p) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z" /></svg>),
  Calendar: (p) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18" /></svg>),
  Menu: (p) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" {...p}><path d="M4 7h16M4 12h16M4 17h16" /></svg>),
  Chat: (p) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M21 12a8 8 0 01-11.6 7.1L4 20l1-4.6A8 8 0 1121 12z" /></svg>),
  Send: (p) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 6l6 6-6 6" /></svg>),
  Mail: (p) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></svg>),
};

// ---------------------------------------------------------------------------
// Atoms
// ---------------------------------------------------------------------------
function ExtLink({ href, children, className = '', variant = 'primary', trackName }) {
  const styles = {
    primary: 'bg-emerald-500 text-zinc-950 hover:bg-emerald-400',
    ghost: 'bg-zinc-800 text-zinc-100 hover:bg-zinc-700 ring-1 ring-zinc-700',
  };
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer sponsored"
      onClick={() => track('Outbound Click', { tool: trackName || String(children), url: href })}
      className={`inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg px-4 py-2.5 text-sm font-bold transition active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${styles[variant]} ${className}`}
    >
      {children}
      <Icon.Ext className="h-4 w-4" aria-hidden="true" />
    </a>
  );
}

const Verified = ({ when }) =>
  when ? <span className="ml-1 rounded bg-zinc-800 px-1.5 py-0.5 font-mono text-[10px] font-bold text-zinc-400">Verified {when}</span> : null;

function BigCheckbox({ checked, onChange, label }) {
  return (
    <label className="group inline-flex min-h-[48px] cursor-pointer select-none items-center gap-3 rounded-xl bg-zinc-900 px-3 py-2 ring-1 ring-zinc-700 transition hover:ring-emerald-500/60">
      <input type="checkbox" className="peer sr-only" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span
        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md border-2 transition peer-focus-visible:ring-2 peer-focus-visible:ring-emerald-400 ${
          checked ? 'border-emerald-500 bg-emerald-500 text-zinc-950' : 'border-zinc-500 bg-zinc-950 text-transparent'
        }`}
        aria-hidden="true"
      >
        <Icon.Check className="h-4 w-4" />
      </span>
      <span className={`text-sm font-bold ${checked ? 'text-emerald-400' : 'text-zinc-200'}`}>{label}</span>
    </label>
  );
}

const HeaderBtn = ({ children, className = '', ...rest }) => (
  <button
    {...rest}
    className={`inline-flex min-h-[40px] min-w-[40px] items-center justify-center gap-1.5 rounded-lg px-2.5 text-xs font-bold ring-1 transition sm:px-3 ${className}`}
  >
    {children}
  </button>
);

// ---------------------------------------------------------------------------
// Sticky header / progress dashboard
// ---------------------------------------------------------------------------
const NAV_LINKS = [
  { href: '#job', label: 'The job' },
  { href: '#setup', label: 'Setup steps' },
  { href: '#pay', label: 'What it pays' },
  { href: '#calc', label: 'Job calculator' },
  { href: '#companies', label: 'Companies hiring' },
  { href: '#about', label: "Ryan's story" },
  { href: '/compare', label: 'DIY vs. this' },
  { href: '/starter-sheet.pdf', label: 'Starter sheet (PDF)', external: true },
];

function Header({ doneCount, total, minutesLeft, onReset, onPrint, onOpenKit, kitDone, theme, onTheme, onAsk, onNavigate }) {
  const [confirming, setConfirming] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pct = Math.round((doneCount / total) * 100);

  useEffect(() => {
    if (!confirming) return;
    const t = setTimeout(() => setConfirming(false), 3500);
    return () => clearTimeout(t);
  }, [confirming]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const go = (link) => {
    setMenuOpen(false);
    track('Nav Click', { to: link.href });
    if (link.href.startsWith('#')) onNavigate(link.href.slice(1));
  };

  const tool = 'flex min-h-[48px] w-full items-center gap-3 rounded-xl px-3 text-left text-sm font-bold text-zinc-200 hover:bg-zinc-800';

  return (
    <header className="no-print sticky top-0 z-30 border-b border-zinc-800 bg-zinc-950/90 backdrop-blur supports-[backdrop-filter]:bg-zinc-950/75">
      <div className="mx-auto max-w-5xl px-4 pb-3 pt-[max(0.75rem,env(safe-area-inset-top))]">
        <div className="flex items-center justify-between gap-2">
          <a href="/" className="flex min-w-0 items-center gap-2" aria-label="FieldOps Launchpad home">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-emerald-500 text-zinc-950">
              <Icon.Bolt className="h-5 w-5" />
            </span>
            <span className="text-[15px] font-black leading-[1.05] tracking-tight sm:text-lg">
              FieldOps <br className="sm:hidden" /><span className="text-emerald-400">Launchpad</span>
            </span>
          </a>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
            {NAV_LINKS.slice(0, 5).map((l) => (
              <a key={l.href} href={l.href} onClick={(e) => { if (l.href.startsWith('#')) e.preventDefault(); go(l); }} className="rounded-lg px-3 py-2 text-sm font-bold text-zinc-300 hover:bg-zinc-800 hover:text-white">
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-1.5">
            <HeaderBtn onClick={onAsk} className="bg-emerald-500 text-zinc-950 ring-emerald-500 hover:bg-emerald-400" aria-label="Ask FieldOps a question">
              <Icon.Chat className="h-4 w-4" />
              <span>Ask</span>
            </HeaderBtn>
            <HeaderBtn
              onClick={() => setMenuOpen((o) => !o)}
              className="bg-zinc-800 text-zinc-200 ring-zinc-700 hover:bg-zinc-700"
              aria-expanded={menuOpen}
              aria-controls="site-menu"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            >
              {menuOpen ? <Icon.Close className="h-5 w-5" /> : <Icon.Menu className="h-5 w-5" />}
              <span className="hidden sm:inline">Menu</span>
            </HeaderBtn>
          </div>
        </div>

        {menuOpen && (
          <div id="site-menu" className="mt-3 grid gap-3 rounded-2xl bg-zinc-900 p-3 ring-1 ring-zinc-700 sm:grid-cols-2">
            <div>
              <p className="px-3 pb-1 font-mono text-[11px] font-black uppercase tracking-wider text-zinc-500">Go to</p>
              {NAV_LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  target={l.external ? '_blank' : undefined}
                  rel={l.external ? 'noopener' : undefined}
                  onClick={(e) => { if (l.href.startsWith('#')) e.preventDefault(); go(l); }}
                  className={tool}
                >
                  {l.label}
                </a>
              ))}
            </div>
            <div>
              <p className="px-3 pb-1 font-mono text-[11px] font-black uppercase tracking-wider text-zinc-500">Tools</p>
              <button className={tool} onClick={() => { setMenuOpen(false); onOpenKit(); }}>
                <Icon.Box className="h-5 w-5 text-amber-400" /> Field kit checklist <span className="ml-auto font-mono text-xs text-amber-300">{kitDone}/{FIELD_KIT.length}</span>
              </button>
              <button className={tool} onClick={onTheme}>
                {theme === 'sun' ? <Icon.Moon className="h-5 w-5" /> : <Icon.Sun className="h-5 w-5" />}
                {theme === 'sun' ? 'Night mode' : 'Sunlight mode (outdoors)'}
              </button>
              <button className={tool} onClick={() => { setMenuOpen(false); onPrint(); }}>
                <Icon.Print className="h-5 w-5" /> Print my checklist
              </button>
              <button className={tool} onClick={() => { setMenuOpen(false); onNavigate('backup'); }}>
                <Icon.Shield className="h-5 w-5" /> Back up my progress
              </button>
              <button
                className={`${tool} ${confirming ? 'bg-red-500 text-white hover:bg-red-500' : 'text-zinc-400'}`}
                onClick={() => (confirming ? (onReset(), setConfirming(false), setMenuOpen(false)) : setConfirming(true))}
              >
                <Icon.Close className="h-5 w-5" /> {confirming ? 'Tap again to erase all progress' : 'Reset progress'}
              </button>
            </div>
          </div>
        )}

        <div className="mt-3">
          <div className="mb-1.5 flex items-baseline justify-between text-xs">
            <span className="font-bold text-zinc-200">
              <span className="font-mono text-emerald-400">{doneCount}</span> of {total} steps done
            </span>
            <span className="font-mono text-zinc-400">{minutesLeft > 0 ? `~${minutesLeft} min left` : 'Set up ✓ Go apply'}</span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-zinc-800" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Setup progress">
            <div className="h-full rounded-full bg-emerald-500 transition-all duration-500" style={{ width: `${pct}%` }} />
          </div>
        </div>
      </div>
    </header>
  );
}

// ---------------------------------------------------------------------------
// Step building blocks
// ---------------------------------------------------------------------------
function PickBox({ pick }) {
  const tools = pick.tool ? (Array.isArray(pick.tool) ? pick.tool : [pick.tool]).map((t) => TOOLS_CONFIG[t]) : [];
  const name = pick.name || tools[0]?.name;
  const freeTier = pick.freeTier || tools[0]?.freeTier;
  return (
    <div className="relative overflow-hidden rounded-xl bg-emerald-500/[0.07] p-4 ring-1 ring-emerald-500/40">
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <span className="rounded bg-emerald-500 px-2 py-0.5 font-mono text-[11px] font-black tracking-wider text-zinc-950">{pick.badge || "RYAN'S $0 PICK"}</span>
        {pick.label && <span className="text-xs font-semibold uppercase tracking-wide text-emerald-300/80">{pick.label.replace('Best Free Pick ', '')}</span>}
        <Verified when={tools[0]?.verified} />
      </div>
      <h4 className="text-lg font-black text-white">{name}</h4>
      {freeTier && <p className="mt-0.5 font-mono text-xs text-emerald-300">{freeTier}</p>}
      <p className="mt-2 text-sm leading-relaxed text-zinc-300">{pick.why}</p>
      {tools.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {tools.map((t) => (
            <ExtLink key={t.url} href={t.url} trackName={t.name}>
              {tools.length > 1 ? (t.name.includes('iOS') ? 'Get for iOS' : 'Get for Android') : `Open ${t.name.split(' (')[0]}`}
            </ExtLink>
          ))}
        </div>
      )}
    </div>
  );
}

function AltDrawer({ step }) {
  const [open, setOpen] = useState(false);
  if (!step.alternatives?.length) return null;
  const items = step.alternatives.map((a) => (typeof a === 'string' ? { ...TOOLS_CONFIG[a], note: step.altNotes?.[a] } : a));
  const label = step.id === 'insurance' ? 'Compare quotes (paid coverage)' : "Other options, if mine doesn't fit you";
  return (
    <div className="rounded-xl ring-1 ring-zinc-800">
      <button onClick={() => setOpen((o) => !o)} aria-expanded={open} className="flex min-h-[48px] w-full items-center justify-between gap-2 rounded-xl px-4 py-3 text-left text-sm font-bold text-zinc-200 hover:bg-zinc-900">
        <span>{label} <span className="ml-1 font-mono text-xs text-zinc-500">({items.length})</span></span>
        <Icon.Chevron className={`h-5 w-5 text-zinc-400 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <ul className="divide-y divide-zinc-800 border-t border-zinc-800">
          {items.map((it) => (
            <li key={it.name} className="flex flex-col gap-3 px-4 py-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0">
                <p className="font-bold text-zinc-100">{it.name}<Verified when={it.verified} /></p>
                {it.freeTier && <p className="mt-0.5 font-mono text-xs text-emerald-300/90">{it.freeTier}</p>}
                {(it.note || it.detail) && <p className="mt-1 text-sm text-zinc-400">{it.note || it.detail}</p>}
                {it.phone && <p className="mt-1 font-mono text-sm font-bold text-zinc-200">{it.phone}</p>}
              </div>
              {it.url && <ExtLink href={it.url} variant="ghost" className="shrink-0" trackName={it.name}>Visit</ExtLink>}
              {it.phone && (
                <a href={`tel:${it.phone.replace(/[^0-9]/g, '')}`} className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-lg bg-zinc-800 px-4 text-sm font-bold text-zinc-100 ring-1 ring-zinc-700 hover:bg-zinc-700">
                  Call
                </a>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function ProTip({ text }) {
  return (
    <div className="flex gap-3 rounded-xl border-l-4 border-amber-400 bg-amber-400/[0.07] p-4">
      <Icon.Bolt className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
      <div>
        <p className="font-mono text-[11px] font-black uppercase tracking-wider text-amber-300">Pro Tip / Setup Action</p>
        <p className="mt-1 text-sm leading-relaxed text-zinc-200">{text}</p>
      </div>
    </div>
  );
}

function NotesField({ value, onChange, id }) {
  return (
    <div>
      <label htmlFor={`notes-${id}`} className="mb-1 block font-mono text-[11px] font-bold uppercase tracking-wider text-zinc-500">My notes (saved on this device)</label>
      <textarea
        id={`notes-${id}`}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={2}
        placeholder="Account emails, confirmation numbers (never passwords)…"
        className="w-full resize-y rounded-lg bg-zinc-950 p-3 text-base text-zinc-200 placeholder-zinc-600 ring-1 ring-zinc-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/60 sm:text-sm"
      />
    </div>
  );
}

// ---------------------------------------------------------------------------
// Tax date widget
// ---------------------------------------------------------------------------
function TaxDates({ region }) {
  const dates = useMemo(() => upcomingTaxDates(), []);
  if (!dates.length) return null;
  const next = dates[0];
  const days = Math.ceil((next.date - new Date(new Date().toDateString())) / 86400000);
  return (
    <div className="rounded-xl bg-zinc-950 p-4 ring-1 ring-zinc-800">
      <p className="font-mono text-[11px] font-black uppercase tracking-wider text-zinc-500">Next federal due date</p>
      <p className="mt-1 text-2xl font-black text-white">
        {fmtDate(next.date)}
        <span className="mt-0.5 block font-mono text-sm font-bold text-amber-300 sm:ml-2 sm:mt-0 sm:inline sm:align-middle">{days === 0 ? 'today' : `in ${days} day${days === 1 ? '' : 's'}`}</span>
      </p>
      <p className="text-xs text-zinc-500">{next.label} payment</p>
      <ul className="mt-3 grid grid-cols-3 gap-1.5 text-xs sm:text-sm">
        {dates.slice(1).map((d) => (
          <li key={d.label} className="rounded-lg bg-zinc-900 px-2 py-2 font-bold text-zinc-300 ring-1 ring-zinc-800 sm:px-3">
            <span className="block font-mono text-[11px] text-zinc-500">{d.label}</span>
            {d.date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}<span className="hidden sm:inline">, {d.date.getFullYear()}</span>
          </li>
        ))}
      </ul>
      <button onClick={() => downloadIcs(dates)} className="mt-3 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-zinc-800 px-4 text-sm font-bold text-zinc-100 ring-1 ring-zinc-700 hover:bg-zinc-700">
        <Icon.Calendar className="h-4 w-4" /> Add all 4 to my calendar
      </button>
      <p className="mt-2 text-xs text-zinc-500">
        Dates move to the next business day on weekends and federal holidays.{region ? ` ${region} may also require state estimated payments; check your state tax agency.` : ' Your state may also require estimated payments.'}
      </p>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Scam red flags
// ---------------------------------------------------------------------------
function RedFlags() {
  return (
    <div className="rounded-xl bg-red-500/[0.07] p-4 ring-1 ring-red-500/40">
      <div className="flex items-center gap-2">
        <Icon.Alert className="h-5 w-5 text-red-400" />
        <h5 className="font-black text-white">Scam red flags: walk away if you see these</h5>
      </div>
      <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-zinc-300">
        {RED_FLAGS.map((f) => (
          <li key={f} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-red-400" />{f}</li>
        ))}
      </ul>
      <p className="mt-3 text-sm text-zinc-400">
        Apply only through the official links below. Got targeted? Report it to the FTC:{' '}
        <a href={SITE.ftcReportUrl} target="_blank" rel="noopener noreferrer" className="font-bold text-zinc-200 underline underline-offset-2">reportfraud.ftc.gov</a>
      </p>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Vendor directory (final step)
// ---------------------------------------------------------------------------
function VendorDirectory() {
  const [filter, setFilter] = useState('all');
  const [q, setQ] = useState('');

  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    return VENDORS.filter((v) => filter === 'all' || v.tags.includes(filter))
      .filter((v) => !term || `${v.name} ${v.workType} ${v.requirement}`.toLowerCase().includes(term));
  }, [filter, q]);

  return (
    <div className="space-y-4">
      <RedFlags />
      <div className="relative">
        <Icon.Search className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-500" />
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search platforms, work types…"
          aria-label="Search vendor platforms"
          className="min-h-[48px] w-full rounded-xl bg-zinc-950 pl-10 pr-3 text-base text-zinc-100 placeholder-zinc-600 ring-1 ring-zinc-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/60"
        />
      </div>

      <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1" role="tablist" aria-label="Filter vendor platforms">
        {VENDOR_FILTERS.map((f) => (
          <button
            key={f.id}
            role="tab"
            aria-selected={filter === f.id}
            onClick={() => setFilter(f.id)}
            className={`min-h-[44px] shrink-0 whitespace-nowrap rounded-full px-4 text-sm font-bold ring-1 transition ${
              filter === f.id ? 'bg-emerald-500 text-zinc-950 ring-emerald-500' : 'bg-zinc-900 text-zinc-300 ring-zinc-700 hover:ring-zinc-500'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {list.map((v) => {
          const needsAbc = v.requirement.includes('ABC#');
          return (
            <article key={v.name} className="flex flex-col rounded-xl bg-zinc-950 p-4 ring-1 ring-zinc-800">
              <div className="flex items-start justify-between gap-2">
                <h5 className="font-black leading-tight text-white">{v.name}</h5>
                {v.tags.includes('fast') && (
                  <span className="shrink-0 rounded bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[10px] font-black text-emerald-300 ring-1 ring-emerald-500/40">FAST-START</span>
                )}
              </div>
              <p className="mt-1.5 flex-1 text-sm text-zinc-400">{v.workType}</p>
              <p className={`mt-3 inline-flex w-fit items-center gap-1.5 rounded-md px-2 py-1 font-mono text-[11px] font-bold ${needsAbc ? 'bg-amber-400/10 text-amber-300' : 'bg-zinc-800 text-zinc-300'}`}>
                <Icon.Shield className="h-3.5 w-3.5" /> {v.requirement}
              </p>
              <ExtLink href={v.url} className="mt-3 w-full" trackName={v.name}>Apply Now</ExtLink>
            </article>
          );
        })}
        {list.length === 0 && <p className="text-sm text-zinc-500">No platforms match that search.</p>}
      </div>

      <div className="rounded-xl bg-zinc-900 p-4 ring-1 ring-amber-400/30">
        <div className="flex items-center gap-2">
          <Icon.Shield className="h-5 w-5 text-amber-400" />
          <h5 className="font-black text-white">Compliance Note: Aspen Grove ShieldID / ABC#</h5>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-zinc-300">
          Many mortgage field-service networks verify vendors through Aspen Grove. Once one mortgage vendor sponsors your onboarding, a single <strong className="text-amber-300">ABC#</strong> carries across Safeguard, MCS, NFR and MSI, so you shouldn't need to pay for duplicate background checks. Start with the fast-start platforms, then let your first mortgage vendor sponsor the ABC#.
        </p>
        <ExtLink href={TOOLS_CONFIG.aspenGrove.url} variant="ghost" className="mt-3" trackName="Aspen Grove ABC">What is the ShieldID / ABC#?</ExtLink>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Step card (accordion)
// ---------------------------------------------------------------------------
function StepCard({ step, index, done, skipped, open, onToggleOpen, onToggleDone, onSkip, note, onNote, region }) {
  return (
    <section id={`step-${step.id}`} className={`overflow-hidden rounded-2xl bg-zinc-900/80 ring-1 transition ${done ? 'ring-emerald-500/50' : open ? 'ring-zinc-600' : 'ring-zinc-800'}`}>
      <button onClick={onToggleOpen} aria-expanded={open} className="flex w-full items-center gap-3 p-4 text-left sm:p-5">
        <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl font-mono text-lg font-black ${done ? 'bg-emerald-500 text-zinc-950' : 'bg-zinc-800 text-zinc-300 ring-1 ring-zinc-700'}`}>
          {done ? <Icon.Check className="h-6 w-6" /> : index + 1}
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-zinc-500">
            Step {index + 1} · {step.minutes} min
            {step.optional && <span className="rounded bg-zinc-800 px-1.5 py-0.5 text-zinc-400">Optional</span>}
            {skipped && <span className="rounded bg-zinc-800 px-1.5 py-0.5 text-zinc-400">Already had it</span>}
          </span>
          <span className={`mt-0.5 block text-base font-black leading-snug sm:text-lg ${done ? 'text-zinc-400' : 'text-white'}`}>{step.title}</span>
        </span>
        <Icon.Chevron className={`h-6 w-6 shrink-0 text-zinc-500 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div className="space-y-4 border-t border-zinc-800 p-4 sm:p-5">
          <p className="text-sm leading-relaxed text-zinc-300">
            <span className="font-mono text-[11px] font-black uppercase tracking-wider text-zinc-500">Why it matters → </span>
            {step.why}
          </p>
          {step.widget === 'taxDates' && <TaxDates region={region} />}
          {step.picks?.map((p, i) => <PickBox key={i} pick={p} />)}
          <AltDrawer step={step} />
          {step.isDirectory && <VendorDirectory />}
          <ProTip text={step.proTip} />
          <NotesField id={step.id} value={note} onChange={onNote} />

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <BigCheckbox checked={done} onChange={onToggleDone} label={done ? 'Done' : 'Done. Next step'} />
            {!done && !step.isDirectory && (
              <button onClick={onSkip} className="min-h-[48px] rounded-xl px-4 text-sm font-bold text-zinc-400 ring-1 ring-zinc-800 hover:text-zinc-200 hover:ring-zinc-600">
                I already have this
              </button>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

// ---------------------------------------------------------------------------
// What the job is (for people who've never heard of it)
// ---------------------------------------------------------------------------
function JobIntro({ onStart }) {
  return (
    <section id="job" className="mb-10 scroll-mt-40 space-y-4" aria-labelledby="job-title">
      <div>
        <p className="font-mono text-[11px] font-black uppercase tracking-wider text-emerald-300">{JOB_INTRO.eyebrow}</p>
        <h2 id="job-title" className="mt-1 text-2xl font-black text-white sm:text-3xl">{JOB_INTRO.headline}</h2>
        <p className="mt-2 max-w-2xl text-base leading-relaxed text-zinc-300">{JOB_INTRO.oneLiner}</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {JOB_INTRO.types.map((t) => (
          <div key={t.title} className="rounded-xl bg-zinc-900 p-4 ring-1 ring-zinc-800">
            <h3 className="font-black text-white">{t.title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-zinc-400">{t.body}</p>
          </div>
        ))}
      </div>

      <div className="rounded-2xl bg-zinc-900 p-5 ring-1 ring-zinc-800">
        <h3 className="text-lg font-black text-white">{JOB_INTRO.dayTitle}</h3>
        <ol className="mt-3 space-y-2">
          {JOB_INTRO.day.map((d, i) => (
            <li key={d} className="flex gap-3 text-sm leading-relaxed text-zinc-300">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-emerald-500 font-mono text-xs font-black text-zinc-950">{i + 1}</span>
              <span className="pt-0.5">{d}</span>
            </li>
          ))}
        </ol>
      </div>

      <div>
        <h3 className="text-lg font-black text-white">{JOB_INTRO.perksTitle}</h3>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {JOB_INTRO.perks.map((p) => (
            <div key={p.title} className="flex gap-3 rounded-xl bg-zinc-900 p-4 ring-1 ring-zinc-800">
              <Icon.Check className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
              <div>
                <p className="font-black text-white">{p.title}</p>
                <p className="mt-0.5 text-sm leading-relaxed text-zinc-400">{p.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <p className="rounded-xl bg-emerald-500/[0.07] p-4 text-sm font-semibold leading-relaxed text-zinc-200 ring-1 ring-emerald-500/30">{JOB_INTRO.fitYes}</p>
        <p className="rounded-xl bg-amber-400/[0.07] p-4 text-sm font-semibold leading-relaxed text-zinc-200 ring-1 ring-amber-400/30">{JOB_INTRO.fitNo}</p>
      </div>

      <div className="rounded-2xl bg-zinc-900 p-5 ring-1 ring-emerald-500/30">
        <h3 className="text-lg font-black text-white">{JOB_INTRO.careerTitle}</h3>
        <p className="mt-2 text-sm leading-relaxed text-zinc-300">{JOB_INTRO.career}</p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {JOB_INTRO.careerPaths.map((c) => (
            <li key={c} className="rounded-full bg-zinc-950 px-3 py-1.5 text-xs font-bold text-zinc-200 ring-1 ring-zinc-700">{c}</li>
          ))}
        </ul>
        <div className="mt-4 rounded-xl bg-zinc-950 p-4 ring-1 ring-zinc-800">
          <p className="font-mono text-[11px] font-black uppercase tracking-wider text-zinc-500">{JOB_INTRO.resumeLabel}</p>
          <p className="mt-1 text-sm italic leading-relaxed text-zinc-300">"{JOB_INTRO.resumeLine}"</p>
          <p className="mt-2 text-xs text-zinc-500">{JOB_INTRO.resumeNote}</p>
        </div>
      </div>

      <button onClick={onStart} className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 text-base font-black text-zinc-950 hover:bg-emerald-400 sm:w-auto">
        {JOB_INTRO.cta} <Icon.Send className="h-5 w-5" />
      </button>
    </section>
  );
}

// ---------------------------------------------------------------------------
// What it pays (sourced)
// ---------------------------------------------------------------------------
function PaySection() {
  return (
    <section id="pay" className="scroll-mt-40 rounded-2xl bg-zinc-900 p-5 ring-1 ring-zinc-800" aria-labelledby="pay-title">
      <p className="font-mono text-[11px] font-black uppercase tracking-wider text-emerald-300">Real numbers. Sources included.</p>
      <h2 id="pay-title" className="mt-1 text-2xl font-black text-white">{PAY_REALITY.headline}</h2>
      <p className="mt-2 text-sm leading-relaxed text-zinc-400">{PAY_REALITY.intro}</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {PAY_REALITY.items.map((it) => (
          <div key={it.label} className="flex flex-col rounded-xl bg-zinc-950 p-4 ring-1 ring-zinc-800">
            <p className="text-xs font-bold text-zinc-400">{it.label}</p>
            <p className="mt-1 text-xl font-black leading-tight text-emerald-400">{it.value}</p>
            <p className="mt-2 flex-1 text-xs leading-relaxed text-zinc-400">{it.detail}</p>
            <a href={it.url} target="_blank" rel="noopener noreferrer" className="mt-2 text-[11px] font-bold text-zinc-500 underline underline-offset-2 hover:text-zinc-300">
              Source: {it.source}
            </a>
          </div>
        ))}
      </div>
      <p className="mt-4 rounded-xl bg-amber-400/[0.07] p-3 text-sm leading-relaxed text-zinc-300 ring-1 ring-amber-400/30">{PAY_REALITY.catch}</p>
    </section>
  );
}

// ---------------------------------------------------------------------------
// "Is this job worth it?" calculator
// ---------------------------------------------------------------------------
function JobCalculator() {
  const [pay, setPay] = useState(CALC_DEFAULTS.pay);
  const [miles, setMiles] = useState(CALC_DEFAULTS.miles);
  const [minutes, setMinutes] = useState(CALC_DEFAULTS.minutes);
  const [target, setTarget] = useState(25);

  const num = (v) => (Number.isFinite(+v) && +v >= 0 ? +v : 0);
  const carCost = num(miles) * SITE.irsMileageRate;
  const net = num(pay) - carCost;
  const hours = num(minutes) / 60;
  const hourly = hours > 0 ? net / hours : 0;
  const verdict =
    net <= 0 ? { t: 'Losing money', c: 'bg-red-500/15 text-red-300 ring-red-500/40', d: 'You\'d be paying them to work. Pass, unless it\'s already on your route.' }
    : hourly >= num(target) ? { t: 'Worth it', c: 'bg-emerald-500/15 text-emerald-300 ring-emerald-500/40', d: 'Take it. Then look for jobs next door and stack them.' }
    : hourly >= num(target) * 0.6 ? { t: 'Borderline', c: 'bg-amber-400/15 text-amber-300 ring-amber-400/40', d: 'Only if you can batch it with other jobs in the same area.' }
    : { t: 'Pass', c: 'bg-red-500/15 text-red-300 ring-red-500/40', d: 'Hard pass, unless it\'s on the way to something better.' };

  const field = (label, value, set, suffix, step = 1, prefix = '') => (
    <label className="block">
      <span className="text-xs font-bold text-zinc-400">{label}</span>
      <span className="mt-1 flex min-h-[48px] items-center rounded-xl bg-zinc-950 px-3 ring-1 ring-zinc-700 focus-within:ring-2 focus-within:ring-emerald-500/60">
        {prefix && <span className="mr-1 font-bold text-zinc-500">{prefix}</span>}
        <input type="number" inputMode="decimal" min="0" step={step} value={value} onChange={(e) => set(e.target.value)} className="w-full bg-transparent text-base font-bold text-zinc-100 focus:outline-none" />
        {suffix && <span className="ml-1 shrink-0 text-xs font-bold text-zinc-500">{suffix}</span>}
      </span>
    </label>
  );
  const money = (n) => (n < 0 ? '−$' : '$') + Math.abs(n).toFixed(2);

  return (
    <section id="calc" className="scroll-mt-40 rounded-2xl bg-zinc-900 p-5 ring-1 ring-emerald-500/30" aria-labelledby="calc-title">
      <p className="font-mono text-[11px] font-black uppercase tracking-wider text-emerald-300">Free tool</p>
      <h2 id="calc-title" className="mt-1 text-2xl font-black text-white">Is this job worth it?</h2>
      <p className="mt-2 text-sm leading-relaxed text-zinc-400">Somebody offers you $20 for a job 15 miles away. Sounds fine, right? Maybe. Plug it in. This takes out your real car cost (the IRS rate covers gas, wear and insurance) and tells you what you actually made per hour.</p>
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {field('Pay for the job', pay, setPay, '', 1, '$')}
        {field('Extra miles (round trip)', miles, setMiles, 'mi')}
        {field('Total time (drive + on site)', minutes, setMinutes, 'min', 5)}
        {field('My target rate', target, setTarget, '/hr', 1, '$')}
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_1.3fr]">
        <div className="rounded-xl bg-zinc-950 p-4 ring-1 ring-zinc-800">
          <dl className="space-y-1.5 text-sm">
            <div className="flex justify-between gap-3"><dt className="text-zinc-400">Pay</dt><dd className="font-mono font-bold text-zinc-200">{money(num(pay))}</dd></div>
            <div className="flex justify-between gap-3"><dt className="text-zinc-400">Car cost ({num(miles)} mi × ${SITE.irsMileageRate})</dt><dd className="font-mono font-bold text-zinc-200">−{money(carCost).replace('−', '')}</dd></div>
            <div className="flex justify-between gap-3 border-t border-zinc-800 pt-1.5"><dt className="font-bold text-zinc-200">You keep</dt><dd className="font-mono font-black text-white">{money(net)}</dd></div>
          </dl>
        </div>
        <div className={`rounded-xl p-4 ring-1 ${verdict.c}`} aria-live="polite">
          <p className="text-xs font-bold uppercase tracking-wide">Real hourly rate</p>
          <p className="text-3xl font-black text-white">{hours > 0 ? money(hourly) : '—'}<span className="text-base font-bold text-zinc-400">/hr</span></p>
          <p className="mt-1 font-black">{verdict.t}</p>
          <p className="mt-0.5 text-sm text-zinc-300">{verdict.d}</p>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <ExtLink href={TOOLS_CONFIG.stride.url} trackName="Stride (calculator)">Track these miles free with Stride</ExtLink>
        <ExtLink href={TOOLS_CONFIG.myway.url} variant="ghost" trackName="MyWay (calculator)">Cut drive time with MyWay</ExtLink>
      </div>
      <p className="mt-3 text-xs text-zinc-500">Estimate only. Car cost uses the {SITE.irsMileageYear} IRS standard mileage rate. Your real costs vary.</p>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Ask FieldOps (AI helper). Uses /api/ask when AI is switched on; otherwise
// answers instantly from ASK_FAQ.
// ---------------------------------------------------------------------------
function localAnswer(question) {
  const q = question.toLowerCase().trim();
  const exact = ASK_FAQ.find((f) => f.q.toLowerCase() === q);
  if (exact) return exact.a;
  // Longer (more specific) matching phrases count for more.
  let best = null; let score = 0;
  for (const f of ASK_FAQ) {
    const s = f.keys.reduce((n, k) => n + (q.includes(k) ? k.length : 0), 0);
    if (s > score) { score = s; best = f; }
  }
  return best
    ? best.a
    : "Good question, and I don't have a quick answer for that one. Try me on pay, licenses, EINs, taxes, mileage, insurance, which companies to apply to, or scams. Or just start the setup steps on this page and you'll pick it up as you go.";
}

function AskFieldOps({ open, onClose }) {
  const [msgs, setMsgs] = useState([{ role: 'assistant', content: "Hey, it's the FieldOps helper. Ask me anything about getting started: what it pays, taxes, which companies to apply to, what gear you need, how to spot a scam. No question is too basic." }]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const listRef = React.useRef(null);

  useEffect(() => { listRef.current?.scrollTo({ top: 1e6, behavior: 'smooth' }); }, [msgs, busy]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const ask = async (text) => {
    const q = text.trim().slice(0, 500);
    if (!q || busy) return;
    const next = [...msgs, { role: 'user', content: q }];
    setMsgs(next); setInput(''); setBusy(true);
    track('Ask Question', { length: q.length });
    let answer = '';
    try {
      const ctrl = new AbortController();
      const t = setTimeout(() => ctrl.abort(), 25000);
      const res = await fetch('/api/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: next.slice(-8).filter((m, i) => !(i === 0 && m.role === 'assistant')) }),
        signal: ctrl.signal,
      });
      clearTimeout(t);
      if (res.ok) answer = (await res.json()).answer || '';
    } catch { /* fall back below */ }
    if (!answer) answer = localAnswer(q);
    setMsgs((m) => [...m, { role: 'assistant', content: answer }]);
    setBusy(false);
  };

  if (!open) return null;
  return (
    <div className="no-print fixed inset-0 z-50 flex items-end justify-center sm:items-end sm:justify-end sm:p-4" role="dialog" aria-modal="true" aria-labelledby="ask-title">
      <div className="absolute inset-0 bg-black/60 sm:bg-black/30" onClick={onClose} />
      <div className="relative flex h-[85vh] w-full max-w-md flex-col overflow-hidden rounded-t-3xl bg-zinc-900 ring-1 ring-zinc-700 sm:h-[600px] sm:rounded-3xl">
        <div className="flex items-center justify-between gap-3 border-b border-zinc-800 p-4">
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500 text-zinc-950"><Icon.Chat className="h-5 w-5" /></span>
            <div>
              <h2 id="ask-title" className="font-black text-white">Ask FieldOps</h2>
              <p className="text-[11px] text-zinc-500">Can make mistakes · not tax or legal advice</p>
            </div>
          </div>
          <button onClick={onClose} className="flex h-11 w-11 items-center justify-center rounded-xl bg-zinc-800 text-zinc-300 hover:bg-zinc-700" aria-label="Close helper"><Icon.Close className="h-5 w-5" /></button>
        </div>
        <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto p-4" aria-live="polite">
          {msgs.map((m, i) => (
            <div key={i} className={`max-w-[88%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${m.role === 'user' ? 'ml-auto bg-emerald-500 font-semibold text-zinc-950' : 'bg-zinc-800 text-zinc-100'}`}>
              {m.content}
            </div>
          ))}
          {busy && <div className="w-16 rounded-2xl bg-zinc-800 px-3.5 py-2.5 text-sm text-zinc-400">…</div>}
          {msgs.length === 1 && (
            <div className="flex flex-wrap gap-2 pt-1">
              {ASK_FAQ.slice(0, 5).map((f) => (
                <button key={f.q} onClick={() => ask(f.q)} className="min-h-[40px] rounded-full bg-zinc-950 px-3 text-left text-xs font-bold text-zinc-300 ring-1 ring-zinc-700 hover:ring-emerald-500/60">{f.q}</button>
              ))}
            </div>
          )}
        </div>
        <form onSubmit={(e) => { e.preventDefault(); ask(input); }} className="flex gap-2 border-t border-zinc-800 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          <label htmlFor="ask-input" className="sr-only">Your question</label>
          <input id="ask-input" value={input} onChange={(e) => setInput(e.target.value)} maxLength={500} placeholder="e.g. Do I need a license?" autoComplete="off" className="min-h-[48px] flex-1 rounded-xl bg-zinc-950 px-3 text-base text-zinc-100 placeholder-zinc-600 ring-1 ring-zinc-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/60" />
          <button type="submit" disabled={busy || !input.trim()} className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500 text-zinc-950 disabled:opacity-40" aria-label="Send"><Icon.Send className="h-5 w-5" /></button>
        </form>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Email capture
// ---------------------------------------------------------------------------
function EmailCapture({ region }) {
  const usingKit = !!EMAIL_CAPTURE.kitFormId;
  const endpoint = usingKit
    ? `https://app.kit.com/forms/${encodeURIComponent(EMAIL_CAPTURE.kitFormId)}/subscriptions`
    : EMAIL_CAPTURE.endpoint || (EMAIL_CAPTURE.formspreeId ? `https://formspree.io/f/${EMAIL_CAPTURE.formspreeId}` : '');
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle | sending | ok | error
  if (!endpoint) return null;

  const submit = async (e) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setStatus('invalid'); return; }
    setStatus('sending');
    try {
      let res;
      if (usingKit) {
        const body = new FormData();
        body.append('email_address', email);
        res = await fetch(endpoint, { method: 'POST', headers: { Accept: 'application/json' }, body });
      } else {
        res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ email, region, source: 'fieldops-launchpad' }),
        });
      }
      if (!res.ok) throw new Error(String(res.status));
      setStatus('ok');
      track('Email Signup', { region: region || 'none', provider: usingKit ? 'kit' : 'formspree' });
    } catch {
      setStatus('error');
    }
  };

  return (
    <section className="mt-6 rounded-2xl bg-zinc-900 p-5 ring-1 ring-emerald-500/30">
      <div className="flex items-start gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500 text-zinc-950"><Icon.Mail className="h-6 w-6" /></span>
        <div>
          <h2 className="text-lg font-black leading-snug text-white">{EMAIL_CAPTURE.headline}</h2>
          <p className="mt-1 text-sm text-zinc-400">{EMAIL_CAPTURE.pitch}</p>
        </div>
      </div>
      {status === 'ok' ? (
        <div className="mt-4 rounded-xl bg-emerald-500/10 p-4 text-sm text-emerald-300 ring-1 ring-emerald-500/40">
          <p className="font-bold">
            You're in.{usingKit ? ' Check your inbox (and spam folder) to confirm your email.' : " We'll email you before each IRS due date."}
          </p>
          <a href={EMAIL_CAPTURE.starterSheetUrl} target="_blank" rel="noopener" onClick={() => track('Starter Sheet Download', { from: 'signup' })} className="mt-3 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-emerald-500 px-4 font-black text-zinc-950 hover:bg-emerald-400">
            Download your starter sheet (PDF)
          </a>
        </div>
      ) : (
        <form onSubmit={submit} className="mt-4 flex flex-col gap-2 sm:flex-row" noValidate>
          <label htmlFor="email" className="sr-only">Email address</label>
          <input
            id="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            value={email}
            onChange={(e) => { setEmail(e.target.value); if (status !== 'sending') setStatus('idle'); }}
            placeholder="you@email.com"
            className="min-h-[48px] flex-1 rounded-xl bg-zinc-950 px-4 text-base text-zinc-100 placeholder-zinc-600 ring-1 ring-zinc-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/60"
          />
          <button type="submit" disabled={status === 'sending'} className="min-h-[48px] rounded-xl bg-emerald-500 px-5 font-black text-zinc-950 hover:bg-emerald-400 disabled:opacity-60">
            {status === 'sending' ? 'Sending…' : 'Send it to me'}
          </button>
        </form>
      )}
      {status === 'invalid' && <p className="mt-2 text-sm font-bold text-red-400">That email doesn't look right.</p>}
      {status === 'error' && <p className="mt-2 text-sm font-bold text-red-400">Couldn't send right now. Please try again in a minute.</p>}
    </section>
  );
}

// ---------------------------------------------------------------------------
// Backup / restore progress
// ---------------------------------------------------------------------------
function BackupPanel({ state, onRestore }) {
  const [paste, setPaste] = useState('');
  const [msg, setMsg] = useState('');
  const code = useMemo(() => encodeState(state), [state]);

  const copy = async () => {
    try { await navigator.clipboard.writeText(code); setMsg('Code copied. Paste it into a note or text it to yourself.'); }
    catch { setMsg('Copy was blocked. Long-press the code to select it and copy.'); }
  };
  const restore = () => {
    try { onRestore(decodeState(paste)); setPaste(''); setMsg('Progress restored ✓'); }
    catch { setMsg('That code didn\'t work. Make sure you pasted the whole thing.'); }
  };

  return (
    <details id="backup" className="mt-3 scroll-mt-40 rounded-2xl bg-zinc-900 ring-1 ring-zinc-800">
      <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-3 px-4 font-bold text-zinc-200">
        <span>Back up or move your progress</span>
        <Icon.Chevron className="h-5 w-5 text-zinc-500" />
      </summary>
      <div className="space-y-3 border-t border-zinc-800 p-4">
        <p className="text-sm text-zinc-400">Progress is saved only in this browser. Copy this code to restore it on another phone or computer.</p>
        <textarea readOnly value={code} rows={2} onFocus={(e) => e.target.select()} aria-label="Your backup code" className="w-full break-all rounded-lg bg-zinc-950 p-3 font-mono text-xs text-zinc-300 ring-1 ring-zinc-800" />
        <button onClick={copy} className="min-h-[44px] rounded-lg bg-zinc-800 px-4 text-sm font-bold text-zinc-100 ring-1 ring-zinc-700 hover:bg-zinc-700">Copy backup code</button>
        <div className="flex flex-col gap-2 sm:flex-row">
          <label htmlFor="restore" className="sr-only">Paste a backup code</label>
          <input id="restore" value={paste} onChange={(e) => setPaste(e.target.value)} placeholder="Paste a backup code to restore…" className="min-h-[44px] flex-1 rounded-lg bg-zinc-950 px-3 text-base text-zinc-200 placeholder-zinc-600 ring-1 ring-zinc-800 sm:text-sm" />
          <button onClick={restore} disabled={!paste.trim()} className="min-h-[44px] rounded-lg bg-emerald-500 px-4 text-sm font-black text-zinc-950 disabled:opacity-40">Restore</button>
        </div>
        {msg && <p className="text-sm font-bold text-emerald-400" role="status">{msg}</p>}
      </div>
    </details>
  );
}

// ---------------------------------------------------------------------------
// Field kit drawer
// ---------------------------------------------------------------------------
function FieldKitDrawer({ open, onClose, kit, setKit }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = prev; };
  }, [open, onClose]);

  if (!open) return null;
  const done = FIELD_KIT.filter((k) => kit[k.id]).length;
  return (
    <div className="no-print fixed inset-0 z-50 flex items-end justify-center sm:items-center" role="dialog" aria-modal="true" aria-labelledby="kit-title">
      <div className="absolute inset-0 bg-black/70" onClick={onClose} />
      <div className="relative max-h-[88vh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-zinc-900 ring-1 ring-zinc-700 sm:rounded-3xl">
        <div className="stripe h-2 w-full" />
        <div className="p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-mono text-[11px] font-black uppercase tracking-wider text-amber-300">Day-1 Physical Gear</p>
              <h2 id="kit-title" className="text-xl font-black text-white">Field Kit Checklist</h2>
              <p className="mt-1 font-mono text-xs text-zinc-400">{done} of {FIELD_KIT.length} packed</p>
            </div>
            <button onClick={onClose} className="flex h-11 w-11 items-center justify-center rounded-xl bg-zinc-800 text-zinc-300 hover:bg-zinc-700" aria-label="Close field kit">
              <Icon.Close className="h-5 w-5" />
            </button>
          </div>
          <ul className="mt-4 space-y-2">
            {FIELD_KIT.map((item) => {
              const checked = !!kit[item.id];
              return (
                <li key={item.id}>
                  <label className={`flex min-h-[56px] cursor-pointer items-center gap-3 rounded-xl p-3 ring-1 transition ${checked ? 'bg-emerald-500/10 ring-emerald-500/40' : 'bg-zinc-950 ring-zinc-800 hover:ring-zinc-600'}`}>
                    <input type="checkbox" className="peer sr-only" checked={checked} onChange={(e) => setKit({ ...kit, [item.id]: e.target.checked })} />
                    <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md border-2 peer-focus-visible:ring-2 peer-focus-visible:ring-emerald-400 ${checked ? 'border-emerald-500 bg-emerald-500 text-zinc-950' : 'border-zinc-500 text-transparent'}`}>
                      <Icon.Check className="h-4 w-4" />
                    </span>
                    <span>
                      <span className={`block text-sm font-bold ${checked ? 'text-emerald-300 line-through decoration-emerald-500/50' : 'text-zinc-100'}`}>{item.label}</span>
                      <span className="block text-xs text-zinc-500">{item.note}</span>
                    </span>
                  </label>
                </li>
              );
            })}
          </ul>
          <button onClick={onClose} className="mt-5 min-h-[48px] w-full rounded-xl bg-emerald-500 font-black text-zinc-950 hover:bg-emerald-400">Done</button>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Print-only 1-page starter sheet
// ---------------------------------------------------------------------------
function PrintSheet({ state }) {
  const short = (u) => u.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
  const taxDates = upcomingTaxDates();
  return (
    <div className="print-only text-[10px] leading-snug text-black">
      <div className="flex items-end justify-between border-b-2 border-black pb-1">
        <div>
          <p className="text-lg font-black">FieldOps Launchpad: $0/Month Starter Sheet</p>
          <p>1099 field inspector setup reference{state.region ? ` · Working state: ${state.region}` : ''}</p>
        </div>
        <p className="text-right">Printed {new Date().toLocaleDateString()}</p>
      </div>
      <table className="mt-2 w-full border-collapse">
        <thead>
          <tr className="border-b border-black text-left"><th className="w-5 py-1">✓</th><th className="py-1">Step</th><th className="py-1">Pick</th><th className="py-1">Link</th></tr>
        </thead>
        <tbody>
          {STEPS.filter((s) => !s.isDirectory).map((s, i) => {
            const tools = s.picks.flatMap((p) => (p.tool ? (Array.isArray(p.tool) ? p.tool : [p.tool]) : [])).map((t) => TOOLS_CONFIG[t]);
            const names = tools.length ? tools.map((t) => t.name).join(' / ') : s.picks.map((p) => p.name).join(' / ');
            return (
              <tr key={s.id} className="border-b border-gray-300 align-top">
                <td className="py-0.5">{state.completed[s.id] ? '☑' : '☐'}</td>
                <td className="py-0.5 pr-2 font-bold">{i + 1}. {s.title}</td>
                <td className="py-0.5 pr-2">{names}</td>
                <td className="break-all py-0.5">{tools.map((t) => short(t.url)).join(' · ') || '—'}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <p className="mt-1.5"><strong>Next estimated tax dates:</strong> {taxDates.map((d) => `${d.label}: ${d.date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}<span className="hidden sm:inline">, {d.date.getFullYear()}</span>`).join('  ·  ')}</p>
      <h2 className="mt-2 text-sm font-black">Companies hiring</h2>
      <table className="w-full border-collapse">
        <tbody>
          {VENDORS.map((v) => (
            <tr key={v.name} className="border-b border-gray-300 align-top">
              <td className="py-0.5 pr-2 font-bold">{v.name}</td>
              <td className="py-0.5 pr-2">{v.requirement}</td>
              <td className="break-all py-0.5">{short(v.url)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-1.5"><strong>Field kit:</strong> {FIELD_KIT.map((k) => `${state.kit[k.id] ? '☑' : '☐'} ${k.label}`).join('   ')}</p>
      <p className="mt-1"><strong>IRS Business line / Letter 147C:</strong> 1-800-829-4933 · <strong>Mileage rate:</strong> ${SITE.irsMileageRate}/mi ({SITE.irsMileageYear}), verify yearly at irs.gov · <strong>Scam report:</strong> reportfraud.ftc.gov</p>
      {STEPS.some((s) => state.notes[s.id]?.trim()) && (
        <div className="mt-1.5">
          <strong>My notes:</strong>
          {STEPS.filter((s) => state.notes[s.id]?.trim()).map((s) => <p key={s.id}>{s.title}: {state.notes[s.id]}</p>)}
        </div>
      )}
      <p className="mt-1.5 text-[8.5px] text-gray-600">Some links may earn a referral credit at $0 extra cost to you. Free tiers and vendor terms change; verify before signing up. Not tax, legal or insurance advice.</p>
    </div>
  );
}

// ---------------------------------------------------------------------------
// App
// ---------------------------------------------------------------------------
export default function App() {
  const [state, setState] = useState(loadState);
  const [openStep, setOpenStep] = useState(() => {
    const s = loadState();
    return (STEPS.find((st) => !s.completed[st.id]) || STEPS[0]).id;
  });
  const [kitOpen, setKitOpen] = useState(false);
  const [askOpen, setAskOpen] = useState(false);

  useEffect(() => saveState(state), [state]);
  useEffect(() => {
    const h = window.location.hash.slice(1);
    if (h === 'ask') setAskOpen(true);
    else if (['job', 'setup', 'pay', 'calc', 'companies', 'about'].includes(h)) setTimeout(() => navigate(h), 150);
  }, []);

  const navigate = (id) => {
    let target = id;
    if (id === 'companies') { setOpenStep('vendors'); target = 'step-vendors'; }
    if (id === 'backup') { const d = document.getElementById('backup'); if (d) d.open = true; }
    setTimeout(() => document.getElementById(target)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
  };
  useEffect(() => {
    document.documentElement.classList.toggle('sun', state.theme === 'sun');
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', state.theme === 'sun' ? '#ffffff' : '#09090b');
  }, [state.theme]);

  const doneCount = STEPS.filter((s) => state.completed[s.id]).length;
  const minutesLeft = STEPS.filter((s) => !state.completed[s.id]).reduce((a, s) => a + s.minutes, 0);
  const kitDone = FIELD_KIT.filter((k) => state.kit[k.id]).length;

  const advanceFrom = (id) => {
    const idx = STEPS.findIndex((s) => s.id === id);
    const next = STEPS.slice(idx + 1).find((s) => !state.completed[s.id]);
    if (next) {
      setOpenStep(next.id);
      setTimeout(() => document.getElementById(`step-${next.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
    }
  };

  const toggleDone = (id, val) => {
    setState((s) => ({ ...s, completed: { ...s.completed, [id]: val }, skipped: { ...s.skipped, [id]: false } }));
    if (val) { track('Step Complete', { step: id }); advanceFrom(id); }
  };
  const skip = (id) => {
    setState((s) => ({ ...s, completed: { ...s.completed, [id]: true }, skipped: { ...s.skipped, [id]: true } }));
    track('Step Complete', { step: id, skipped: true });
    advanceFrom(id);
  };

  const reset = () => {
    setState((s) => ({ ...DEFAULT_STATE, theme: s.theme }));
    setOpenStep(STEPS[0].id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="grid-bg min-h-screen bg-zinc-950">
      <Header
        doneCount={doneCount}
        total={STEPS.length}
        minutesLeft={minutesLeft}
        onReset={reset}
        onPrint={() => { track('Print Sheet'); try { window.print(); } catch { /* blocked in some embeds */ } }}
        onOpenKit={() => setKitOpen(true)}
        kitDone={kitDone}
        theme={state.theme}
        onTheme={() => setState((s) => ({ ...s, theme: s.theme === 'sun' ? 'night' : 'sun' }))}
        onAsk={() => { setAskOpen(true); track('Ask Open', { from: 'header' }); }}
        onNavigate={navigate}
      />

      <main className="no-print mx-auto max-w-3xl px-4 pb-16 pt-6">
        <section className="mb-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 font-mono text-[11px] font-black tracking-wider text-emerald-300 ring-1 ring-emerald-500/30">
            FREE · NO SIGN-UP · ~{TOTAL_MINUTES} MIN
          </span>
          <h1 className="mt-3 text-[2rem] font-black leading-[1.05] tracking-tight text-white sm:text-5xl">
            Get paid to drive around and take pictures of <span className="text-emerald-400">houses.</span>
          </h1>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-zinc-300">
            That's the job. Banks and insurance companies need someone to go look at a property, and that someone can be you. I'll get you set up in about 30 minutes, for free, then point you at the companies that hire. No course. No $27 guide. Just the setup, in order, from a guy who's done the job.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <button onClick={() => navigate('setup')} className="inline-flex min-h-[52px] items-center gap-2 rounded-xl bg-emerald-500 px-5 text-base font-black text-zinc-950 hover:bg-emerald-400">
              Get me set up <Icon.Send className="h-5 w-5" />
            </button>
            <button onClick={() => navigate('job')} className="inline-flex min-h-[52px] items-center rounded-xl bg-zinc-800 px-5 text-base font-bold text-zinc-100 ring-1 ring-zinc-700 hover:bg-zinc-700">
              Wait, what's the job?
            </button>
          </div>
          <ul className="mt-5 grid gap-2 text-sm font-bold text-zinc-300 sm:grid-cols-3">
            <li className="flex items-center gap-2"><Icon.Check className="h-4 w-4 shrink-0 text-emerald-400" /> No license for most jobs</li>
            <li className="flex items-center gap-2"><Icon.Check className="h-4 w-4 shrink-0 text-emerald-400" /> Paid per job, straight to your bank</li>
            <li className="flex items-center gap-2"><Icon.Check className="h-4 w-4 shrink-0 text-emerald-400" /> $0 to get set up</li>
          </ul>
          <p className="mt-4 flex items-center gap-2 text-sm font-bold text-zinc-400">
            <Icon.Shield className="h-4 w-4 shrink-0 text-emerald-400" /> {ABOUT.tagline}
          </p>
        </section>

        <JobIntro onStart={() => navigate('setup')} />

        <div id="setup" className="scroll-mt-40">
          <div className="mb-3 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-2xl font-black text-white">Your setup, in order</h2>
              <p className="text-sm text-zinc-400">Do them in this order. Each one sets up the next.</p>
            </div>
            <label className="flex min-h-[44px] items-center gap-2 rounded-xl bg-zinc-900 px-3 ring-1 ring-zinc-800">
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-zinc-500">My state</span>
              <select value={state.region} onChange={(e) => setState((s) => ({ ...s, region: e.target.value }))} className="min-h-[40px] bg-transparent text-base font-bold text-zinc-100 focus:outline-none">
                <option value="" className="bg-zinc-900">Select…</option>
                {US_STATES.map((st) => <option key={st} value={st} className="bg-zinc-900">{st}</option>)}
              </select>
            </label>
          </div>
        </div>
        <div className="space-y-3">
          {STEPS.map((step, i) => (
            <StepCard
              key={step.id}
              step={step}
              index={i}
              done={!!state.completed[step.id]}
              skipped={!!state.skipped?.[step.id]}
              open={openStep === step.id}
              onToggleOpen={() => setOpenStep((o) => (o === step.id ? null : step.id))}
              onToggleDone={(v) => toggleDone(step.id, v)}
              onSkip={() => skip(step.id)}
              note={state.notes[step.id] || ''}
              onNote={(v) => setState((s) => ({ ...s, notes: { ...s.notes, [step.id]: v } }))}
              region={state.region}
            />
          ))}
        </div>

        {doneCount === STEPS.length && (
          <div className="mt-6 rounded-2xl bg-emerald-500 p-5 text-zinc-950">
            <p className="text-xl font-black">You're set up. Now go get approved.</p>
            <p className="mt-1 text-sm font-semibold">Keep an eye on your inbox, pack the field kit, and run every offer through the calculator before you say yes. Proud of you.</p>
          </div>
        )}

        <p className="mt-4 text-xs leading-relaxed text-zinc-500">{LICENSE_NOTE}</p>

        <div className="mt-8 space-y-6">
          <PaySection />
          <JobCalculator />
        </div>

        <section id="about" className="mt-6 overflow-hidden rounded-2xl bg-zinc-900 ring-1 ring-zinc-800" aria-labelledby="about-title">
          {ABOUT.photo && (
            <img src={ABOUT.photo} alt={ABOUT.photoAlt} width="1000" height="709" loading="lazy" className="h-56 w-full object-cover object-[70%_30%] sm:h-72" />
          )}
          <div className="p-5">
          <div className="flex items-center gap-3">
            {!ABOUT.photo && (
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-emerald-500 font-black text-zinc-950" aria-hidden="true">
                {ABOUT.name.split(' ').map((w) => w[0]).join('')}
              </span>
            )}
            <div>
              <p className="font-mono text-[11px] font-black uppercase tracking-wider text-zinc-500">Who built this</p>
              <h2 id="about-title" className="font-black text-white">{ABOUT.name} · {ABOUT.role}</h2>
            </div>
          </div>
          {ABOUT.story && (
            <div className="mt-4 rounded-xl bg-zinc-950/60 p-4 ring-1 ring-zinc-800">
              <h3 className="font-black text-amber-400">{ABOUT.storyTitle}</h3>
              <div className="mt-2 space-y-3 text-sm leading-relaxed text-zinc-200">
                {ABOUT.story.map((p, i) => <p key={i}>{p}</p>)}
              </div>
            </div>
          )}
          <p className="mt-4 text-sm leading-relaxed text-zinc-300">{ABOUT.body}</p>
          </div>
        </section>

        <EmailCapture region={state.region} />

        <button onClick={() => setKitOpen(true)} className="mt-6 flex min-h-[64px] w-full items-center justify-between gap-3 rounded-2xl bg-zinc-900 p-4 text-left ring-1 ring-amber-400/30 hover:ring-amber-400/60">
          <span className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-400 text-zinc-950"><Icon.Box className="h-6 w-6" /></span>
            <span>
              <span className="block font-black text-white">Day-1 Physical Field Kit</span>
              <span className="block text-xs text-zinc-400">Phone mount, tape measure, flashlight & more</span>
            </span>
          </span>
          <span className="font-mono text-sm font-bold text-amber-300">{kitDone}/{FIELD_KIT.length}</span>
        </button>

        <BackupPanel state={state} onRestore={(s) => setState(s)} />
      </main>

      <footer className="no-print border-t border-zinc-800 bg-zinc-950">
        <div className="mx-auto max-w-3xl space-y-3 px-4 py-8 text-xs leading-relaxed text-zinc-500">
          <p><strong className="text-zinc-300">Affiliate disclosure:</strong> Some links on this launchpad may earn a referral credit at $0 extra cost to you. Every recommended tool has a 100% free tier, except insurance, which is paid coverage with free quotes.</p>
          <p>
            Free-tier limits, pricing and vendor onboarding terms change often, so confirm current details on each provider's site before signing up. The IRS standard mileage rate shown (${SITE.irsMileageRate}/mile for {SITE.irsMileageYear}) is updated every year; verify it at{' '}
            <a href={SITE.irsMileageSource} target="_blank" rel="noopener noreferrer" className="text-zinc-300 underline underline-offset-2">irs.gov</a>. FieldOps Launchpad is not affiliated with the IRS or any vendor listed. Nothing here is tax, legal, financial or insurance advice.
          </p>
          <details>
            <summary className="cursor-pointer font-bold text-zinc-300">Privacy</summary>
            <div className="mt-2 space-y-2">
              <p>Your checklist progress, notes, state and field kit are stored only in this browser (localStorage). They are never sent to us.</p>
              <p>If you submit your email, it is sent to our email provider only to deliver the starter sheet and tax-date reminders. You can unsubscribe at any time.</p>
              <p>We use Google Analytics, which sets cookies, to count visits and see which tool links get clicked. You can block it with your browser's privacy settings or an ad blocker, and the app works the same. We don't sell personal information.</p>
              <p>Questions you type into Ask FieldOps are sent to an AI provider to generate an answer and are not stored by us. Don't type personal details like your SSN.</p>
              <p>Outbound links go to third-party sites with their own privacy policies.</p>
            </div>
          </details>
          <p>
            <a href="/compare" className="font-bold text-zinc-300 underline underline-offset-2">Why use this? See doing it yourself vs. the launchpad →</a>
          </p>
          <p className="font-mono text-zinc-600">© {new Date().getFullYear()} {SITE.name}</p>
        </div>
      </footer>

      {!askOpen && (
        <button
          onClick={() => { setAskOpen(true); track('Ask Open', { from: 'floating' }); }}
          className="no-print fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-40 hidden sm:inline-flex min-h-[52px] items-center gap-2 rounded-full bg-emerald-500 px-5 font-black text-zinc-950 shadow-lg shadow-black/40 ring-1 ring-emerald-400 hover:bg-emerald-400"
          aria-label="Ask FieldOps a question"
        >
          <Icon.Chat className="h-5 w-5" /> Ask a question
        </button>
      )}
      <AskFieldOps open={askOpen} onClose={() => setAskOpen(false)} />
      <FieldKitDrawer open={kitOpen} onClose={() => setKitOpen(false)} kit={state.kit} setKit={(k) => setState((s) => ({ ...s, kit: k }))} />
      <PrintSheet state={state} />
    </div>
  );
}
