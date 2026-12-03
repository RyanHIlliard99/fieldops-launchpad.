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
  tagline: 'Get set up as a 1099 field inspector in 30 minutes. Free.',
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
    title: 'Get your free EIN',
    minutes: 3,
    why: 'Every inspection company makes you fill out a W-9. An EIN goes on it instead of your Social Security number, so your SSN isn\'t sitting in a dozen vendor databases. It\'s free from the IRS. Any site charging for it is a middleman.',
    picks: [
      {
        tool: 'irsEin',
        why: 'The official IRS form. Choose "Sole Proprietor," finish in one sitting (it times out after 15 minutes idle), and download the CP 575 PDF the moment you get it. Banks and vendors will ask for it.',
      },
    ],
    alternatives: [
      {
        name: 'Already had an EIN? Reuse it.',
        detail: 'A sole proprietor gets one EIN and uses it for every business they run. Lost the number? Call the IRS Business & Specialty Tax Line and ask for Letter 147C. It\'s free.',
        phone: '1-800-829-4933',
      },
    ],
    proTip: 'Save the CP 575 PDF to your phone and your cloud drive right now. You\'ll upload it in the next step.',
  },
  {
    id: 'bank',
    title: 'Open a $0/month business bank account',
    minutes: 5,
    why: 'Inspection companies pay by direct deposit. Give that money its own account so your write-offs are clean and your tax money is set aside before you can spend it.',
    picks: [
      {
        tool: 'found',
        why: 'Built for 1099 workers. $0/month, no minimum balance, and it automatically moves a percentage of every deposit into a Tax Pocket. That\'s the single habit that keeps new contractors out of tax trouble.',
      },
    ],
    alternatives: ['bluevine', 'relay'],
    altNotes: {
      bluevine: 'Pays interest on checking with qualifying activity. Pair it with Wave if you invoice clients directly.',
      relay: 'Up to 20 separate accounts: Taxes, Gas, Owner Pay. Good if you like envelopes.',
    },
    proTip: 'Set your tax set-aside to 25–30% to start, then ask a tax pro for your real number. Order the debit card; you\'ll link it to your mileage tracker.',
  },
  {
    id: 'taxes',
    title: 'Set up quarterly tax payments',
    minutes: 4,
    why: 'Nobody withholds taxes from 1099 pay. If you\'ll owe $1,000 or more for the year, the IRS expects four payments, and missing them costs you penalties. Your Tax Pocket from the last step is where the money comes from.',
    widget: 'taxDates',
    picks: [
      {
        tool: 'irsDirectPay',
        why: 'Free, no account needed. Pick "Estimated Tax" → "1040-ES," pay from your business account, and save the confirmation number in your notes.',
      },
    ],
    alternatives: ['eftps', 'form1040es'],
    altNotes: {
      eftps: 'Schedule all four payments up to a year ahead. Enroll early; the PIN comes by mail.',
      form1040es: 'The IRS worksheet for figuring each payment.',
    },
    proTip: 'Safe harbor: you generally avoid the penalty by paying 90% of this year\'s tax, or 100% of last year\'s (110% if last year\'s AGI was over $150,000). Your state may want payments too.',
  },
  {
    id: 'mileage',
    title: 'Track every mile, free',
    minutes: 3,
    why: `Mileage is your biggest write-off. At the ${SITE.irsMileageYear} IRS rate of $${SITE.irsMileageRate}/mile, ${miles.toLocaleString('en-US')} route miles is about $${deduction} you may be able to deduct. Miles you don't log are money you give away. Turn tracking on before your first drive.`,
    picks: [
      {
        tool: 'stride',
        why: 'Unlimited GPS trips with no monthly cap, receipt photos, toll and parking logs, and one-tap IRS-ready exports. Free. Most competitors cap you at 30–40 drives a month, which a route day burns through fast.',
      },
    ],
    alternatives: ['mileiq', 'everlance'],
    altNotes: {
      mileiq: 'Best automatic drive detection, but the free plan stops at 40 drives a month.',
      everlance: 'Free auto-tracking for 30 drives a month, then manual entry.',
    },
    proTip: 'Set location to "Always allow" and turn off battery optimization for the app, or it will miss drives. Export a CSV at the end of every month.',
  },
  {
    id: 'route',
    title: 'Plan routes that pay',
    minutes: 3,
    why: 'You\'re paid per job, not per hour, so drive time is unpaid time. Google Maps won\'t reorder your stops. A route optimizer turns scattered addresses into one tight loop: more jobs per tank, more money per hour.',
    picks: [
      {
        tool: 'myway',
        label: 'Best Free Pick (Mobile)',
        why: 'Optimizes up to 15 stops per route for free, unlimited routes, and hands navigation to Google or Apple Maps.',
      },
    ],
    alternatives: ['mapquest', 'zeo', 'spoke'],
    altNotes: {
      mapquest: 'Free on a laptop, no account. Paste up to 26 addresses the night before and optimize.',
      zeo: 'Snap a photo of a work-order list and it reads the addresses for you.',
      spoke: 'Clean driver app, but 10 free stops is tight for inspection days.',
    },
    proTip: 'Batch your jobs by area. Paste the day\'s addresses into the optimizer the night before and split them into a morning loop and an afternoon loop.',
  },
  {
    id: 'proof',
    title: 'Set up photo proof',
    minutes: 3,
    why: 'When a vendor says a job wasn\'t done right, your photos decide whether you get paid. Date, time and GPS stamped on every photo, plus clean scans of door hangers, end the argument.',
    picks: [
      {
        tool: ['timestampAndroid', 'timestampIos'],
        label: 'Best Free Pick (Photo Proof)',
        name: 'Timestamp Camera Basic',
        why: 'Burns the date, time, GPS coordinates and street address onto every photo.',
      },
      {
        tool: 'adobeScan',
        label: 'Best Free Pick (Scanner)',
        why: 'Free, no watermark. Turns door hangers, W-9s and ID checks into clean PDFs.',
      },
    ],
    alternatives: ['notecam', 'msLens'],
    altNotes: {
      notecam: 'Android GPS camera with custom overlays.',
      msLens: 'Free scanner that saves straight to OneDrive.',
    },
    proTip: 'Take one test photo in your driveway and confirm the address on the overlay is right before your first job.',
  },
  {
    id: 'insurance',
    title: 'Check insurance before your first job',
    minutes: 5,
    why: 'Some companies want proof of liability (GL) or errors & omissions (E&O) coverage before they send work. Your personal auto policy may not cover driving to paid jobs. Five minutes now avoids an uncovered accident later.',
    picks: [
      {
        badge: 'FREE FIRST MOVE',
        name: 'Ask before you buy',
        freeTier: '$0: two questions, two phone calls',
        why: '1) Check what each company you\'re applying to actually requires. Many fast-start companies require no policy. 2) Call your auto insurer: "Am I covered driving to paid inspections?" Get the answer in writing.',
      },
    ],
    alternatives: ['insureon', 'nextInsurance', 'biberk'],
    altNotes: {
      insureon: 'One application, quotes from several insurers. Paid coverage.',
      nextInsurance: 'Buy online and download your certificate (COI) the same day. Paid coverage.',
      biberk: 'Liability and E&O for inspectors, online. Paid coverage.',
    },
    proTip: 'When a company asks for a COI, it usually wants to be listed as "certificate holder." Most online insurers let you add that yourself in minutes, free.',
  },
  {
    id: 'invoice',
    title: 'Invoicing (only if you bill clients directly)',
    minutes: 2,
    optional: true,
    why: 'Inspection companies pay you automatically, so most people skip this. You need it only if you take private or commercial clients.',
    picks: [
      {
        tool: 'wave',
        why: '$0/month, unlimited invoices and estimates, basic profit-and-loss.',
      },
    ],
    alternatives: ['zohoInvoice'],
    altNotes: { zohoInvoice: 'Free for up to 500 invoices a year, with a client portal.' },
    proTip: 'No direct clients yet? Check this off and move on.',
  },
  {
    id: 'vendors',
    title: 'Apply to the companies that hire',
    minutes: 1,
    why: 'This is where you get paid. Work volume varies by company and by county, and no single company keeps most inspectors busy, so apply to several today. Start with the fast-start companies; they don\'t need the Aspen Grove ABC# background check up front.',
    isDirectory: true,
    proTip: 'Have these open before you start: CP 575 (EIN), a W-9, a clear photo of your ID, your new bank account and routing numbers, and your COI if you have one. Applications go fast when everything is in one folder.',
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
  'Before doing work for a company you don\'t know, search its name plus "never paid" and check its BBB page. Non-payment is the most common complaint in this industry.',
];

