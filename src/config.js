// =============================================================================
// FIELDOPS LAUNCHPAD — CENTRAL CONTENT & LINK CONFIG
// -----------------------------------------------------------------------------
// Every external URL in the app lives in this file. To swap in a tracked
// partner/referral link, replace the `url` value on the line marked
// `// AFFILIATE_URL_HERE`. You never need to touch the UI code (App.jsx).
//
// Free-tier limits and prices change. Re-check each vendor's pricing page
// before you publish, and again every few months. When you've confirmed a
// tool's details, set its `verified` field (e.g. 'Dec 2026') and a
// "Verified" stamp appears on its card. Leave it '' until you've checked.
//
// Run `npm run check-links` to test every URL in this file for 404s.
// =============================================================================

export const SITE = {
  name: 'FieldOps Launchpad',
  tagline: 'The $0/month setup wizard for 1099 field inspectors.',
  // IRS business standard mileage rate. 2026 = $0.725/mile (IRS Notice 2026-10).
  // Update every January: https://www.irs.gov/tax-professionals/standard-mileage-rates
  irsMileageRate: 0.725,
  irsMileageYear: 2026,
  irsMileageSource: 'https://www.irs.gov/tax-professionals/standard-mileage-rates',
  exampleAnnualMiles: 15000,
  storageKey: 'fieldops-launchpad-v1',
  ftcReportUrl: 'https://reportfraud.ftc.gov/',
};

// ---------------------------------------------------------------------------
// EMAIL CAPTURE — free with Formspree (formspree.io, free tier).
// 1. Create a free form at formspree.io  2. Paste its ID below (the part after
// /f/ in your form endpoint, e.g. 'xyzabcde'). Leave '' to hide the form.
// Using Kit (ConvertKit) or another tool instead? Set `endpoint` to its
// form-post URL; the app POSTs JSON: { email, region, source }.
// ---------------------------------------------------------------------------
export const EMAIL_CAPTURE = {
  // Kit (kit.com, free up to 10,000 subscribers). Paste the form's numeric ID.
  // When set, signups go to Kit, which sends the welcome email with the
  // starter sheet, and you schedule the 4 tax-reminder broadcasts there.
  kitFormId: '', // YOUR_KIT_FORM_ID
  // Fallback: Formspree (signups arrive in your Gmail). Used only if kitFormId is ''.
  formspreeId: 'xzerlyze', // FieldOps Starter Sheet form → ryanhilliard99@gmail.com
  endpoint: '', // optional: any other JSON POST endpoint
  headline: 'Get your free starter sheet + tax-date reminders',
  pitch: 'Your $0 stack on one printable page, plus a heads-up email before each IRS estimated-tax due date. No spam, unsubscribe anytime.',
  starterSheetUrl: '/starter-sheet.pdf',
};

// Who built this — shown in the About card. Keep it true; edit freely.
export const ABOUT = {
  name: 'Ryan Hilliard',
  tagline: 'Built by a former field inspector',
  body: "I'm Ryan. I worked as a field inspector before moving into consulting with other companies. I built FieldOps Launchpad to put the whole setup in one free checklist, in the right order: EIN, banking, quarterly taxes, mileage, insurance, and the vendor networks, so new inspectors can spend their time getting work instead of researching tools.",
};

// ---------------------------------------------------------------------------
// ANALYTICS — pick ONE free provider. Leave provider '' to turn analytics off.
//   'plausible' → siteId = your domain (e.g. 'fieldopslaunchpad.com')
//   'umami'     → siteId = your Umami website ID
//   'ga4'       → siteId = your GA4 measurement ID (e.g. 'G-XXXXXXX')
// scriptSrc: paste the script URL from your provider's install snippet if it
// differs from the default. Events sent: 'Outbound Click' (with tool name),
// 'Step Complete', 'Email Signup', 'Print Sheet'.
// ---------------------------------------------------------------------------
export const ANALYTICS = {
  provider: 'ga4', // 'plausible' | 'umami' | 'ga4'
  siteId: 'G-KGRMHYVNRQ', // FieldOps Web stream (Google Analytics 4)
  scriptSrc: '',
};

