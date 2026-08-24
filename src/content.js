/* ------------------------------------------------------------------ */
/*  CONTENT: RISK EXPOSURE GATES                                       */
/* ------------------------------------------------------------------ */
export const RISK_QUESTIONS = [
  {
    id: "directContact",
    text: "Do staff or volunteers work directly, in person, with children or youth?",
    help: "Any hands-on program delivery, mentoring, coaching, or supervision counts.",
  },
  {
    id: "transport",
    text: "Do staff or volunteers ever transport youth, in a personal vehicle, an org vehicle, or public transit?",
    help: "Includes field trips, pickups/drop-offs, and one-off rides.",
    gates: "transportation",
  },
  {
    id: "vulnerable",
    text: "Does your organization serve youth who could be considered a vulnerable population?",
    help: "For example: learning or physical disabilities, immigration status, foster care, or economic hardship.",
    gates: "vulnerableYouths",
  },
  {
    id: "visitors",
    text: "Do visitors or members of the public regularly access your facility or program space?",
    help: "Parents dropping off, contractors, tour groups, community partners, etc.",
    gates: "visitorSignIn",
  },
  {
    id: "volunteers",
    text: "Does your organization rely on volunteers, not only paid staff, to work with youth?",
    gates: "volunteerProcedures",
  },
];

/* ------------------------------------------------------------------ */
/*  CONTENT: THE 13 CATEGORIES                                         */
/* ------------------------------------------------------------------ */
export const NA = -1; // sentinel for "not applicable" question answers
export const UNKNOWN = -2; // sentinel for "I don't know"

export const OPT = [
  { label: "No", score: 0 },
  { label: "Partially / informally", score: 50 },
  { label: "Yes, fully & documented", score: 100 },
  { label: "N/A", score: NA },
  { label: "I don't know", score: UNKNOWN },
];