export const LICENSE_NOTE = 'The inspections here (occupancy checks, insurance photo surveys, property condition reports) are not licensed home inspections. Some states license home inspectors separately, so check your state\'s rules if you plan to offer full home inspections.';

// ---------------------------------------------------------------------------
// THE JOB — explains field inspection to people who've never heard of it.
// ---------------------------------------------------------------------------
export const JOB_INTRO = {
  eyebrow: 'Never heard of this job? Start here.',
  headline: 'What a field inspector actually does',
  oneLiner: 'Banks, insurance companies and property managers need eyes on properties they can\'t visit themselves. You drive to the address, take photos, answer a short checklist on your phone, and submit it. Then you get paid for that job. That\'s it.',
  types: [
    { title: 'Occupancy checks', body: 'For mortgage companies: is someone living at this house, and what shape is it in? Quick exterior photos, sometimes a door hanger.' },
    { title: 'Insurance surveys', body: 'For insurers: photos of every side of a home or building, the roof, and a few measurements so they can write the policy.' },
    { title: 'Property condition', body: 'Document damage, vacancy or repairs on homes and commercial buildings for lenders and property managers.' },
    { title: 'Retail & business audits', body: 'Visit a store or business to confirm it exists, photograph displays, or check a location for a client.' },
  ],
  day: [
    'Open the company apps and accept jobs near you.',
    'Put the addresses in a route planner so you drive one loop.',
    'At each stop: photos, a quick checklist on your phone.',
    'Submit from your car. Most jobs need no paperwork at home.',
    'Get paid per completed job by direct deposit.',
  ],
  perks: [
    { title: 'Pick your own hours', body: 'Take jobs when it works for you: mornings, weekends, around another job.' },
    { title: 'No boss over your shoulder', body: 'You work alone, outdoors, on your own route.' },
    { title: 'Almost free to start', body: 'You need a phone and a car. Every tool on this site has a $0 option.' },
    { title: 'Side income or full-time', body: 'Start with a few jobs a week. Add companies when you want more.' },
    { title: 'No degree or license for most jobs', body: 'Occupancy and insurance photo work usually needs a background check, not a credential.' },
    { title: 'Real tax write-offs', body: 'Business miles, your phone and supplies can lower your taxes as a 1099 contractor.' },
  ],
  fitYes: 'Good fit if you like driving, notice details, work well alone, and want flexible income.',
  fitNo: 'Not a fit if you need guaranteed hours or a steady paycheck. Volume depends on your area and how many companies you join.',
  careerTitle: 'It builds a résumé for bigger work',
  career: 'Every inspection is documented experience: assessing property condition, photo evidence, written reports, hard deadlines, and running your own business. That experience is a natural first step toward roles like these:',
  careerPaths: [
    'Insurance claims adjuster (state license)',
    'Licensed home inspector',
    'Commercial & loss-control inspections',
    'Construction draw inspections',
    'Property management & preservation',
  ],
  resumeLine: 'Completed 150+ residential and insurance property inspections as an independent contractor for national inspection networks; documented property condition with GPS-verified photos and submitted reports on deadline.',
};