// ---------------------------------------------------------------------------
// TOOLS_CONFIG — every tool, every link. Keyed by an id used in STEPS below.
// ---------------------------------------------------------------------------
export const TOOLS_CONFIG = {
  // --- Step 1: EIN -----------------------------------------------------------
  irsEin: {
    name: 'IRS Online EIN Assistant',
    url: 'https://www.irs.gov/businesses/small-businesses-self-employed/get-an-employer-identification-number', // official — not an affiliate slot
    freeTier: 'Free, always. Instant CP 575 confirmation PDF.',
    verified: '',
  },

  // --- Step 2: Banking -------------------------------------------------------
  found: {
    name: 'Found',
    url: 'https://found.com/', // AFFILIATE_URL_HERE
    freeTier: '$0/month, no minimum balance',
    verified: '',
  },
  bluevine: {
    name: 'Bluevine Business Checking',
    url: 'https://www.bluevine.com/business-checking/', // AFFILIATE_URL_HERE
    freeTier: '$0/month Standard plan; APY with qualifying activity; free checkbooks',
    verified: '',
  },
  relay: {
    name: 'Relay Business Checking',
    url: 'https://relayfi.com/', // AFFILIATE_URL_HERE
    freeTier: '$0/month; up to 20 checking accounts',
    verified: '',
  },

  // --- Step 3: Mileage -------------------------------------------------------
  stride: {
    name: 'Stride',
    url: 'https://www.stridehealth.com/tax', // AFFILIATE_URL_HERE
    freeTier: '100% free — unlimited GPS trips, receipts, IRS-ready exports',
    verified: '',
  },
  mileiq: {
    name: 'MileIQ',
    url: 'https://mileiq.com/', // AFFILIATE_URL_HERE
    freeTier: 'Free up to 40 drives/month (~$7.50–$8.99/mo for unlimited)',
    verified: '',
  },
  everlance: {
    name: 'Everlance',
    url: 'https://www.everlance.com/', // AFFILIATE_URL_HERE
    freeTier: 'Auto-tracking free up to 30 drives/month + unlimited manual trips',
    verified: '',
  },

  // --- Step 4: Routing -------------------------------------------------------
  myway: {
    name: 'MyWay Route Planner',
    url: 'https://www.mywayroute.com/', // AFFILIATE_URL_HERE
    freeTier: 'Up to 15 stops per route free, unlimited routes',
    verified: '',
  },
  mapquest: {
    name: 'MapQuest Route Planner',
    url: 'https://www.mapquest.com/routeplanner', // AFFILIATE_URL_HERE
    freeTier: 'Free web planner, no account — optimizes up to 26 stops',
    verified: '',
  },
  zeo: {
    name: 'Zeo Route Planner',
    url: 'https://zeorouteplanner.com/', // AFFILIATE_URL_HERE
    freeTier: 'Free for up to 12 routes/month; OCR manifest scan + voice entry',
    verified: '',
  },
  spoke: {
    name: 'Spoke Route Planner (formerly Circuit)',
    url: 'https://spoke.com/route-planner', // AFFILIATE_URL_HERE
    freeTier: 'Free up to 10 stops per route',
    verified: '',
  },

  // --- Step 5: Photo proof & scanning ---------------------------------------
  timestampAndroid: {
    name: 'Timestamp Camera Basic (Android)',
    url: 'https://play.google.com/store/apps/details?id=com.jeyluta.timestampcamerafree', // AFFILIATE_URL_HERE
    freeTier: 'Free — burns date, time, GPS & address onto the photo',
    verified: '',
  },
  timestampIos: {
    name: 'Timestamp Camera Basic (iOS)',
    url: 'https://apps.apple.com/us/app/timestamp-camera-basic/id840110184', // AFFILIATE_URL_HERE
    freeTier: 'Free — burns date, time, GPS & address onto the photo',
    verified: '',
  },
  adobeScan: {
    name: 'Adobe Scan',
    url: 'https://www.adobe.com/acrobat/mobile/scanner-app.html', // AFFILIATE_URL_HERE
    freeTier: 'Free, no watermark, built-in OCR',
    verified: '',
  },
  notecam: {
    name: 'NoteCam (Android GPS camera)',
    url: 'https://play.google.com/store/apps/details?id=com.derekr.NoteCam', // AFFILIATE_URL_HERE
    freeTier: 'Free tier with GPS/time overlay',
    verified: '',
  },
  msLens: {
    name: 'Microsoft Lens (OCR scanner)',
    url: 'https://www.microsoft.com/en-us/microsoft-365/onedrive/document-scanning', // AFFILIATE_URL_HERE
    freeTier: 'Free document scanning to PDF',
    verified: '',
  },

  // --- Step 6: Invoicing -----------------------------------------------------
  wave: {
    name: 'Wave Starter Plan',
    url: 'https://www.waveapps.com/', // AFFILIATE_URL_HERE
    freeTier: '$0/month — unlimited invoices, estimates, basic P&L',
    verified: '',
  },
  zohoInvoice: {
    name: 'Zoho Invoice',
    url: 'https://www.zoho.com/us/invoice/', // AFFILIATE_URL_HERE
    freeTier: 'Free up to 500 invoices/year',
    verified: '',
  },

  // --- Quarterly estimated taxes --------------------------------------------
  irsDirectPay: {
    name: 'IRS Direct Pay',
    url: 'https://www.irs.gov/payments/direct-pay-with-bank-account', // official — not an affiliate slot
    freeTier: 'Free, no registration — pays straight from your bank account',
    verified: '',
  },
  eftps: {
    name: 'EFTPS (Electronic Federal Tax Payment System)',
    url: 'https://www.eftps.gov/', // official — not an affiliate slot
    freeTier: 'Free; one-time enrollment, PIN arrives by mail',
    verified: '',
  },
  form1040es: {
    name: 'Form 1040-ES worksheet',
    url: 'https://www.irs.gov/forms-pubs/about-form-1040-es', // official — not an affiliate slot
    freeTier: 'Free IRS worksheet to figure each payment',
    verified: '',
  },

  // --- Insurance (paid coverage — quotes are free) --------------------------
  insureon: {
    name: 'Insureon',
    url: 'https://www.insureon.com/small-business-insurance/professional-liability/independent-contractors', // AFFILIATE_URL_HERE
    freeTier: 'Free quotes — compares several insurers in one form',
    verified: '',
  },
  nextInsurance: {
    name: 'NEXT Insurance',
    url: 'https://www.nextinsurance.com/', // AFFILIATE_URL_HERE
    freeTier: 'Free online quote; instant certificate of insurance',
    verified: '',
  },
  biberk: {
    name: 'biBERK',
    url: 'https://www.biberk.com/who-we-insure/home-inspectors-insurance', // AFFILIATE_URL_HERE
    freeTier: 'Free online quote; GL + E&O for inspectors',
    verified: '',
  },

  // --- Compliance ------------------------------------------------------------
  aspenGrove: {
    name: 'Aspen Grove ShieldID / ABC#',
    url: 'https://customercare.aspengrove.net/hc/en-us/articles/228346467-What-is-the-ShieldID-ABC',
  },
};

