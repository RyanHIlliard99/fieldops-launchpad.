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
  headline: 'Get the cheat sheet, plus a heads-up before taxes are due',
  pitch: 'Everything on this site on one printable page. Then a short email a few days before each quarterly tax deadline, because the IRS will not remind you, and the penalty is no fun. No spam. Unsubscribe whenever.',
  starterSheetUrl: '/starter-sheet.pdf',
};

// Who built this — shown in the About card. Keep it true; edit freely.
export const ABOUT = {
  name: 'Ryan Hilliard',
  tagline: 'Built by Ryan: former field inspector, property management background',
  role: 'Former field inspector · Property management',
  photo: '/ryan.jpg',
  photoAlt: 'Ryan Hilliard',
  storyTitle: 'My first house paid $40. Here\'s how that went.',
  story: [
    "My first house as a field inspector paid $40. It was 13 miles away, gas was $5.66 a gallon, and it was hot. I did the math at the pump and didn't love it. Didn't matter. I wanted that first house under my belt.",
    "I pull up, get out, start shooting. Front, sides, roof line, all of it. Feeling like a pro.",
    "Then I look down at the curb. The paint where the house number used to be? Gone. Faded to nothing. I'd been taking pictures of the wrong house.",
    "So I find the right one and start over. Sweating. Annoyed. Then I scroll through my camera roll and my stomach drops. No timestamps. Not one photo proves when I was there. At least I caught it myself before I sent anything in.",
    "$5.66 gas. Heat. Wrong house. No timestamps. Day one was going downhill before I even got out of the car.",
    "Looking back? Of course it was hard. It was my first house. And honestly, figuring it out myself made me better at it. That's how you grow.",
    "But there's a difference between learning the job and learning dumb stuff the expensive way. Nobody should burn gas at $5.66 a gallon to find out they needed a free camera app. That's why I built this. Ten steps, about 30 minutes. You still learn the job. You just skip my first day.",
  ],
  body: "I'm Ryan. I've done field inspections and worked in property management, and these days I consult with other companies. This site is the setup I'd hand a friend who asked me how to get started: every tool in the right order, the companies that hire, and the stuff people usually learn the hard way. It's free. Some of the tool links pay me a small referral if you sign up, at no cost to you. That's how it stays free. Welcome to the team.",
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
    freeTier: '100% free. Unlimited GPS trips, receipts, IRS-ready exports',
    verified: '',
  },
  mileiq: {
    name: 'MileIQ',
    url: 'https://mileiq.com/', // AFFILIATE_URL_HERE
    freeTier: 'Free up to 40 drives/month (~$7.50–$8.99/mo for unlimited)',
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
    freeTier: 'Free web planner, no account. Optimizes up to 26 stops',
    verified: '',
  },
  zeo: {
    name: 'Zeo Route Planner',
    url: 'https://zeorouteplanner.com/', // AFFILIATE_URL_HERE
    freeTier: 'Free for up to 12 routes/month; OCR manifest scan + voice entry',
    verified: '',
  },

  // --- Step 5: Photo proof & scanning ---------------------------------------
  timestampAndroid: {
    name: 'Timestamp Camera Basic (Android)',
    url: 'https://play.google.com/store/apps/details?id=com.jeyluta.timestampcamerafree', // AFFILIATE_URL_HERE
    freeTier: 'Free. Stamps date, time, GPS & address on the photo',
    verified: '',
  },
  timestampIos: {
    name: 'Timestamp Camera Basic (iOS)',
    url: 'https://apps.apple.com/us/app/timestamp-camera-basic/id840110184', // AFFILIATE_URL_HERE
    freeTier: 'Free. Stamps date, time, GPS & address on the photo',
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
    freeTier: '$0/month. Unlimited invoices, estimates, basic P&L',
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
    freeTier: 'Free, no account. Pays straight from your bank',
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
    freeTier: 'Free quotes from several insurers, one form',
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
    title: 'Get your free EIN (and keep your SSN to yourself)',
    minutes: 3,
    why: 'Every company you apply to wants a W-9. You can put your Social Security number on all of them, or you can get a free EIN from the IRS and keep your SSN out of a dozen databases. Takes about five minutes. If a website wants money for this, close the tab.',
    picks: [
      {
        tool: 'irsEin',
        why: 'This is the actual IRS. Pick "Sole Proprietor," do it in one sitting because it times out after 15 minutes, and download the confirmation PDF (CP 575) the second you see it.',
      },
    ],
    alternatives: [
      {
        name: 'Already have one? Use it.',
        detail: 'Sole proprietors get one EIN, period. Lost the number? Call the IRS business line and ask for Letter 147C. It\'s free. Bring patience for the hold music.',
        phone: '1-800-829-4933',
      },
    ],
    proTip: 'Save that PDF to your phone and your cloud drive. You\'ll need it in about two minutes.',
  },
  {
    id: 'bank',
    title: 'Open a business bank account that costs $0',
    minutes: 5,
    why: 'Companies pay you by direct deposit. Give that money its own home, so your taxes and write-offs don\'t turn into a shoebox of guesswork come April.',
    picks: [
      {
        tool: 'found',
        why: 'Made for 1099 people. No monthly fee, no minimum, and it skims a percentage off every deposit into a Tax Pocket before you can spend it. Future you will be grateful.',
      },
    ],
    alternatives: ['bluevine', 'relay'],
    altNotes: {
      bluevine: 'Pays interest on checking if you hit their activity rules. Pairs well with Wave if you send invoices.',
      relay: 'Up to 20 separate accounts. Taxes, Gas, Pay Yourself. For people who like envelopes.',
    },
    proTip: 'Start the tax skim at 25 to 30% and ask a tax pro for your real number. Order the debit card. You\'ll hook it up to your mileage app in a minute.',
  },
  {
    id: 'taxes',
    title: 'Set up quarterly taxes (the boring step that saves you)',
    minutes: 4,
    why: 'Here\'s what nobody tells new contractors: no one is taking taxes out of your pay anymore. If you\'ll owe $1,000 or more for the year, the IRS wants four payments, and they charge a penalty if you skip them. Good news: your Tax Pocket already has the money.',
    widget: 'taxDates',
    picks: [
      {
        tool: 'irsDirectPay',
        why: 'Free, no account to create. Choose "Estimated Tax," then "1040-ES," pay from your business account, and drop the confirmation number in your notes below.',
      },
    ],
    alternatives: ['eftps', 'form1040es'],
    altNotes: {
      eftps: 'Schedule all four payments a year ahead and stop thinking about it. Sign up early; the PIN comes in the mail.',
      form1040es: 'The IRS worksheet for figuring out each payment.',
    },
    proTip: 'The safe-harbor rule: you generally dodge the penalty if you pay 90% of this year\'s tax, or 100% of last year\'s (110% if last year\'s AGI was over $150,000). Your state might want its own payments too.',
  },
  {
    id: 'mileage',
    title: 'Track every mile (it\'s your biggest write-off)',
    minutes: 3,
    why: `At the ${SITE.irsMileageYear} IRS rate of $${SITE.irsMileageRate} a mile, ${miles.toLocaleString('en-US')} miles is about $${deduction} you may be able to deduct. Every mile you forget to log is money you handed back. Turn tracking on before your first drive, not after.`,
    picks: [
      {
        tool: 'stride',
        why: 'Unlimited GPS tracking, free, no monthly cap. Most of the others cut you off at 30 or 40 drives a month, and a busy week eats that fast.',
      },
    ],
    alternatives: ['mileiq'],
    altNotes: {
      mileiq: 'Great automatic detection. The free plan stops at 40 drives a month.',
    },
    proTip: 'Set location to "Always" and turn off battery saver for the app, or it\'ll quietly miss drives. Export your log at the end of every month.',
  },
  {
    id: 'route',
    title: 'Plan routes that pay',
    minutes: 3,
    why: 'You get paid per job, not per hour, so every minute of driving is free work. Google Maps won\'t reorder your stops. A route planner will, and that\'s how you fit more jobs into one tank of gas.',
    picks: [
      {
        tool: 'myway',
        label: 'Best Free Pick (Mobile)',
        why: 'Free for up to 15 stops a route, as many routes as you want, and it hands the turn-by-turn off to Google or Apple Maps.',
      },
    ],
    alternatives: ['mapquest', 'zeo'],
    altNotes: {
      mapquest: 'Free on a laptop, no account. Paste in up to 26 addresses the night before.',
      zeo: 'Take a picture of a work-order list and it reads the addresses for you.',
    },
    proTip: 'Do it the night before. Paste in tomorrow\'s addresses, optimize, and split it into a morning loop and an afternoon loop.',
  },
  {
    id: 'proof',
    title: 'Set up photo proof (it protects your pay)',
    minutes: 3,
    why: 'Sooner or later a company will say a job wasn\'t done right. Photos stamped with the date, time and GPS end that conversation fast, and you get paid.',
    picks: [
      {
        tool: ['timestampAndroid', 'timestampIos'],
        label: 'Best Free Pick (Photo Proof)',
        name: 'Timestamp Camera Basic',
        why: 'Stamps the date, time, coordinates and street address right onto every photo.',
      },
      {
        tool: 'adobeScan',
        label: 'Best Free Pick (Scanner)',
        why: 'Free, no watermark. Door hangers, W-9s and IDs turn into clean PDFs.',
      },
    ],
    alternatives: ['notecam', 'msLens'],
    altNotes: {
      notecam: 'Android GPS camera you can customize.',
      msLens: 'Free scanner that saves straight to OneDrive.',
    },
    proTip: 'Take a test photo in your driveway and make sure the address on it is right before your first job.',
  },
  {
    id: 'insurance',
    title: 'Check insurance before your first job',
    minutes: 5,
    why: 'Some companies want proof of liability or E&O coverage before they send you work. And your personal car insurance might not cover driving to paid jobs. Five minutes of questions now beats finding out after a fender bender.',
    picks: [
      {
        badge: 'FREE FIRST MOVE',
        name: 'Ask before you buy anything',
        freeTier: '$0. Two questions.',
        why: 'One: check what the companies you\'re applying to actually require. Plenty of fast-start companies don\'t require a policy at all. Two: call your car insurance and ask, "Am I covered driving to paid inspections?" Get the answer in writing.',
      },
    ],
    alternatives: ['insureon', 'nextInsurance', 'biberk'],
    altNotes: {
      insureon: 'Fill out one form, get quotes from several insurers. Paid coverage.',
      nextInsurance: 'Buy online and download your certificate (COI) the same day. Paid coverage.',
      biberk: 'Liability and E&O for inspectors, all online. Paid coverage.',
    },
    proTip: 'When a company asks for a COI, they usually want to be listed as the "certificate holder." Most online insurers let you add that yourself in a few minutes.',
  },
  {
    id: 'vendors',
    title: 'Apply to the companies that hire',
    minutes: 1,
    why: 'This is the payoff. Work volume changes by company and by county, and one company rarely keeps you busy on its own, so apply to several today. Start with the fast-start ones. They don\'t make you get the Aspen Grove background check first.',
    isDirectory: true,
    proTip: 'Make one folder before you start: your EIN letter, a W-9, a clear photo of your ID, your bank account and routing numbers, and your COI if you have one. Then the applications fly.',
  },
  {
    id: 'invoice',
    title: 'Later: invoicing (only if you bill people directly)',
    minutes: 2,
    optional: true,
    why: 'The inspection companies pay you automatically, so most people never need this. It\'s here for the day you start picking up your own clients.',
    picks: [
      {
        tool: 'wave',
        why: 'Free invoices and estimates, as many as you want, plus a basic profit-and-loss.',
      },
    ],
    alternatives: ['zohoInvoice'],
    altNotes: { zohoInvoice: 'Free for up to 500 invoices a year.' },
    proTip: 'No direct clients yet? Check it off and keep moving.',
  },
];

