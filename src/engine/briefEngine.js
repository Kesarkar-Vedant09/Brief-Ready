/**
 * BriefReady Transparent Rule-Based Engine
 * NO external AI API - NO trained model - 100% transparent JavaScript rules & Evidence Guard.
 * Rule: "No exact quote = not Confirmed; doubtful/vague = Unclear; absent essential = Missing."
 */

export const SAMPLE_REQUESTS = [
  {
    id: 'sample-ecom-cart',
    title: 'E-Commerce with Shopping Cart',
    clientName: 'Aarav Mehta (UrbanCraft Retail)',
    projectName: 'UrbanCraft Online Store',
    text: 'Build an e-commerce website with a shopping cart. Customers should browse products and buy online with payment. Needs to look modern and be ready quickly.',
  },
  {
    id: 'sample-modern-vague',
    title: 'Vague Website Request',
    clientName: 'Priya Nair (Studio Bloom)',
    projectName: 'Studio Bloom Revamp',
    text: 'Build a modern website quickly for our studio with a contact form and nice gallery. Maybe add blog later.',
  },
  {
    id: 'sample-four-page',
    title: 'Four-Page Site + Expansion',
    clientName: 'Rohan Kulkarni (FinServe Desk)',
    projectName: 'FinServe Client Portal',
    text: 'A four-page website with home, about, services, and a contact form. Client will provide brand logo. Deadline is 25 April.',
    proposedAddition: 'I also want login, payment and an admin dashboard.',
  },
];

// Keyword dictionary for concrete features (Evidence Guard requires exact substring match)
const FEATURE_RULES = [
  {
    id: 'shopping-cart',
    label: 'Shopping cart',
    category: 'Feature',
    keywords: ['shopping cart', 'cart', 'add to cart', 'basket'],
    defaultCriteria: [
      'Add/remove products and adjust item quantities',
      'Cart persists across page refresh',
      'Subtotal updates automatically with item changes',
    ],
  },
  {
    id: 'ecommerce-catalog',
    label: 'E-commerce product catalog',
    category: 'Feature',
    keywords: ['e-commerce', 'ecommerce', 'online store', 'online shopping', 'products', 'product catalog', 'shop'],
    defaultCriteria: [
      'Product listing grid with image, title, and price',
      'Individual product detail view',
      'Category or keyword filtering works accurately',
    ],
  },
  {
    id: 'payment-integration',
    label: 'Online payment integration',
    category: 'Integration',
    keywords: ['payment', 'payments', 'checkout', 'pay online', 'stripe', 'razorpay', 'upi'],
    ambiguousIfOnly: ['payment', 'payments', 'pay online', 'checkout'],
    defaultCriteria: [
      'Checkout connects to agreed payment gateway',
      'Successful payment shows order confirmation',
      'Failed or cancelled payment shows clear retry state',
    ],
  },
  {
    id: 'contact-form',
    label: 'Contact form',
    category: 'Feature',
    keywords: ['contact form', 'inquiry form', 'enquiry form', 'get in touch form'],
    defaultCriteria: [
      'Name field is available',
      'Email field is available',
      'Message field is available',
      'Required fields are validated',
      'Successful submission shows a confirmation',
    ],
  },
  {
    id: 'user-auth',
    label: 'User login & authentication',
    category: 'Feature',
    keywords: ['login', 'sign in', 'signup', 'sign up', 'authentication', 'user account', 'accounts'],
    ambiguousIfOnly: ['login', 'accounts', 'user account'],
    defaultCriteria: [
      'User can register and log in with validated credentials',
      'Password reset flow is available',
      'Unauthorized users are redirected from protected routes',
    ],
  },
  {
    id: 'admin-dashboard',
    label: 'Admin dashboard',
    category: 'Feature',
    keywords: ['admin dashboard', 'admin panel', 'dashboard', 'backoffice'],
    ambiguousIfOnly: ['admin dashboard', 'dashboard', 'admin panel'],
    defaultCriteria: [
      'Role-restricted access for admin users only',
      'View and manage core records from dashboard',
      'Summary metrics reflect live stored data',
    ],
  },
  {
    id: 'gallery-portfolio',
    label: 'Image gallery / portfolio',
    category: 'Feature',
    keywords: ['gallery', 'portfolio', 'showcase', 'photo gallery'],
    defaultCriteria: [
      'Responsive grid displays high-resolution images',
      'Lightbox or expanded preview works on click',
    ],
  },
  {
    id: 'blog-cms',
    label: 'Blog / content management',
    category: 'Feature',
    keywords: ['blog', 'articles', 'news section', 'cms'],
    defaultCriteria: [
      'Published posts list sorted by newest first',
      'Dedicated article detail page with clean typography',
    ],
  },
  {
    id: 'booking-system',
    label: 'Booking / appointment scheduling',
    category: 'Feature',
    keywords: ['booking', 'appointment', 'schedule', 'reservation'],
    ambiguousIfOnly: ['booking', 'appointment', 'schedule'],
    defaultCriteria: [
      'User can select date and available time slot',
      'Confirmation summary sent/displayed on submission',
    ],
  },
  {
    id: 'mobile-app',
    label: 'Mobile application',
    category: 'Platform',
    keywords: ['mobile app', 'mobile application', 'ios app', 'android app'],
    defaultCriteria: [
      'Native or cross-platform mobile build agreed in scope',
    ],
  },
  {
    id: 'responsive-design',
    label: 'Mobile-friendly responsive layout',
    category: 'Quality',
    keywords: ['responsive', 'mobile-friendly', 'mobile friendly'],
    defaultCriteria: [
      'Pages render cleanly across desktop, tablet, and mobile viewports',
    ],
  },
];