// ---------------------------------------------------------------------------
// STEPS — the 7-step sequence. `pick`, `alternatives` reference TOOLS_CONFIG.
// ---------------------------------------------------------------------------
const miles = SITE.exampleAnnualMiles;
const deduction = Math.round(miles * SITE.irsMileageRate).toLocaleString('en-US');

export const STEPS = [
  {
    id: 'ein',
    title: 'Confirm or Get Your Free IRS EIN',
    minutes: 3,
    why: 'Most inspection networks want an Employer Identification Number on your W-9 instead of your SSN. It keeps your SSN off dozens of vendor portals — and it is 100% free from the IRS. Never pay a third-party "filing" site.',
    picks: [
      {
        tool: 'irsEin',
        why: 'The only official source. Apply as a Sole Proprietor, finish in one sitting (the session times out after 15 minutes idle), and download the CP 575 confirmation PDF immediately — that PDF is your proof for every vendor and bank in the next steps.',
      },
    ],
    alternatives: [
      {
        name: 'Already have an EIN? Request Letter 147C',
        detail: 'If you previously had a sole-proprietor EIN, call the IRS Business & Specialty Tax Line at 1-800-829-4933 and request a free Letter 147C verification before applying for a new one.',
        phone: '1-800-829-4933',
      },
    ],
    proTip: 'Save the CP 575 PDF to your phone AND cloud drive right now. You will upload it to your bank in the next step and to vendor portals at the end.',
  },
  {
    id: 'bank',
    title: 'Open a $0/Month 1099 Business Bank Account',
    minutes: 5,
    why: 'Keep 1099 direct deposits and gas/supply write-offs separate from personal money, and automate quarterly tax savings so April never ambushes you.',
    picks: [
      {
        tool: 'found',
        why: 'Built for 1099 contractors: $0/month, no minimum balance, auto-sets aside a percentage of every payout into a Tax Pocket, and generates Schedule C reports. Open it with the EIN from Step 1.',
      },
    ],
    alternatives: ['bluevine', 'relay'],
    altNotes: {
      bluevine: 'High APY on checking with qualifying activity, sub-accounts, free checkbooks. Pair with Wave (Step 6) for invoicing.',
      relay: 'Create up to 20 checking accounts — e.g. Taxes, Vehicle/Fuel, Owner Pay — for a pure envelope system.',
    },
    proTip: 'Set your Tax Pocket to 25–30% of every deposit to start (ask a tax pro for your exact number). Order the free debit card — you will link it to your mileage tracker two steps from now.',
  },
  {
    id: 'taxes',
    title: 'Set Up Quarterly Estimated Tax Payments',
    minutes: 4,
    why: 'No one withholds tax from 1099 pay. If you expect to owe $1,000 or more for the year, the IRS expects you to pay four times a year. Missing those dates is the #1 way new contractors get hit with penalties. Your Tax Pocket from the last step is where this money comes from.',
    widget: 'taxDates',
    picks: [
      {
        tool: 'irsDirectPay',
        why: 'Free, no account to create. Pick "Estimated Tax" and "1040-ES", choose the tax year, and pay from your business account. Save the confirmation number in your notes below.',
      },
    ],
    alternatives: ['eftps', 'form1040es'],
    altNotes: {
      eftps: 'Lets you schedule all four payments up to a year ahead, so you can set it and forget it. Enroll early: the PIN comes by mail.',
      form1040es: 'The official worksheet for figuring how much to pay each quarter.',
    },
    proTip: 'Safe-harbor rule: you generally avoid the underpayment penalty if you pay at least 90% of this year\'s tax, or 100% of last year\'s (110% if last year\'s AGI was over $150,000). First year on 1099? A tax pro can set your number in one call. Your state may want estimated payments too.',
  },
  {
    id: 'mileage',
    title: 'Set Up Unlimited Free GPS Mileage & Expense Tracking',
    minutes: 3,
    why: `At the ${SITE.irsMileageYear} IRS standard rate of $${SITE.irsMileageRate}/mile, ${miles.toLocaleString('en-US')} route miles is about $${deduction} you may be able to deduct from taxable income. Every untracked mile is money left on the table.`,
    picks: [
      {
        tool: 'stride',
        why: 'Unlimited free GPS trips (no monthly cap like most competitors), receipt photo capture, toll/parking logging, and one-click IRS-ready CSV/PDF exports. Connect your new business card from the banking step right after opening it.',
      },
    ],
    alternatives: ['mileiq', 'everlance'],
    altNotes: {
      mileiq: 'Best automatic background drive detection (swipe to classify). The 40-drive cap runs out fast on route days.',
      everlance: 'Solid automatic tracking with unlimited manual trips once the 30 auto-drives are used.',
    },
    proTip: 'Turn on "Always allow" location and disable battery optimization for the app so it never misses a drive. Export a CSV at the end of every month and drop it in a cloud folder.',
  },
  {
    id: 'route',
    title: 'Install a Multi-Stop Route Optimizer',
    minutes: 3,
    why: 'Google Maps caps you at 10 stops and does NOT reorder them into the fastest loop. Optimization turns scattered addresses into dense, high-hourly-rate corridors.',
    picks: [
      {
        tool: 'myway',
        label: 'Best Free Pick (Mobile)',
        why: 'Optimizes up to 15 stops per route free with unlimited routes, then hands turn-by-turn navigation to Google Maps or Apple Maps. Every optimized drive gets logged automatically by Stride from the mileage step.',
      },
    ],
    alternatives: ['mapquest', 'zeo', 'spoke'],
    altNotes: {
      mapquest: 'Best for big batches: paste or upload a CSV of 26 addresses on a laptop/Chromebook the night before.',
      zeo: 'Snap a photo of a work-order list and it reads the addresses for you.',
      spoke: 'Polished driver UI, but the 10-stop free limit is tight for inspection days.',
    },
    proTip: 'Export your vendor work orders as a CSV of addresses, paste them into MapQuest (26 stops) or MyWay (15), optimize, then split into a morning and afternoon loop.',
  },
  {
    id: 'proof',
    title: 'Install GPS Timestamp Camera & OCR Scanner',
    minutes: 3,
    why: 'Mortgage apps have built-in cameras, but commercial underwriting, bank photo checks, and your own backup proof need photos with burned-in GPS/timestamps — plus clean PDF scans of door hangers.',
    picks: [
      {
        tool: ['timestampAndroid', 'timestampIos'],
        label: 'Best Free Pick (Photo Proof)',
        name: 'Timestamp Camera Basic',
        why: 'Burns exact date, time, GPS coordinates and street address onto the image corner — dispute-proof evidence you were on site.',
      },
      {
        tool: 'adobeScan',
        label: 'Best Free Pick (OCR PDF Scanner)',
        why: 'Free, watermark-free OCR scanning for door-hanger notices, W-9s and ID verifications.',
      },
    ],
    alternatives: ['notecam', 'msLens'],
    altNotes: {
      notecam: 'Android-only GPS camera with customizable overlays.',
      msLens: 'Microsoft\'s free scanner; saves straight to OneDrive.',
    },
    proTip: 'Set the timestamp camera to save to a dedicated album and auto-backup to the cloud. Test one photo in your driveway and confirm the address overlay is correct before your first job.',
  },
  {
    id: 'insurance',
    title: 'Check Insurance Before Your First Job',
    minutes: 5,
    why: 'Some networks ask for proof of general liability (GL) or errors & omissions (E&O) coverage before they send work, and a personal auto policy may not cover driving for business. This step can save you from buying coverage you don\'t need, or from driving uninsured.',
    picks: [
      {
        badge: 'FREE FIRST MOVE',
        name: 'Ask before you buy',
        freeTier: '$0 — two questions, two phone calls',
        why: 'Before you buy anything: (1) check each vendor\'s requirements, since many fast-start platforms need no policy at all; (2) call your auto insurer and ask, "Am I covered while driving to paid inspections?" Get the answer in writing.',
      },
    ],
    alternatives: ['insureon', 'nextInsurance', 'biberk'],
    altNotes: {
      insureon: 'Easiest way to compare: one application, quotes from several carriers. Paid coverage.',
      nextInsurance: 'Fully online; download a certificate of insurance (COI) to upload to vendor portals the same day. Paid coverage.',
      biberk: 'Writes GL and E&O for inspectors online. Paid coverage.',
    },
    proTip: 'When a vendor asks for a COI, it usually wants to be listed as "certificate holder". Most online insurers let you add that yourself for free in minutes.',
  },
  {
    id: 'invoice',
    title: 'Optional: Free Invoicing & Bookkeeping',
    minutes: 2,
    optional: true,
    why: 'Most vendor portals pay by automatic ACH direct deposit, so skip this unless you take direct commercial clients or chose Bluevine over Found.',
    picks: [
      {
        tool: 'wave',
        why: '$0/month unlimited invoices, estimates and basic P&L tracking — the easiest way to bill a direct client professionally.',
      },
    ],
    alternatives: ['zohoInvoice'],
    altNotes: { zohoInvoice: 'Generous free tier with clean invoice templates and client portal.' },
    proTip: 'No direct clients yet? Check this step off and move on — you can come back later.',
  },
  {
    id: 'vendors',
    title: 'Apply to Vetted Inspection Vendor Portals',
    minutes: 1,
    why: 'Your stack is ready. Apply to fast-start networks first (no ABC# needed upfront) to start earning, then layer in mortgage & occupancy networks for high-volume batching.',
    isDirectory: true,
    proTip: 'Apply to 3–4 fast-start platforms on day one. Have your EIN letter, W-9, a clear photo ID, your new bank details, and any COI ready before you start.',
  },
];