export const CATEGORIES = [
  {
    id: "abuseDefense",
    name: "Abuse Defense",
    short: "Abuse Defense",
    blurb: "Legal and insurance protection if an allegation occurs.",
    recommendation:
      "Confirm your liability policy explicitly covers abuse-related claims, and put a legal-response plan in writing before you need it.",
    questions: [
      "Does your organization carry liability insurance that specifically covers abuse-related claims?",
      "Has legal counsel reviewed your abuse-prevention policies within the last two years?",
      "Do you have a documented process for engaging legal counsel immediately if an allegation arises?",
    ],
  },
  {
    id: "abusePrevention",
    name: "Abuse Prevention",
    short: "Abuse Prevention",
    blurb: "Training that helps staff recognize and interrupt harm before it happens.",
    recommendation:
      "Make abuse-prevention training mandatory before unsupervised youth contact, refresh it annually, and cover grooming and boundary violations directly.",
    questions: [
      "Is abuse-prevention training required for all staff and volunteers before unsupervised contact with youth?",
      "Is that training refreshed on a recurring, at-least-annual basis?",
      "Does the training cover recognizing grooming behaviors and boundary violations, not just how to report?",
    ],
  },
  {
    id: "childProtection",
    name: "Child Protection",
    short: "Child Protection",
    blurb: "The written policy that defines acceptable conduct.",
    recommendation:
      "Put your child protection policy in writing, spell out prohibited behaviors and one-on-one contact rules, and have every adult sign it.",
    questions: [
      "Does your organization have a written child protection policy?",
      "Does the policy define specific prohibited behaviors, such as one-on-one contact rules or physical touch guidelines?",
      "Is the policy reviewed and signed by every staff member and volunteer?",
    ],
  },
  {
    id: "digitalCommunication",
    name: "Digital Communication",
    short: "Digital Comm.",
    blurb: "Guardrails on texting, social media, and online contact with youth.",
    recommendation:
      "Write a digital-communication policy that bans or monitors private one-on-one contact with youth, and train staff on it explicitly.",
    questions: [
      "Do you have a written policy governing staff/volunteer digital contact with youth (texting, social media, DMs)?",
      "Are private, one-on-one digital communications between adults and youth prohibited or actively monitored?",
      "Are staff and volunteers specifically trained on the digital communication policy?",
    ],
  },
  {
    id: "openCommunication",
    name: "Open Communication",
    short: "Open Comm.",
    blurb: "How easily a young person can raise a concern.",
    recommendation:
      "Give youth more than one trusted adult to report to, keep the process youth-friendly, and have leadership review concerns on a set cadence.",
    questions: [
      "Do youth have more than one adult they can go to in order to report a concern?",
      "Is there a clear, youth-friendly process for reporting concerns or discomfort?",
      "Are reported concerns tracked and reviewed by leadership on a regular basis?",
    ],
  },
  {
    id: "parentPolicies",
    name: "Parent/Guardian Policies",
    short: "Parent Policies",
    blurb: "Transparency with the families you serve.",
    recommendation:
      "Distribute your policies to every family at enrollment, collect a signed acknowledgment, and give parents a clear way to raise questions.",
    questions: [
      "Are child protection policies distributed to every parent/guardian at enrollment?",
      "Do parents sign an acknowledgment confirming they have reviewed the policies?",
      "Do you provide parents a clear channel to raise concerns or ask questions?",
    ],
  },
  {
    id: "policyReview",
    name: "Policy Review",
    short: "Policy Review",
    blurb: "Keeping policies current, not just written once.",
    recommendation:
      "Put a yearly policy review on the calendar, tie updates to current state law and best practice, and involve staff and families in the process.",
    questions: [
      "Are your safeguarding policies formally reviewed at least once a year?",
      "Are updates informed by current state laws and safeguarding best practices?",
      "Are staff, and where appropriate parents or youth, involved in the review?",
    ],
  },
  {
    id: "screening",
    name: "Screening & Background Checks",
    short: "Screening",
    blurb: "Vetting the adults who will have access to youth.",
    recommendation:
      "Require background checks for every adult with youth contact, repeat them periodically, and follow up on references.",
    questions: [
      "Are criminal background checks required for all staff and volunteers with youth contact?",
      "Are background checks repeated periodically, not only at the time of hire?",
      "Do you check references and prior employment history for red flags?",
    ],
  },
  {
    id: "stateLaws",
    name: "State Laws",
    short: "State Laws",
    blurb: "Knowing and sharing mandated-reporter obligations.",
    recommendation:
      "Document your state's mandated-reporter requirements, distribute them to every adult, and train staff on how and when to report.",
    questions: [
      "Have you identified and documented your state's mandated-reporter requirements?",
      "Have mandated-reporter guidelines been distributed to all staff and volunteers?",
      "Do staff receive training on how and when to report to authorities?",
    ],
  },
  {
    id: "visitorSignIn",
    name: "Visitor Sign-in",
    short: "Visitor Sign-in",
    blurb: "Controlling who can access youth spaces.",
    gateId: "visitors",
    recommendation:
      "Require every visitor to sign in and be identified, and keep unsupervised access to youth areas restricted.",
    questions: [
      "Does your facility require all visitors to sign in and be identified?",
      "Are visitors restricted from unsupervised access to youth areas?",
      "Is there a process for verifying identity when someone is picking up a child?",
    ],
  },
  {
    id: "volunteerProcedures",
    name: "Volunteer Procedures",
    short: "Volunteers",
    blurb: "Coordination and oversight of your volunteer corps.",
    gateId: "volunteers",
    recommendation:
      "Designate a volunteer coordinator, pair new volunteers with experienced staff before independent contact, and put role boundaries in writing.",
    questions: [
      "Is there a designated staff member responsible for volunteer coordination and oversight?",
      "Are new volunteers supervised or paired with experienced staff before working independently with youth?",
      "Are volunteer roles and boundaries clearly defined in writing?",
    ],
  },
  {
    id: "vulnerableYouths",
    name: "Vulnerable Youths",
    short: "Vulnerable Youths",
    blurb: "Extra protocols for youth with additional support needs.",
    gateId: "vulnerable",
    recommendation:
      "Build specific protocols for youth with disabilities or added support needs, and train staff on their elevated risks and communication needs.",
    questions: [
      "Does your organization have specific protocols for youth with disabilities or additional support needs?",
      "Are staff trained on the elevated risks and communication needs of vulnerable youth in your care?",
      "Do vulnerable youth have accommodations in place so they can safely report a concern?",
    ],
  },
  {
    id: "transportation",
    name: "Youth Transportation",
    short: "Transportation",
    blurb: "Rules for moving youth from one place to another.",
    gateId: "transport",
    recommendation:
      "Put a transportation policy in writing, require prior authorization for one-on-one rides, and background-check anyone who drives.",
    questions: [
      "Is there a written policy governing staff/volunteer transportation of youth?",
      "Is one-on-one transportation of a single youth by a single adult prohibited or does it require prior authorization?",
      "Are drivers specifically screened and background-checked for transportation duties?",
    ],
  },
];