// Vague phrases that MUST be flagged as UNCLEAR rather than silently guessed
const VAGUE_RULES = [
  {
    id: 'vague-quickly',
    pattern: /\b(quickly|asap|urgent|fast|soon|immediately|right away)\b/i,
    title: 'Unspecified timeline ("quickly" / urgent)',
    reason: 'No calendar date or delivery milestone is specified.',
    question: 'What is your exact target launch date or milestone deadline?',
    suggestedOptions: ['Within 2 weeks', 'Within 4 weeks', 'Specific date (please specify)'],
  },
  {
    id: 'vague-modern',
    pattern: /\b(modern|nice|clean|sleek|attractive|cool|professional|aesthetic|good looking)\b/i,
    title: 'Subjective visual style wording',
    reason: 'Design expectations are subjective without brand colors, references, or layout direction.',
    question: 'Can you share 2-3 reference websites, brand colors, or design guidelines you prefer?',
    suggestedOptions: ['Minimal & light', 'Dark & bold', 'Follow existing brand kit'],
  },
  {
    id: 'vague-maybe-later',
    pattern: /\b(maybe|probably|if possible|etc\.?|and more|basic|simple|few pages|some pages)\b/i,
    title: 'Open-ended or tentative scope wording',
    reason: 'Words like "maybe", "etc.", or "few pages" leave deliverables ambiguous.',
    question: 'Which items are mandatory for launch v1 versus optional for Phase 2?',
    suggestedOptions: ['Include in v1 launch', 'Defer to Phase 2'],
  },
];

// Explicit page count & deadline extractors
const PAGE_COUNT_REGEX = /\b(\d+|one|two|three|four|five|six|seven|eight|nine|ten)\s*[-]?\s*pages?\b/i;
const DEADLINE_REGEX = /\b(by\s+\d{1,2}\s+[A-Za-z]+|deadline\s*(?:is|:)?\s*[^.,;\n]+|\d{1,2}\/\d{1,2}\/\d{2,4}|in\s+\d+\s+(?:days?|weeks?|months?))\b/i;

