import heroAmara from "../assets/img/hero-amara.webp";
import featureInvoicing from "../assets/img/feature-invoicing.webp";
import whoRohan from "../assets/img/who-rohan.webp";
import whoIsla from "../assets/img/who-isla.webp";
import whoMei from "../assets/img/who-mei.webp";
import securityCard from "../assets/img/security-card.webp";
import storyTom from "../assets/img/story-tom.webp";
import journalReceipts from "../assets/img/journal-receipts.webp";
import journalHouse from "../assets/img/journal-house.webp";
import journalKofi from "../assets/img/journal-kofi.webp";
import ctaStudio from "../assets/img/cta-studio.webp";
import avHero1 from "../assets/img/avatar-hero-1.webp";
import avHero2 from "../assets/img/avatar-hero-2.webp";
import avHero3 from "../assets/img/avatar-hero-3.webp";
import avHero4 from "../assets/img/avatar-hero-4.webp";
import avSt1 from "../assets/img/avatar-statement-1.webp";
import avSt2 from "../assets/img/avatar-statement-2.webp";
import avSt3 from "../assets/img/avatar-statement-3.webp";
import avKofi from "../assets/img/avatar-kofi.webp";
import avRohan from "../assets/img/avatar-rohan.webp";

export const img = {
  heroAmara,
  featureInvoicing,
  whoRohan,
  whoIsla,
  whoMei,
  securityCard,
  storyTom,
  journalReceipts,
  journalHouse,
  journalKofi,
  ctaStudio,
  avKofi,
  avRohan,
  heroAvatars: [avHero1, avHero2, avHero3, avHero4],
  statementAvatars: [avSt1, avSt2, avSt3],
};

export const mainNav = [
  { label: "Business account", to: "/business-account" },
  { label: "Invoicing", to: "/invoicing" },
  { label: "Tax pots", to: "/tax-pots" },
  { label: "Pricing", to: "/pricing" },
  { label: "Journal", to: "/journal" },
];