// ---------------------------------------------------------------------------
// PAY REALITY — real, sourced numbers only. Update the `asOf` dates when you
// refresh them. Never add a number without a source link.
// ---------------------------------------------------------------------------
export const PAY_REALITY = {
  headline: 'What it actually pays',
  intro: 'You\'re paid a flat rate per job, not by the hour. Your real hourly rate depends on how many jobs you stack per drive. That\'s why routing and mileage tracking come first.',
  items: [
    {
      label: 'Occupancy checks (mortgage)',
      value: '$25–$35/hr equivalent',
      detail: 'FAR Inspections job postings say efficient contractors typically earn this, paid per inspection.',
      source: 'ZipRecruiter listing, 2026',
      url: 'https://www.ziprecruiter.com/Jobs/Occupancy-Inspector/3',
    },
    {
      label: 'Insurance exterior reports',
      value: '$52–$63 per report',
      detail: 'One insurance inspection firm\'s posting: about an hour per report, with travel pay beyond 30 miles.',
      source: 'ZipRecruiter listing, 2026',
      url: 'https://www.ziprecruiter.com/Jobs/Freelance-Insurance-Field-Inspector/2',
    },
    {
      label: 'Independent field inspector, U.S. average',
      value: '$25.18/hr',
      detail: 'National average across independent field inspector listings.',
      source: 'ZipRecruiter salary data, Jun 2026',
      url: 'https://www.ziprecruiter.com/Jobs/Independent-Field-Inspector',
    },
  ],
  catch: 'The catch: you pay your own gas and car costs, rural routes mean long drives between jobs, and some companies pay slowly or not at all. Run every offer through the calculator below before you accept it.',
};

// Calculator defaults ("Is this job worth it?")
export const CALC_DEFAULTS = { pay: 25, miles: 20, minutes: 30 };