// Predefined Hidden Dependency Rules Database (Page 6 & Page 9 of PDF)
const DEPENDENCY_RULES = [
  {
    triggerKeywords: ['payment', 'payments', 'checkout', 'pay online'],
    dependencies: [
      {
        title: 'Payment depends on choosing a payment gateway',
        detail: 'Gateway choice (Stripe, Razorpay, PayPal, UPI) affects API keys, fees, and compliance.',
        question: 'Which payment gateway should be integrated?',
        options: ['Razorpay', 'Stripe', 'PayPal', 'Not decided yet'],
      },
      {
        title: 'Payment needs clarity on transaction handling & methods',
        detail: 'Cards, UPI, net banking, wallets, and currency handling must be confirmed.',
        question: 'Which payment methods must be supported at checkout?',
        options: ['UPI + Cards + NetBanking', 'International Cards (Stripe)', 'Cash on Delivery + Online'],
      },
      {
        title: 'Order processing & payment confirmation rules',
        detail: 'Receipt emails, webhook status updates, and refund flows are needed for live payments.',
        question: 'Is automated payment confirmation & receipt required on the website?',
        options: ['Yes, automated email + status page', 'Basic on-screen confirmation only'],
      },
    ],
  },
  {
    triggerKeywords: ['shopping cart', 'e-commerce', 'ecommerce', 'online store', 'online shopping'],
    dependencies: [
      {
        title: 'Catalog data & product inventory source',
        detail: 'Product titles, prices, SKUs, and photos must be supplied or entered before launch.',
        question: 'Who will provide the initial product catalog, descriptions, and images?',
        options: ['Client provides spreadsheet & photos', 'Developer sets up sample catalog only'],
      },
      {
        title: 'Shipping, tax & order fulfillment rules',
        detail: 'Flat-rate vs. zone shipping and GST/VAT tax calculation impact checkout logic.',
        question: 'Do you need shipping rate rules or tax calculation in the cart?',
        options: ['Flat shipping rate', 'Free shipping / no tax', 'Custom shipping & tax rules'],
      },
    ],
  },
  {
    triggerKeywords: ['login', 'sign in', 'signup', 'authentication', 'user account'],
    dependencies: [
      {
        title: 'Authentication method & password recovery',
        detail: 'Email/password, OTP, or Google OAuth require different setup and email/SMS providers.',
        question: 'Which login method do users need (Email/Password, Google Sign-In, or Phone OTP)?',
        options: ['Email & Password', 'Google OAuth + Email', 'Phone OTP'],
      },
      {
        title: 'User roles & profile permissions',
        detail: 'Separate customer vs. admin permissions prevent unauthorized access.',
        question: 'What user roles are needed and what can each role access?',
        options: ['Customer + Admin', 'Single user role only'],
      },
    ],
  },
  {
    triggerKeywords: ['admin dashboard', 'admin panel', 'dashboard'],
    dependencies: [
      {
        title: 'Admin metrics & management actions',
        detail: 'Unclear whether admin only views orders/leads or edits products, users, and reports.',
        question: 'What exact actions should the admin dashboard support (CRUD, order status, exports)?',
        options: ['Manage products & orders', 'View leads/inquiries only', 'Full analytics + CSV export'],
      },
    ],
  },
  {
    triggerKeywords: ['contact form', 'inquiry form', 'enquiry form'],
    dependencies: [
      {
        title: 'Form submission destination',
        detail: 'Messages need an email receiver, spreadsheet, or database storage.',
        question: 'Where should contact form submissions be sent or stored?',
        options: ['Forward to client email', 'Store in admin dashboard', 'Both email & dashboard'],
      },
    ],
  },
  {
    triggerKeywords: ['booking', 'appointment', 'schedule'],
    dependencies: [
      {
        title: 'Availability calendar & cancellation policy',
        detail: 'Time-slot capacity, timezone handling, and rescheduling rules need confirmation.',
        question: 'Should bookings sync with Google Calendar or use manual slot rules?',
        options: ['Fixed weekly slots', 'Google Calendar sync', 'Manual approval'],
      },
    ],
  },
];

// Essential project dimensions checked for MISSING status
const ESSENTIAL_CHECKS = [
  {
    id: 'missing-pages',
    label: 'Exact page list / page count',
    test: (text) => PAGE_COUNT_REGEX.test(text) || /\b(home|about|services|pricing|contact|checkout|product page)\b/i.test(text),
    question: 'Which exact pages do you need on the website (e.g. Home, About, Products, Checkout, Contact)?',
    options: ['3-4 standard pages', '5-7 pages', 'Custom page list'],
  },
  {
    id: 'missing-content',
    label: 'Content & media ownership (text, logo, images)',
    test: (text) => /\b(client will provide|we will provide|content ready|logo|copywriting|brand kit|our photos|provide content)\b/i.test(text),
    question: 'Who will provide the website text copy, logo, and product/brand images?',
    options: ['Client provides all text & images', 'Developer uses placeholders first', 'Copywriting needed from developer'],
  },
  {
    id: 'missing-deadline',
    label: 'Confirmed delivery deadline / launch date',
    test: (text) => DEADLINE_REGEX.test(text),
    question: 'What is the confirmed target launch date or delivery timeline?',
    options: ['2 weeks', '1 month', 'Specific calendar date'],
  },
  {
    id: 'missing-hosting',
    label: 'Domain & hosting setup ownership',
    test: (text) => /\b(domain|hosting|vercel|netlify|aws|cpanel|server)\b/i.test(text),
    question: 'Do you already have a domain name and hosting account, or should we set those up?',
    options: ['Client already owns domain & hosting', 'Developer assists with setup'],
  },
  {
    id: 'missing-dod',
    label: 'Definition of Done / launch approval criteria',
    test: (text) => /\b(acceptance|sign.?off|definition of done|testing|staging|approval)\b/i.test(text),
    question: 'What counts as final completion (Definition of Done) before final handoff?',
    options: ['All checklist items verified on staging link', 'Live deployment on custom domain'],
  },
];