// ---------------------------------------------------------------------------
// VENDORS — Step 7 directory. `tags` drive the filter tabs.
// ---------------------------------------------------------------------------
export const VENDOR_FILTERS = [
  { id: 'all', label: 'All Platforms' },
  { id: 'app', label: 'Start this week (apps)' },
  { id: 'fast', label: 'Fast-Start (No ABC# Needed)' },
  { id: 'insurance', label: 'Insurance & Commercial' },
  { id: 'mortgage', label: 'Mortgage & Occupancy' },
];

export const VENDORS = [
  {
    name: 'WeGoLook',
    workType: 'On-demand property, vehicle and claims inspections ("Looks") you accept in an app. Owned by Crawford & Company.',
    requirement: '18+ and a background check',
    tags: ['app', 'fast', 'insurance'],
    url: 'https://onboarding.wegolook.com/', // AFFILIATE_URL_HERE
  },
  {
    name: 'iVueit',
    workType: 'Quick photo-and-survey jobs ("Vues") at properties near you, including occupancy checks. Claim them in the app.',
    requirement: 'Smartphone + PayPal; some jobs need a background check',
    tags: ['app', 'fast'],
    url: 'https://ivueit.com/', // AFFILIATE_URL_HERE
  },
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
    name: 'Information Providers (IPI)',
    workType: 'Insurance underwriting surveys of homes and commercial buildings in 32 states. Experience helps but isn\'t required.',
    requirement: 'Online application + background check',
    tags: ['fast', 'insurance'],
    url: 'https://www.informationproviders.com/Home/ApplicationContractor', // AFFILIATE_URL_HERE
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
  'Before doing work for a company you don\'t know, search its name plus "never paid" and check its BBB page. Non-payment is one of the most common complaints you\'ll see in reviews.',
];