// ---------------------------------------------------------------------------
// ASK FIELDOPS — the AI helper. These instant answers are used when AI is off
// (or unreachable), and they also ground the AI. Keep answers short and true.
// ---------------------------------------------------------------------------
export const ASK_FAQ = [
  { q: 'What does a field inspector do?', keys: ['inspector do', 'inspectors do', 'what is a field', 'what is this job', 'what is the job', 'do all day', 'consist', 'involve', 'day like', 'typical day'], a: 'You drive to properties for banks, insurers and property managers, take photos, answer a short checklist on your phone, and submit it. You get paid per completed job. Common types: occupancy checks, insurance exterior surveys, property condition reports, and retail audits.' },
  { q: 'Can this lead to a bigger career?', keys: ['career', 'resume', 'résumé', 'future', 'grow', 'next step', 'adjuster', 'experience', 'bigger'], a: 'Yes. It\'s documented experience in property condition, photo evidence, reports and deadlines. Common next steps include insurance claims adjuster (needs a state license), licensed home inspector, commercial or loss-control inspections, and construction draw inspections. Track your job count so you can put it on your résumé.' },
  { q: 'Do I need a license to be a field inspector?', keys: ['license', 'licensed', 'certification', 'certified', 'certificate', 'training'], a: 'For occupancy checks and insurance photo inspections, usually not. Many postings say no license is required. Full home inspections are different and are licensed in some states, so check your state if you want to do those.' },
  { q: 'How much does it pay?', keys: ['pay', 'paid', 'money', 'earn', 'make', 'income', 'rate', 'hour', 'salary'], a: 'Per job, not per hour. FAR Inspections postings say efficient contractors earn about $25–$35/hr equivalent on occupancy checks, and one insurance firm lists $52–$63 per exterior report (about an hour each). Use the "Is this job worth it?" calculator to check any offer after gas and drive time.' },
  { q: 'Do I really need an EIN?', keys: ['ein', 'ssn', 'social security', 'tax id', 'w-9', 'w9'], a: 'It isn\'t legally required for a sole proprietor with no employees, but it keeps your Social Security number off every vendor\'s W-9. It\'s free from the IRS in about 5 minutes. Already have one from another business? Reuse it; sole proprietors get one.' },
  { q: 'Which companies should I apply to first?', keys: ['apply', 'company', 'companies', 'vendor', 'vendors', 'start', 'first', 'hire', 'hiring', 'jobs', 'work'], a: 'Start with the Fast-Start companies in Step 9 (TrendSource, JMI Reports, Seek Now, Mueller Reports). They don\'t need the Aspen Grove ABC# background check up front. Apply to several, since volume varies by company and county.' },
  { q: 'What is an Aspen Grove ABC#?', keys: ['abc', 'aspen', 'grove', 'shieldid', 'background'], a: 'A background-check ID many mortgage inspection companies use. Once one company sponsors your check, the same ABC# works with Safeguard, MCS, NFR and MSI, so you don\'t pay for duplicate checks.' },
  { q: 'How do taxes work on 1099 pay?', keys: ['tax', 'taxes', 'quarterly', 'irs', 'estimated', '1099', 'penalty', 'withhold'], a: 'Nothing is withheld. If you\'ll owe $1,000+ for the year, the IRS expects four estimated payments (Step 3 shows the next due date and adds them all to your calendar). Set aside 25–30% of each deposit to start and ask a tax pro for your real number.' },
  { q: 'Can I write off my mileage?', keys: ['mileage', 'miles', 'gas', 'deduct', 'deduction', 'write off', 'writeoff', 'car'], a: `Business miles can be deducted at the IRS standard rate, $${SITE.irsMileageRate}/mile for ${SITE.irsMileageYear}. Log every drive with a free tracker like Stride (Step 4). Untracked miles are a lost deduction.` },
  { q: 'Do I need insurance?', keys: ['insurance', 'insured', 'liability', 'e&o', 'coi', 'gl'], a: 'Depends on the company. Many fast-start companies require none, and some want liability or E&O plus a certificate (COI). Also ask your auto insurer whether you\'re covered driving to paid jobs. Step 7 walks through it.' },
  { q: 'Is this a scam?', keys: ['scam', 'legit', 'real', 'fake', 'fraud', 'trust', 'never paid'], a: 'The work is real, but scams exist. Walk away from anyone who asks you to deposit a check and send money back, charges a "training" or "activation" fee, or recruits by text or Telegram. Search a company\'s name plus "never paid" before you work for it.' },
  { q: 'What gear do I need?', keys: ['gear', 'equipment', 'kit', 'tools', 'need', 'buy', 'camera'], a: 'Your phone (with a car mount and fast charger) does most of it. Add a clipboard, a 25-ft tape or laser measurer, a flashlight, and a printer for door hangers. A roof camera pole is optional and unlocks roof jobs. Open "Field Kit" in the menu.' },
];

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