/* ------------------------------------------------------------------ */
/*  SCORING HELPERS                                                     */
/* ------------------------------------------------------------------ */
export function scoreBand(score) {
  if (score < 40) return { label: "High Risk", color: "#C8443A" };
  if (score < 70) return { label: "Medium Risk", color: "#D9922E" };
  return { label: "Low Risk", color: "#3E8A5B" };
}

export function computeCategoryScores(catAnswers, riskAnswers) {
  const scores = {};
  CATEGORIES.forEach((cat) => {
    if (cat.gateId && riskAnswers[cat.gateId] === false) {
      scores[cat.id] = null; // N/A — whole category doesn't apply
      return;
    }
    const answers = catAnswers[cat.id] || [];
    if (answers.length === 0) {
      scores[cat.id] = null;
      return;
    }
    // Exclude individually-marked N/A and "I don't know" answers from the
    // average — neither is evidence of good or poor practice, so neither
    // should move the score in either direction.
    const applicable = answers.filter((a) => a !== NA && a !== UNKNOWN);
    if (applicable.length === 0) {
      scores[cat.id] = null; // every question in this category was N/A or unknown
      return;
    }
    scores[cat.id] = Math.round(applicable.reduce((a, b) => a + b, 0) / applicable.length);
  });
  return scores;
}

export function overallScore(catScores) {
  const vals = Object.values(catScores).filter((v) => v !== null && v !== undefined);
  if (vals.length === 0) return 0;
  return Math.round(vals.reduce((a, b) => a + b, 0) / vals.length);
}

export const uid = () =>
  `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;

/* ------------------------------------------------------------------ */
/*  CROSS-ORG BENCHMARK FALLBACK                                       */
/* ------------------------------------------------------------------ */
// Minimum number of real submitted assessments before the radar chart
// switches from this general estimate to your own accumulated data.
export const MIN_BENCHMARK_SAMPLE = 5;

// A general, order-of-magnitude estimate of where youth-serving
// organizations commonly land on each practice — not drawn from any single
// proprietary dataset. Used only as a placeholder comparison line until
// enough real assessments exist to show an honest cross-org average.
// Categories often cited as lagging (formal digital-communication policy,
// state-law distribution, legal/insurance readiness) are set lower;
// categories orgs commonly already have some version of (open reporting
// channels, background checks) are set higher.
export const DEFAULT_BENCHMARK = {
  abuseDefense: 45,
  abusePrevention: 60,
  childProtection: 65,
  digitalCommunication: 35,
  openCommunication: 70,
  parentPolicies: 50,
  policyReview: 45,
  screening: 70,
  stateLaws: 40,
  visitorSignIn: 60,
  volunteerProcedures: 50,
  vulnerableYouths: 45,
  transportation: 50,
};

/* ------------------------------------------------------------------ */
/*  SAMPLE REPORT (for the homepage "see an example" link)             */
/* ------------------------------------------------------------------ */
const SAMPLE_VALUES = {
  abuseDefense: 40,
  abusePrevention: 85,
  childProtection: 90,
  digitalCommunication: 30,
  openCommunication: 95,
  parentPolicies: 70,
  policyReview: 60,
  screening: 100,
  stateLaws: 20,
  visitorSignIn: 80,
  volunteerProcedures: 55,
  vulnerableYouths: 65,
  transportation: 45,
};

export function buildSampleRecord() {
  const categoryScores = {};
  CATEGORIES.forEach((c) => {
    categoryScores[c.id] = SAMPLE_VALUES[c.id] ?? 50;
  });
  return {
    id: "sample",
    orgCode: "SAMPLE",
    orgName: "Sample Youth Organization",
    staffName: "Example Report",
    staffRole: "",
    date: Date.now(),
    categoryScores,
    overallScore: overallScore(categoryScores),
    isSample: true,
  };
}

/* ------------------------------------------------------------------ */
/*  STAFF INSTRUCTIONS (shown on the home screen before starting)      */
/* ------------------------------------------------------------------ */
export const STAFF_INSTRUCTIONS = [
  "You'll need your organization's access code. Your Lighthouse consultant or your organization's leadership can give you this — it's not something you set up yourself.",
  "This covers 13 areas of child safeguarding practice, with a few quick questions in each. Plan for about 10–15 minutes.",
  "Answer based on what your organization actually does today, not what you think should be true or what's aspirational.",
  "If a question genuinely doesn't apply to you or your role, choose N/A rather than guessing. That keeps the score accurate instead of penalizing something that was never relevant.",
  "Your name and role are visible to your organization's leadership alongside your answers — this isn't anonymous, but it also isn't a performance review. It's meant to build an honest, complete picture of where your organization stands.",
  "You'll see your own results immediately after submitting, including what's working well and what needs attention.",
];