export const footerColumns = [
  {
    title: "Product",
    links: [
      { label: "Business account", to: "/business-account" },
      { label: "Invoicing", to: "/invoicing" },
      { label: "Tax pots", to: "/tax-pots" },
      { label: "Tap to Pay", to: "/tap-to-pay" },
      { label: "Pricing", to: "/pricing" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Halden", to: "/about" },
      { label: "Careers", to: "/careers" },
      { label: "Press", to: "/press" },
      { label: "Security", to: "/security" },
      { label: "Contact", to: "/contact" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Journal", to: "/journal" },
      { label: "Help centre", to: "/help" },
      { label: "Day-rate calculator", to: "/day-rate-calculator" },
      { label: "Self Assessment checklist", to: "/journal/self-assessment-2027-deadline-checklist" },
      { label: "Switch your account", to: "/switch" },
    ],
  },
];

export const legalLinks = [
  { label: "Privacy", to: "/legal/privacy" },
  { label: "Terms", to: "/legal/terms" },
  { label: "Cookies", to: "/legal/cookies" },
];

export const people = [
  { name: "Amara Okafor", role: "Illustrator · Hackney", quote: "Tax pots mean January is just another month now.", img: heroAmara },
  { name: "Rohan Mehta", role: "Photographer · Islington", quote: "Clients pay straight from the invoice link — usually the same day.", img: whoRohan },
  { name: "Isla Mackenzie", role: "Web developer · Grand Union Canal", quote: "I run the whole business from the boat, and from my phone.", img: whoIsla },
  { name: "Mei Lin", role: "Florist · Bristol", quote: "Tap to Pay replaced my card machine and its monthly fee.", img: whoMei },
  { name: "Tom Hardcastle", role: "Joiner · Sheffield", quote: "Receipts file themselves while I’m still in the workshop.", img: storyTom },
  { name: "Kofi Adeyemi", role: "Motion designer · Manchester", quote: "Got paid for my first invoice before my tram stop.", img: journalKofi },
];

export const faqs = [
  {
    q: "Can I open a business account as a sole trader?",
    a: "Yes. Halden is built for UK sole traders and limited companies. You need to be 18+, live in the UK and have a UK mobile — no Companies House registration needed for sole traders.",
  },
  {
    q: "How long does it take to open a Halden account?",
    a: "Most people are approved in about 10 minutes. Verify your ID with a passport or driving licence and a quick selfie, and your virtual card is ready straight away.",
  },
  {
    q: "Is my money protected with Halden?",
    a: "Your balance is held with Thamesbridge Bank plc and protected by the Financial Services Compensation Scheme up to £85,000 per person.",
  },
  {
    q: "How do tax pots work for Self Assessment?",
    a: "Pick a percentage and Halden moves it into a ring-fenced pot every time you’re paid. In January you get a pre-filled summary for your accountant — or to file yourself.",
  },
  {
    q: "Can I take card payments without a card reader?",
    a: "Yes. Tap to Pay turns your iPhone or Android into a contactless terminal at 1.2% per sale on Pro, with money landing the next working day.",
  },
  {
    q: "Can I switch from my current business bank?",
    a: "Move your balance and Direct Debits in a few taps with the Current Account Switch Service. It takes 7 working days and your old account is closed for you.",
  },
];

export const extraFaqs = [
  {
    q: "Are there any fees on the Solo plan?",
    a: "Solo has no monthly fee. UK transfers in and out are free, card spending abroad is charged at the Mastercard rate with no markup, and cash withdrawals are free up to £200 a month.",
  },
  {
    q: "Can I connect Halden to my accounting software?",
    a: "Company plans sync with Xero, FreeAgent and QuickBooks. On Solo and Pro you can export a CSV or a tidy PDF summary for your accountant at any time.",
  },
  {
    q: "What happens if I lose my card?",
    a: "Freeze it instantly in the app. If it doesn’t turn up, order a replacement in two taps — your virtual card keeps working in Apple Pay and Google Pay in the meantime.",
  },
  {
    q: "Do you offer overdrafts or loans?",
    a: "Not yet. We’re focused on making the everyday money side of freelancing effortless. Join the waitlist in the app to hear when credit products launch.",
  },
];

export type Plan = {
  id: "solo" | "pro" | "company";
  name: string;
  blurb: string;
  monthly: number;
  includes: string[];
  cta: string;
  highlight?: boolean;
};

export const plans: Plan[] = [
  {
    id: "solo",
    name: "Solo",
    blurb: "For new freelancers and side hustles",
    monthly: 0,
    includes: ["Business account & debit card", "Unlimited invoices with reminders", "1 tax pot with auto-save"],
    cta: "Open Solo",
  },
  {
    id: "pro",
    name: "Pro",
    blurb: "For full-time sole traders",
    monthly: 9,
    includes: ["Everything in Solo, plus receipt capture", "Unlimited tax & VAT pots", "Tap to Pay at 1.2% per sale"],
    cta: "Start 30 days free",
    highlight: true,
  },
  {
    id: "company",
    name: "Company",
    blurb: "For limited companies with a small team",
    monthly: 24,
    includes: ["Up to 5 cards with spend limits", "Xero, FreeAgent & QuickBooks sync", "Payroll & dividends helper"],
    cta: "Choose Company",
  },
];

export const planComparison: Array<{ feature: string; solo: string | boolean; pro: string | boolean; company: string | boolean }> = [
  { feature: "UK business account & sort code", solo: true, pro: true, company: true },
  { feature: "Physical & virtual debit cards", solo: "1", pro: "1", company: "Up to 5" },
  { feature: "Invoices with payment links", solo: "Unlimited", pro: "Unlimited", company: "Unlimited" },
  { feature: "Automatic invoice reminders", solo: true, pro: true, company: true },
  { feature: "Tax pots", solo: "1", pro: "Unlimited", company: "Unlimited" },
  { feature: "VAT pot", solo: true, pro: true, company: true },
  { feature: "Receipt capture & matching", solo: false, pro: true, company: true },
  { feature: "Tap to Pay on iPhone & Android", solo: "1.9%", pro: "1.2%", company: "1.2%" },
  { feature: "Accounting software sync", solo: false, pro: false, company: true },
  { feature: "Payroll & dividends helper", solo: false, pro: false, company: true },
  { feature: "UK support, 7 days a week", solo: true, pro: true, company: "Priority" },
];

export type Article = {
  slug: string;
  tag: string;
  title: string;
  minutes: number;
  date: string;
  img: string;
  excerpt: string;
  body: Array<{ h?: string; p?: string; list?: string[] }>;
};

export const articles: Article[] = [
  {
    slug: "self-assessment-2027-deadline-checklist",
    tag: "Tax",
    title: "Self Assessment 2027: a sole trader’s deadline checklist",
    minutes: 6,
    date: "28 Nov 2026",
    img: journalReceipts,
    excerpt: "Every date, form and number you need before 31 January — in the order you actually need them.",
    body: [
      { p: "Self Assessment doesn’t have to be a January sprint. If you know which dates matter and what each one asks of you, the whole thing breaks down into a handful of calm afternoons spread across the year." },
      { h: "The dates that matter", list: ["5 October — register for Self Assessment if this is your first year trading.", "31 October — paper return deadline (almost nobody files on paper any more).", "31 December — file online by now if you want HMRC to collect tax through your PAYE code.", "31 January — online return deadline and balancing payment due.", "31 July — second payment on account due."] },
      { h: "What to gather first", p: "Pull together your income records, allowable expenses, any pension contributions and student loan details. If you bank with Halden, the tax summary in the app does most of this for you — every invoice and receipt is already categorised." },
      { h: "Payments on account, explained", p: "If your bill is over £1,000, HMRC asks you to pay half of next year’s estimated bill upfront in January and the other half in July. It catches a lot of first-year freelancers out — a tax pot set to 25–30% usually covers it." },
      { h: "File early, pay on time", p: "You can file as early as 6 April. Filing early doesn’t mean paying early — it just means you know the number, and can plan for it." },
    ],
  },
  {
    slug: "self-employed-mortgage-uk",
    tag: "Money",
    title: "How to get a mortgage when you’re self-employed in the UK",
    minutes: 8,
    date: "19 Nov 2026",
    img: journalHouse,
    excerpt: "Lenders want to see two years of numbers. Here’s how to make yours look as strong as they really are.",
    body: [
      { p: "Being self-employed doesn’t stop you getting a mortgage — but it does change what lenders want to see. The good news: most of it is paperwork you already have." },
      { h: "What lenders ask for", list: ["Two years of SA302s and tax year overviews from HMRC.", "Three to six months of business and personal bank statements.", "A deposit of at least 10% — 15% opens up better rates.", "For limited companies, two years of accounts and dividend records."] },
      { h: "Make your income easy to read", p: "Clean, separate business banking makes underwriters’ lives easier. Mixed personal and business spending raises questions; a Halden export with categorised transactions answers them before they’re asked." },
      { h: "Use a whole-of-market broker", p: "Some lenders average your last two years, others use the latest year only. A broker who works with self-employed clients will know which lender suits your numbers." },
    ],
  },
  {
    slug: "day-rates-uk-freelance-designers-2027",
    tag: "Pricing",
    title: "What to charge: day rates for UK freelance designers in 2027",
    minutes: 5,
    date: "4 Nov 2026",
    img: journalKofi,
    excerpt: "Benchmarks by discipline and experience — plus a simple formula to sanity-check your own rate.",
    body: [
      { p: "We looked at anonymised invoice data from 14,000 Halden members in design roles to see what UK freelancers actually charged in 2026." },
      { h: "Typical day rates", list: ["Junior (0–2 years): £180–£260", "Mid-level (3–5 years): £280–£400", "Senior (6+ years): £420–£600", "Specialist motion, 3D or product design: £500–£750"] },
      { h: "A formula that works", p: "Start with the salary you want, add 30% for tax, pension and holidays, add your yearly business costs, then divide by the number of days you’ll realistically bill — usually 160–190, not 260." },
      { h: "Try the calculator", p: "Our free day-rate calculator does the maths for you, including weeks off and non-billable admin time." },
    ],
  },
];

export type ProductPage = {
  slug: string;
  eyebrow: string;
  title: string;
  accent: string;
  intro: string;
  img: string;
  imgAlt: string;
  stats: Array<{ value: string; label: string }>;
  features: Array<{ title: string; body: string; icon: string }>;
  steps: Array<{ title: string; body: string }>;
};

export const productPages: Record<string, ProductPage> = {
  "business-account": {
    slug: "business-account",
    eyebrow: "Business account",
    title: "A UK business account that does the admin",
    accent: "for you.",
    intro: "Sort code and account number in 10 minutes, a debit card that works in Apple Pay and Google Pay straight away, and every transaction tidied up for your accountant.",
    img: featureInvoicing,
    imgAlt: "Freelancer checking invoices on her phone at a home desk",
    stats: [
      { value: "10 min", label: "average time to open an account" },
      { value: "£0", label: "monthly fee on the Solo plan" },
      { value: "£85,000", label: "FSCS protection per person" },
    ],
    features: [
      { title: "Instant UK sort code", body: "Get paid by clients the same day you sign up, with Faster Payments in and out.", icon: "bank" },
      { title: "Cards that work everywhere", body: "Physical and virtual Mastercard debit cards with no markup on spending abroad.", icon: "card" },
      { title: "Auto-categorised spending", body: "Every transaction tagged for Self Assessment, with receipts matched automatically on Pro.", icon: "pie" },
      { title: "Accountant access", body: "Invite your accountant with read-only access, or export a clean summary in one tap.", icon: "users" },
    ],
    steps: [
      { title: "Download the app", body: "Available on iPhone and Android. Tell us a little about your business." },
      { title: "Verify your ID", body: "A passport or driving licence and a quick selfie — no branch visits." },
      { title: "Start getting paid", body: "Your sort code and virtual card are ready the moment you’re approved." },
    ],
  },
  invoicing: {
    slug: "invoicing",
    eyebrow: "Invoicing",
    title: "Send invoices that",
    accent: "chase themselves.",
    intro: "Create a branded invoice in 30 seconds, add a payment link and let Halden send polite reminders until it’s paid. Every payment is matched to its invoice automatically.",
    img: featureInvoicing,
    imgAlt: "Freelancer reviewing a sent invoice on her phone",
    stats: [
      { value: "9 days", label: "faster average payment with auto-reminders" },
      { value: "87%", label: "of Halden invoices paid on or before the due date" },
      { value: "30 sec", label: "to create and send a branded invoice" },
    ],
    features: [
      { title: "Auto-reminders", body: "Polite nudges at 3, 7 and 14 days overdue — you choose the tone.", icon: "clock" },
      { title: "Pay by card or Apple Pay", body: "Clients pay by card, Apple Pay, Google Pay or bank transfer from one link.", icon: "card" },
      { title: "Matched to your books", body: "Payments reconcile against invoices the second they land.", icon: "receipt" },
      { title: "Your brand, not ours", body: "Add your logo, colours and payment terms once and reuse them forever.", icon: "sparkle" },
    ],
    steps: [
      { title: "Add a client", body: "Save their details once — we’ll remember VAT numbers and terms." },
      { title: "Send the invoice", body: "By email or WhatsApp, with a secure payment link attached." },
      { title: "Get paid", body: "Money lands in your Halden account and the invoice marks itself paid." },
    ],
  },
  "tax-pots": {
    slug: "tax-pots",
    eyebrow: "Tax pots",
    title: "Set aside tax automatically,",
    accent: "every time you get paid.",
    intro: "Tell Halden your rate once. From then on, a slice of every payment moves into a ring-fenced tax pot — so 31 January stops being scary.",
    img: journalReceipts,
    imgAlt: "Receipts, a calculator and a coffee on a wooden desk",
    stats: [
      { value: "20%", label: "default rate for Income Tax & NI — change it any time" },
      { value: "31 Jan", label: "Self Assessment reminders and a pre-filled summary" },
      { value: "£0", label: "extra for a separate VAT pot on any plan" },
    ],
    features: [
      { title: "Set your rate once", body: "Choose a flat percentage or let Halden estimate it from your income so far.", icon: "pie" },
      { title: "Ring-fenced by default", body: "Tax pot money can’t be spent by card, so it’s there when HMRC asks.", icon: "lock" },
      { title: "VAT pots included", body: "VAT-registered? A second pot sets aside VAT from every invoice automatically.", icon: "coins" },
      { title: "Deadline reminders", body: "We’ll remind you before every Self Assessment and VAT deadline.", icon: "calendar" },
    ],
    steps: [
      { title: "Pick a percentage", body: "Start at 20% or use our estimate based on your expected profit." },
      { title: "Get paid as normal", body: "Each payment is split the moment it lands in your account." },
      { title: "Pay HMRC from the pot", body: "When the bill arrives, pay it straight from your tax pot in two taps." },
    ],
  },
  "tap-to-pay": {
    slug: "tap-to-pay",
    eyebrow: "Tap to Pay",
    title: "Take card payments with",
    accent: "just your phone.",
    intro: "Turn your iPhone or Android into a contactless terminal. No card reader, no monthly rental — just tap, get paid and see the money land the next working day.",
    img: whoMei,
    imgAlt: "Florist arranging flowers in her Bristol shop",
    stats: [
      { value: "1.2%", label: "per sale on Pro and Company plans" },
      { value: "£0", label: "hardware or monthly rental" },
      { value: "Next day", label: "payouts into your Halden account" },
    ],
    features: [
      { title: "No hardware", body: "Works on iPhone XS or newer and NFC-enabled Android phones.", icon: "mobile" },
      { title: "Every contactless method", body: "Accept contactless cards, Apple Pay, Google Pay and smartwatches.", icon: "card" },
      { title: "Receipts by text or email", body: "Send a branded receipt instantly — no paper roll required.", icon: "receipt" },
      { title: "Secure by design", body: "Card data is encrypted on device and never stored on your phone.", icon: "shield" },
    ],
    steps: [
      { title: "Switch on Tap to Pay", body: "One toggle in the Halden app — no separate account to open." },
      { title: "Enter the amount", body: "Add a note if you like, then hand your phone to the customer." },
      { title: "Tap and done", body: "The customer taps their card or phone and you’re paid." },
    ],
  },
  switch: {
    slug: "switch",
    eyebrow: "Switch your account",
    title: "Switch to Halden in",
    accent: "seven working days.",
    intro: "Move your balance, Direct Debits and standing orders with the Current Account Switch Service. We do the paperwork and close your old account for you.",
    img: whoIsla,
    imgAlt: "Web developer working on her laptop aboard a canal boat",
    stats: [
      { value: "7 days", label: "guaranteed switch with CASS" },
      { value: "100%", label: "of Direct Debits moved for you" },
      { value: "36 months", label: "of payment redirection from your old account" },
    ],
    features: [
      { title: "Guaranteed by CASS", body: "Covered by the Current Account Switch Guarantee — if anything goes wrong, you’re refunded.", icon: "shield" },
      { title: "Pick your switch date", body: "Choose a quiet day; everything moves overnight.", icon: "calendar" },
      { title: "Clients keep paying", body: "Payments to your old account are redirected automatically for three years.", icon: "bank" },
      { title: "Humans on hand", body: "Our Manchester team checks every switch and keeps you posted.", icon: "headset" },
    ],
    steps: [
      { title: "Open your Halden account", body: "Takes about 10 minutes from your phone." },
      { title: "Start the switch", body: "Tell us your old account details and choose a date." },
      { title: "That’s it", body: "Your balance and payments arrive on the switch date." },
    ],
  },
};

export const jobs = [
  { title: "Senior iOS Engineer", team: "Engineering", place: "Manchester or remote (UK)" },
  { title: "Product Designer, Invoicing", team: "Design", place: "London · Hybrid" },
  { title: "Financial Crime Analyst", team: "Risk", place: "Manchester · Hybrid" },
  { title: "Member Support Specialist", team: "Support", place: "Manchester · On-site" },
  { title: "Content Lead, Journal", team: "Marketing", place: "Remote (UK)" },
];

export const pressItems = [
  { outlet: "The Solo Review", date: "Nov 2026", title: "Halden passes 200,000 members as freelancers ditch high-street banks" },
  { outlet: "LEDGERLINE", date: "Sep 2026", title: "Tax pots could end the January panic for the UK’s 4.2m self-employed" },
  { outlet: "margin.", date: "Jun 2026", title: "The quiet fintech building for illustrators, joiners and florists" },
  { outlet: "Northern Daily", date: "Mar 2026", title: "Manchester support team keeps Halden’s replies under four minutes" },
];