function findExactQuote(text, keywords) {
  const lower = text.toLowerCase();
  // Split into sentence/clause fragments for clean quote extraction
  const clauses = text
    .split(/(?<=[.!?;\n])|\s*,\s*(?=[A-Z])/)
    .map((c) => c.trim())
    .filter(Boolean);

  for (const kw of keywords) {
    const idx = lower.indexOf(kw.toLowerCase());
    if (idx !== -1) {
      // Find matching clause containing keyword
      const clause = clauses.find((c) => c.toLowerCase().includes(kw.toLowerCase()));
      const exactTerm = text.slice(idx, idx + kw.length);
      return {
        matchedKeyword: exactTerm,
        quote: clause ? (clause.length > 120 ? `...${exactTerm}...` : clause) : exactTerm,
      };
    }
  }
  return null;
}

/**
 * Main transparent analyzer: turns raw client request text into
 * Evidence-Linked Requirements, Scope Map items, Hidden Dependencies,
 * Clarification Questions, Acceptance Criteria, Responsibility Matrix & Decision Ledger.
 */
export function analyzeClientRequest(rawText, existingDecisions = null) {
  const text = (rawText || '').trim();
  if (!text) {
    return null;
  }

  const confirmed = [];
  const unclear = [];
  const missing = [];
  const scopeItems = [];
  const acceptanceGroups = [];

  // 1. Extract concrete features using keyword dictionary + Evidence Guard
  FEATURE_RULES.forEach((rule) => {
    const match = findExactQuote(text, rule.keywords);
    if (match) {
      const isAmbiguousOnly =
        rule.ambiguousIfOnly &&
        rule.ambiguousIfOnly.some((kw) => kw.toLowerCase() === match.matchedKeyword.toLowerCase()) &&
        !/\b(razorpay|stripe|paypal|upi|google oauth|email\/password|role|crud|analytics)\b/i.test(text);

      if (isAmbiguousOnly) {
        unclear.push({
          id: `req-${rule.id}`,
          title: `${rule.label} (needs specifics)`,
          category: rule.category,
          status: 'UNCLEAR',
          quote: match.quote,
          matchedTerm: match.matchedKeyword,
          reason: `"${match.matchedKeyword}" is mentioned, but implementation details are not specified.`,
        });
        scopeItems.push({
          id: `scope-${rule.id}`,
          title: `${rule.label} details`,
          bucket: 'PENDING',
          status: 'UNCLEAR',
          quote: match.quote,
          note: 'Needs clarification before implementation',
        });
      } else {
        confirmed.push({
          id: `req-${rule.id}`,
          title: rule.label,
          category: rule.category,
          status: 'CONFIRMED',
          quote: match.quote,
          matchedTerm: match.matchedKeyword,
        });
        scopeItems.push({
          id: `scope-${rule.id}`,
          title: rule.label,
          bucket: 'IN_SCOPE',
          status: 'CONFIRMED',
          quote: match.quote,
          note: 'Explicitly requested in client message',
        });
      }

      // Add proposed Acceptance Criteria (always marked not client-approved until confirmed)
      acceptanceGroups.push({
        id: `ac-${rule.id}`,
        requirementTitle: rule.label,
        clientQuote: match.quote,
        items: rule.defaultCriteria.map((label, idx) => ({
          id: `ac-${rule.id}-${idx}`,
          label,
          checked: false,
          approved: false,
        })),
      });
    }
  });

  // 2. Check explicit page counts & deadlines
  const pageMatch = text.match(PAGE_COUNT_REGEX);
  if (pageMatch) {
    confirmed.push({
      id: 'req-page-count',
      title: `Page count: ${pageMatch[0]}`,
      category: 'Scope Size',
      status: 'CONFIRMED',
      quote: pageMatch[0],
      matchedTerm: pageMatch[0],
    });
    scopeItems.push({
      id: 'scope-page-count',
      title: pageMatch[0],
      bucket: 'IN_SCOPE',
      status: 'CONFIRMED',
      quote: pageMatch[0],
      note: 'Explicitly stated page count',
    });
  }

  const deadlineMatch = text.match(DEADLINE_REGEX);
  if (deadlineMatch) {
    confirmed.push({
      id: 'req-deadline',
      title: `Timeline: ${deadlineMatch[0]}`,
      category: 'Schedule',
      status: 'CONFIRMED',
      quote: deadlineMatch[0],
      matchedTerm: deadlineMatch[0],
    });
  }

  // 3. Flag vague wording as UNCLEAR (never silently guessed!)
  const clarificationQuestions = [];
  VAGUE_RULES.forEach((vRule) => {
    const m = text.match(vRule.pattern);
    if (m) {
      const quoteMatch = findExactQuote(text, [m[0]]);
      unclear.push({
        id: `req-${vRule.id}`,
        title: vRule.title,
        category: 'Clarity',
        status: 'UNCLEAR',
        quote: quoteMatch ? quoteMatch.quote : m[0],
        matchedTerm: m[0],
        reason: vRule.reason,
      });
      scopeItems.push({
        id: `scope-${vRule.id}`,
        title: `Clarify "${m[0]}"`,
        bucket: 'PENDING',
        status: 'UNCLEAR',
        quote: quoteMatch ? quoteMatch.quote : m[0],
        note: vRule.reason,
      });
      clarificationQuestions.push({
        id: `q-${vRule.id}`,
        source: 'Unclear wording',
        relatedQuote: m[0],
        question: vRule.question,
        suggestedOptions: vRule.suggestedOptions,
        answer: '',
        clientComment: '',
        resolved: false,
      });
    }
  });

  // 4. Hidden Dependency Detector (predefined dependency rules database)
  const hiddenDependencies = [];
  const lowerText = text.toLowerCase();
  DEPENDENCY_RULES.forEach((dRule, rIdx) => {
    const triggeredBy = dRule.triggerKeywords.find((kw) => lowerText.includes(kw));
    if (triggeredBy) {
      dRule.dependencies.forEach((dep, dIdx) => {
        const depId = `dep-${rIdx}-${dIdx}`;
        hiddenDependencies.push({
          id: depId,
          triggeredBy,
          title: dep.title,
          detail: dep.detail,
          question: dep.question,
          options: dep.options,
          isSuggestionOnly: true,
        });
        clarificationQuestions.push({
          id: `q-${depId}`,
          source: `Hidden dependency (${triggeredBy})`,
          relatedQuote: triggeredBy,
          question: dep.question,
          suggestedOptions: dep.options,
          answer: '',
          clientComment: '',
          resolved: false,
        });
      });
    }
  });

  // 5. Missing Essential Decisions (NOT guessed!)
  ESSENTIAL_CHECKS.forEach((chk) => {
    if (!chk.test(text)) {
      missing.push({
        id: `req-${chk.id}`,
        title: chk.label,
        category: 'Missing Decision',
        status: 'MISSING',
        quote: null,
        reason: 'Not mentioned in original client request. Needs confirmation.',
      });
      clarificationQuestions.push({
        id: `q-${chk.id}`,
        source: 'Missing decision',
        relatedQuote: 'Not mentioned',
        question: chk.question,
        suggestedOptions: chk.options,
        answer: '',
        clientComment: '',
        resolved: false,
      });
    }
  });

  // 6. Populate NOT AGREED bucket with common unestablished items so users understand scope boundaries
  const notAgreedCandidates = [
    { id: 'na-mobile-app', title: 'Mobile application (iOS / Android)', kw: ['mobile app', 'ios app', 'android app'] },
    { id: 'na-seo', title: 'Ongoing SEO & marketing retainer', kw: ['seo', 'marketing', 'ads'] },
    { id: 'na-multilang', title: 'Multi-language translation', kw: ['multi-language', 'hindi', 'marathi', 'translation'] },
    { id: 'na-maintenance', title: 'Post-launch monthly maintenance', kw: ['maintenance', 'support retainer'] },
  ];
  notAgreedCandidates.forEach((cand) => {
    if (!cand.kw.some((k) => lowerText.includes(k))) {
      scopeItems.push({
        id: `scope-${cand.id}`,
        title: cand.title,
        bucket: 'NOT_AGREED',
        status: 'NOT_AGREED',
        quote: null,
        note: 'Not established as part of agreed project scope',
      });
    }
  });

  // Fallback if input had very generic text and zero confirmed features
  if (confirmed.length === 0 && unclear.length === 0) {
    unclear.push({
      id: 'req-generic',
      title: 'General project intent requires breakdown',
      category: 'General',
      status: 'UNCLEAR',
      quote: text.slice(0, 100),
      matchedTerm: text.slice(0, 35),
      reason: 'No specific pages or functional modules were named explicitly.',
    });
    scopeItems.push({
      id: 'scope-generic',
      title: 'Core website structure',
      bucket: 'PENDING',
      status: 'UNCLEAR',
      quote: text.slice(0, 80),
      note: 'Needs page & feature breakdown',
    });
  }

  // 7. Default Responsibility Gap Matrix
  const responsibilityMatrix = [
    { id: 'resp-content', activity: 'Website text & copywriting', client: 'To confirm', developer: 'To confirm', confirmed: false },
    { id: 'resp-images', activity: 'Product / brand images & logo', client: 'To confirm', developer: 'To confirm', confirmed: false },
    { id: 'resp-dev', activity: 'Website development & testing', client: 'No', developer: 'Owner', confirmed: true },
    { id: 'resp-hosting', activity: 'Domain & hosting setup', client: 'To confirm', developer: 'To confirm', confirmed: false },
    { id: 'resp-approval', activity: 'Final acceptance & content sign-off', client: 'Owner', developer: 'Support', confirmed: false },
  ];

  // 8. Default Decision Ledger
  const today = new Date().toISOString().split('T')[0];
  const decisionLedger = existingDecisions || [
    {
      id: 'dec-pages',
      decision: 'Website pages & structure',
      status: pageMatch ? 'Confirmed' : 'Pending',
      value: pageMatch ? pageMatch[0] : 'Awaiting client list',
      updatedAt: today,
      history: [{ date: today, note: pageMatch ? `Extracted quote: "${pageMatch[0]}"` : 'Flagged as missing in initial scan' }],
    },
    ...(lowerText.includes('payment')
      ? [{
          id: 'dec-gateway',
          decision: 'Payment gateway selection',
          status: /\b(razorpay|stripe|paypal)\b/i.test(text) ? 'Confirmed' : 'Pending',
          value: /\b(razorpay|stripe|paypal)\b/i.test(text) ? text.match(/\b(razorpay|stripe|paypal)\b/i)[0] : 'Unresolved',
          updatedAt: today,
          history: [{ date: today, note: 'Detected payment requirement; awaiting gateway confirmation' }],
        }]
      : []),
    {
      id: 'dec-design',
      decision: 'Design direction & references',
      status: 'Pending',
      value: 'Needs reference links / brand kit',
      updatedAt: today,
      history: [{ date: today, note: 'Created from initial request scan' }],
    },
    {
      id: 'dec-content',
      decision: 'Content & media responsibility',
      status: /\b(client will provide|provide content)\b/i.test(text) ? 'Confirmed' : 'Pending',
      value: /\b(client will provide|provide content)\b/i.test(text) ? 'Client provides' : 'To confirm',
      updatedAt: today,
      history: [{ date: today, note: 'Added to Responsibility Gap Matrix' }],
    },
  ];

  // 9. Build Editable Draft Brief text
  const draftBrief = buildDraftBriefText({
    originalQuote: text,
    confirmed,
    unclear,
    missing,
    scopeItems,
    clarificationQuestions,
  });

  return {
    originalQuote: text,
    confirmed,
    unclear,
    missing,
    scopeItems,
    hiddenDependencies,
    clarificationQuestions,
    acceptanceGroups,
    responsibilityMatrix,
    decisionLedger,
    draftBrief,
  };
}

