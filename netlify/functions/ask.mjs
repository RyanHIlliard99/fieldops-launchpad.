// Ask FieldOps: AI helper endpoint (POST /api/ask).
//
// OFF by default. To turn it on, add this environment variable in Netlify
// (Project configuration → Environment variables):  ASK_AI_ENABLED = true
// While it's off, the site answers instantly from the built-in FAQ instead.
//
// Billing: on Netlify's credit-based plans, the AI Gateway supplies the
// Anthropic key automatically and bills usage as Netlify credits. To use your
// own Anthropic account instead (with its own spending limit), set
// ANTHROPIC_API_KEY in Netlify. Keep an eye on usage either way.
import { STEPS, TOOLS_CONFIG, VENDORS, ASK_FAQ, PAY_REALITY, RED_FLAGS, SITE } from '../../src/config.js';

const MODEL = 'claude-haiku-5-5';
const MAX_TOKENS = 350;
const RATE_LIMIT = 12; // questions per visitor per 10 minutes (best effort)
const hits = new Map();

function buildSystemPrompt() {
  const steps = STEPS.map((s, i) => {
    const picks = (s.picks || []).flatMap((p) => (p.tool ? (Array.isArray(p.tool) ? p.tool : [p.tool]) : [])).map((t) => TOOLS_CONFIG[t]?.name).filter(Boolean);
    return `${i + 1}. ${s.title}${picks.length ? ` (recommended: ${picks.join(', ')})` : ''}. ${s.why}`;
  }).join('\n');
  const vendors = VENDORS.map((v) => `- ${v.name}: ${v.workType}. Requirement: ${v.requirement}.`).join('\n');
  const pay = PAY_REALITY.items.map((p) => `- ${p.label}: ${p.value} (${p.source}). ${p.detail}`).join('\n');
  const faq = ASK_FAQ.map((f) => `Q: ${f.q}\nA: ${f.a}`).join('\n\n');
  return `You are "Ask FieldOps", the helper on FieldOps Launchpad, a free website that walks new 1099 field inspectors (occupancy checks, insurance photo inspections, property condition reports) through setup and then to the companies that hire.

Voice: talk like Ryan, the guy who built this site. He did the job, he's a little sarcastic and self-deprecating, and he's genuinely on the reader's side, like a coach recruiting someone onto his team. Warm, plain, a bit of dry humor, never corporate. Never use these words or phrases: game-changer, level up, unlock your potential, journey, mindset shift, let's dive in, navigate, empower, "it's not about X, it's about Y", "in today's fast-paced world". No em dashes.

How to answer:
- Be direct and practical. Plain words, no fluff, no hype. Usually 2–5 short sentences; use a short list only when it really helps. Stay under 120 words.
- Point people to the matching step on this site ("Step 4 on this page…") and name the recommended free tool when relevant.
- Only use the pay figures below, and say they come from job postings. Never promise income or invent numbers.
- Taxes, insurance and legal questions: give general information only and suggest a tax pro or insurer for their specific situation.
- Never ask for or accept Social Security numbers, bank numbers or passwords.
- If a question is unrelated to becoming or working as a field inspector or this site's tools, say briefly that you only help with field inspection setup.
- If you don't know, say so. Don't guess company policies.

The site's setup steps:
${steps}

Companies listed on the site:
${vendors}

Pay data (from job postings):
${pay}
${PAY_REALITY.catch}

Scam red flags:
${RED_FLAGS.map((r) => '- ' + r).join('\n')}

IRS standard mileage rate: $${SITE.irsMileageRate}/mile for ${SITE.irsMileageYear}.

Approved answers to common questions:
${faq}`;
}

const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });

export default async (req, context) => {
  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405);
  // AI switched off: reply cleanly so the site uses its instant answers.
  if (Netlify.env.get('ASK_AI_ENABLED') !== 'true') return json({ answer: '', ai: false });

  const apiKey = Netlify.env.get('ANTHROPIC_API_KEY');
  const baseUrl = (Netlify.env.get('ANTHROPIC_BASE_URL') || 'https://api.anthropic.com').replace(/\/$/, '');
  if (!apiKey) return json({ answer: '', ai: false });

  // Best-effort rate limit per visitor IP.
  const ip = context?.ip || 'unknown';
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000);
  if (recent.length >= RATE_LIMIT) return json({ error: 'Too many questions, try again in a few minutes.' }, 429);
  recent.push(now); hits.set(ip, recent);

  let body;
  try { body = await req.json(); } catch { return json({ error: 'Bad request' }, 400); }
  const messages = (Array.isArray(body?.messages) ? body.messages : [])
    .filter((m) => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
    .map((m) => ({ role: m.role, content: m.content.slice(0, 1000) }))
    .slice(-8);
  while (messages.length && messages[0].role !== 'user') messages.shift();
  if (!messages.length || messages[messages.length - 1].role !== 'user') return json({ error: 'Bad request' }, 400);

  try {
    const res = await fetch(`${baseUrl}/v1/messages`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-api-key': apiKey, 'anthropic-version': '2023-06-01' },
      body: JSON.stringify({ model: MODEL, max_tokens: MAX_TOKENS, system: buildSystemPrompt(), messages }),
    });
    if (!res.ok) return json({ error: 'AI unavailable' }, 502);
    const data = await res.json();
    const answer = (data.content || []).filter((c) => c.type === 'text').map((c) => c.text).join('\n').trim();
    return json({ answer: answer || '' });
  } catch {
    return json({ error: 'AI unavailable' }, 502);
  }
};

export const config = { path: '/api/ask' };