// ---------------------------------------------------------------------------
// VENDORS — Step 7 directory. `tags` drive the filter tabs.
// ---------------------------------------------------------------------------
export const VENDOR_FILTERS = [
  { id: 'all', label: 'All Platforms' },
  { id: 'fast', label: 'Fast-Start (No ABC# Needed)' },
  { id: 'insurance', label: 'Insurance & Commercial' },
  { id: 'mortgage', label: 'Mortgage & Occupancy' },
];

export const VENDORS = [
  {
    name: 'TrendSource',
    workType: 'Retail audits, commercial site inspections, I-9 verifications',
    requirement: 'EIN + W-9',
    tags: ['fast', 'insurance'],
    url: 'https://www.trendsource.com/trendsource-difference/trendsource-field-agent-network/', // AFFILIATE_URL_HERE
  },
  {
    name: 'JMI Reports',
    workType: 'Residential & commercial insurance underwriting photos, exterior surveys',
    requirement: 'EIN + W-9',
    tags: ['fast', 'insurance'],
    url: 'https://jmireports.com/fieldrepresentative', // AFFILIATE_URL_HERE
  },
  {
    name: 'Seek Now',
    workType: 'Insurance exterior/roof damage (Insurance Pro) or rental turns (Residence Pro)',
    requirement: 'EIN + W-9',
    tags: ['fast', 'insurance'],
    url: 'https://seeknow.com/become-a-seeker/', // AFFILIATE_URL_HERE
  },
  {
    name: 'Mueller Reports',
    workType: 'Residential & commercial insurance surveys, exterior sketches',
    requirement: 'EIN + W-9',
    tags: ['fast', 'insurance'],
    url: 'https://www2.muellerreports.com/open-interviews/', // AFFILIATE_URL_HERE
  },
  {
    name: 'Safeguard Properties',
    workType: 'Occupancy checks, interior & commercial inspections',
    requirement: 'Requires Aspen Grove ABC#',
    tags: ['mortgage'],
    url: 'https://safeguardvendors.com/', // AFFILIATE_URL_HERE
  },
  {
    name: 'FAR Inspections',
    workType: 'Exclusive ZIP-code residential vacancy & occupancy verifications',
    requirement: 'W-9 + ZIP-code coverage application',
    tags: ['mortgage'],
    url: 'https://www.farinspections.com/inspect-for-far', // AFFILIATE_URL_HERE
  },
  {
    name: 'National Field Representatives (NFR)',
    workType: 'Occupancy verification, property condition, insurable loss',
    requirement: 'Requires Aspen Grove ABC#',
    tags: ['mortgage'],
    url: 'https://nfronline.com/become-a-vendor/', // AFFILIATE_URL_HERE
  },
  {
    name: 'Mortgage Contracting Services (MCS)',
    workType: 'Mortgage field inspections & property condition',
    requirement: 'Requires Aspen Grove ABC#',
    tags: ['mortgage'],
    url: 'https://mcs360.com/service-partners/', // AFFILIATE_URL_HERE
  },
  {
    name: 'Mortgage Specialists International (MSI)',
    workType: 'Pre-foreclosure, occupancy & REO inspections',
    requirement: 'Requires Aspen Grove ABC#',
    tags: ['mortgage'],
    url: 'https://www.msionline.com/vendor-application/', // AFFILIATE_URL_HERE
  },
];