export function buildDraftBriefText({
  originalQuote,
  confirmed = [],
  unclear = [],
  missing = [],
  scopeItems = [],
  clarificationQuestions = [],
}) {
  const inScope = scopeItems.filter((i) => i.bucket === 'IN_SCOPE').map((i) => `- [IN SCOPE] ${i.title}${i.quote ? ` (Quote: "${i.quote}")` : ''}`);
  const pending = scopeItems.filter((i) => i.bucket === 'PENDING').map((i) => `- [PENDING] ${i.title}`);
  const notAgreed = scopeItems.filter((i) => i.bucket === 'NOT_AGREED').map((i) => `- [NOT AGREED] ${i.title}`);
  const missingLines = missing.map((m) => `- [MISSING] ${m.title}`);
  const questionLines = clarificationQuestions.map((q, i) => `${i + 1}. ${q.question}${q.answer ? ` -> Client Answer: ${q.answer}` : ''}`);

  return [
    '=== BRIEFREADY PROJECT SCOPE BRIEF ===',
    '',
    '1. ORIGINAL CLIENT REQUEST (QUOTED VERBATIM)',
    `"${originalQuote}"`,
    '',
    `2. CONFIRMED REQUIREMENTS (${confirmed.length})`,
    ...(confirmed.length ? confirmed.map((c) => `- ${c.title} [Evidence: "${c.quote}"]`) : ['- None explicitly confirmed yet']),
    '',
    `3. UNCLEAR WORDING FLAGGED (${unclear.length})`,
    ...(unclear.length ? unclear.map((u) => `- ${u.title} [Quote: "${u.quote}"]`) : ['- None']),
    '',
    `4. MISSING DECISIONS (${missing.length})`,
    ...(missingLines.length ? missingLines : ['- None']),
    '',
    '5. PROJECT SCOPE MAP',
    ...(inScope.length ? inScope : ['- [IN SCOPE] To be confirmed']),
    ...(pending.length ? pending : []),
    ...(notAgreed.length ? notAgreed : []),
    '',
    `6. CLARIFICATION QUESTIONS FOR CLIENT (${clarificationQuestions.length})`,
    ...(questionLines.length ? questionLines : ['1. Confirm final page list, content owner, and launch date.']),
  ].join('\n');
}