export const LICENSE_NOTE = 'The inspections here (occupancy checks, insurance photo surveys, property condition reports) are not licensed home inspections. Some states license home inspectors separately, so check your state\'s rules if you plan to offer full home inspections.';

// ---------------------------------------------------------------------------
// THE JOB — explains field inspection to people who've never heard of it.
// ---------------------------------------------------------------------------
export const JOB_INTRO = {
  eyebrow: 'Never heard of this job? Most people haven\'t.',
  headline: 'So what is this job, exactly?',
  oneLiner: 'A bank has a loan on a house in your town. They need to know if anybody still lives there. They are not flying in a guy from corporate. They\'re sending you. You drive over, take some photos, answer a few questions on your phone, hit submit, and get paid for that one. Then you go to the next one.',
  types: [
    { title: 'Occupancy checks', body: 'The bread and butter. Is someone living here? Is the grass up to your knees? A few photos and you\'re back in the car.' },
    { title: 'Insurance surveys', body: 'An insurance company wants to see what they\'re insuring. You photograph every side, the roof, take a few measurements. Longer jobs, better pay.' },
    { title: 'Property condition', body: 'Something\'s damaged, empty, or getting fixed, and a lender wants proof. You are the proof.' },
    { title: 'Store & business audits', body: 'Walk into a store, check that the display is set up right, take pictures. Yes, people get paid for this.' },
  ],
  dayTitle: 'What a day actually looks like',
  day: [
    'Coffee. Open the company apps. Grab the jobs near you.',
    'Dump the addresses into a route planner so you\'re not zigzagging across the county.',
    'At each stop: photos, a short checklist on your phone, done.',
    'Submit from the driver\'s seat. No paperwork waiting for you at home.',
    'Get paid per job by direct deposit. Your car is the office. Your phone is the desk.',
  ],
  perksTitle: 'Why people stick with it',
  perks: [
    { title: 'You pick the hours', body: 'Mornings, weekends, between shifts at your other job. Nobody\'s checking your timecard.' },
    { title: 'Nobody hovering', body: 'No boss over your shoulder. Just you, your route and whatever\'s on the radio.' },
    { title: 'Costs almost nothing to start', body: 'A phone and a car. That\'s the buy-in. Every tool on this page has a free option.' },
    { title: 'Side money or the main thing', body: 'Start with a few jobs a week. Want more? Sign up with more companies.' },
    { title: 'No degree. No license for most of it.', body: 'Occupancy and insurance photo work usually needs a background check, not a diploma.' },
    { title: 'Your miles become write-offs', body: 'Log your business miles and they come off your taxable income. Driving around finally pays you twice.' },
  ],
  fitYes: 'You\'ll like this if you like driving, notice stuff other people miss, and don\'t need somebody telling you what to do all day.',
  fitNo: 'Skip it if you need a guaranteed 40 hours and the same check every Friday. Work comes and goes with your area and how many companies you join.',
  careerTitle: 'And it\'s not a dead end',
  career: 'Every inspection is proof you can size up a property, document it, write it up and hit a deadline without anyone babysitting you. Stack up a few hundred and it reads like real experience on a résumé, because it is. People use it as a stepping stone into:',
  careerPaths: [
    'Insurance claims adjuster (state license)',
    'Licensed home inspector',
    'Commercial & loss-control inspections',
    'Construction draw inspections',
    'Property management & preservation',
  ],
  resumeLabel: 'What your résumé line could look like in a few months',
  resumeLine: 'Completed 150+ residential and insurance property inspections as an independent contractor for national inspection networks; documented property condition with GPS-verified photos and submitted reports on deadline.',
  resumeNote: 'Use your real numbers. Your mileage app keeps the receipts.',
  cta: 'Alright, I\'m in. Set me up',
};