// ---------------------------------------------------------------------------
// SCAM RED FLAGS — shown in the vendor step
// ---------------------------------------------------------------------------
export const RED_FLAGS = [
  'Asks you to deposit a check, then send part of it back by Zelle, wire, gift card, or crypto. That\'s the classic fake-check scam.',
  'Charges a "recruiter", "training", or "activation" fee. Real networks may require a background check through a named screening company, but nobody legit is paid by gift card or app transfer.',
  'Recruits you by text, WhatsApp, or Telegram, or from an email domain that doesn\'t match the company\'s website.',
  'Promises guaranteed high pay before you\'ve done a single job.',
];

export const LICENSE_NOTE = 'The inspections here (occupancy checks, insurance photo surveys, property condition reports) are not licensed home inspections. Some states license home inspectors separately, so check your state\'s rules if you plan to offer full home inspections.';

// ---------------------------------------------------------------------------
// FIELD KIT — Day-1 physical gear checklist
// ---------------------------------------------------------------------------
export const FIELD_KIT = [
  { id: 'phone', label: 'Smartphone + car mount + fast charger', note: 'Your whole office. A dead phone = a lost day.' },
  { id: 'clipboard', label: 'Clipboard', note: 'Door hangers, forms, and a hard surface for signatures.' },
  { id: 'measure', label: '25-ft tape measure or laser measurer', note: 'Laser is faster for exterior sketches.' },
  { id: 'flashlight', label: 'Flashlight', note: 'Address numbers, dim porches, winter evenings.' },
  { id: 'printer', label: 'Home printer for door hangers', note: 'Many vendors require printed, dated notices.' },
  { id: 'pole', label: 'Telescoping roof camera pole (optional)', note: 'Unlocks higher-paying roof/insurance work without a ladder.' },
];

export const US_STATES = [
  'AL','AK','AZ','AR','CA','CO','CT','DE','DC','FL','GA','HI','ID','IL','IN','IA','KS','KY','LA','ME','MD',
  'MA','MI','MN','MS','MO','MT','NE','NV','NH','NJ','NM','NY','NC','ND','OH','OK','OR','PA','RI','SC','SD',
  'TN','TX','UT','VT','VA','WA','WV','WI','WY',
];