/**
 * Scope Impact Simulator helper: compares original request vs proposed new request
 */
export function simulateScopeImpact(originalText, proposedNewText) {
  const origAnalysis = analyzeClientRequest(originalText) || { confirmed: [], unclear: [], clarificationQuestions: [] };
  const propAnalysis = analyzeClientRequest(`${originalText}\n${proposedNewText}`) || { confirmed: [], unclear: [], clarificationQuestions: [] };

  const origTitles = new Set([...origAnalysis.confirmed, ...origAnalysis.unclear].map((i) => i.title.toLowerCase()));
  const addedItems = [...propAnalysis.confirmed, ...propAnalysis.unclear].filter(
    (item) => !origTitles.has(item.title.toLowerCase())
  );

  // Also extract comma/and-separated phrases from proposedNewText if not caught by rules
  const rawTokens = proposedNewText
    .replace(/^(i also want|please add|we need|also include)\s+/i, '')
    .split(/,|\band\b/i)
    .map((t) => t.trim().replace(/[.!?]+$/, ''))
    .filter((t) => t.length > 2);

  const featuresForCalculator = addedItems.length > 0
    ? addedItems.map((item, idx) => ({
        id: `sim-${idx}-${item.id}`,
        name: item.title,
        hours: item.title.toLowerCase().includes('admin') ? 20 : item.title.toLowerCase().includes('payment') ? 12 : 8,
      }))
    : rawTokens.map((tok, idx) => ({
        id: `sim-tok-${idx}`,
        name: tok.charAt(0).toUpperCase() + tok.slice(1),
        hours: 8,
      }));

  const origCount = Math.max(1, origAnalysis.confirmed.length + origAnalysis.unclear.length);
  const proposedCount = origCount + featuresForCalculator.length;

  const newDecisions = propAnalysis.clarificationQuestions.slice(
    Math.max(0, origAnalysis.clarificationQuestions.length)
  );

  return {
    originalItems: [...origAnalysis.confirmed, ...origAnalysis.unclear],
    addedItems: featuresForCalculator,
    originalCount: origCount,
    proposedCount,
    newDecisions,
  };
}