// ---------------------------------------------------------------------------
// PAY REALITY — real, sourced numbers only. Update the `asOf` dates when you
// refresh them. Never add a number without a source link.
// ---------------------------------------------------------------------------
export const PAY_REALITY = {
  headline: 'What it actually pays',
  intro: 'Straight talk: you get paid per job, not per hour. So your real hourly rate comes down to how many jobs you can stack into one drive. That\'s why the setup has you planning routes and tracking miles before you ever apply.',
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
  catch: 'Now the part nobody puts in the ad. Gas and car costs are on you. Rural routes mean long drives between stops. And a few companies pay slow, or not at all. So run every offer through the calculator below before you say yes.',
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
  { q: 'Which companies should I apply to first?', keys: ['apply', 'company', 'companies', 'vendor', 'vendors', 'start', 'first', 'hire', 'hiring', 'jobs', 'work'], a: 'Two moves at once. Download WeGoLook and iVueit so you can earn this week, then apply to the fast-start companies (TrendSource, JMI Reports, Seek Now, Mueller Reports, IPI). None of them need the Aspen Grove ABC# up front. Apply to several, since volume varies by company and county. It\'s all in the "Apply to the companies that hire" step.' },
  { q: 'Can I start making money this week?', keys: ['this week', 'today', 'right now', 'fast', 'quick', 'asap', 'start earning', 'immediately'], a: 'Probably. App-based companies like WeGoLook and iVueit let you claim jobs near you once you\'re approved, often within days. Sign up for those while you wait on approvals from the bigger inspection companies, which can take longer.' },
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
