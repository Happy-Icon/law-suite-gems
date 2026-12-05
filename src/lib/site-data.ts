export const FIRM = {
  name: "C & E Law LLP Advocates",
  shortName: "C & E Law LLP",
  tagline: "Trusted coastal Kenya advocates delivering practical, thorough representation in conveyancing, litigation, family, immigration, compliance, and advisory law.",
  location: "5597-80401, Diani Beach, Kenya",
  county: "Kwale County, Kenya",
  email: "info@celawllp.com",
  officePhone: "+254 757 199 141",
  cynthiaPhone: "+254 708 512 408",
  ezraPhone: "+254 704 285 692",
  hours: {
    weekdays: "Monday – Friday: 8:00 AM – 5:00 PM (EAT)",
    saturday: "Saturday: Closed",
    sunday: "Sunday: Closed",
  },
  pmsUrl: (import.meta.env["VITE_PMS_URL"] || "https://app.celawllp.com").replace(/\/+$/, ""),
  siteUrl: "https://celawllp.com",
} as const;

export interface PracticeAreaItem {
  key: "land" | "litigation" | "family" | "immigration" | "compliance" | "advisory";
  title: string;
  shortDesc: string;
  fullDesc: string;
  highlights: string[];
}

export const PRACTICE_AREAS: PracticeAreaItem[] = [
  {
    key: "land",
    title: "Conveyancing & Land",
    shortDesc: "End-to-end property acquisition, due diligence, leases, charges, subdivisions, and title transfers across Kenya.",
    fullDesc:
      "We provide comprehensive conveyancing services for buying, selling, leasing, subdividing, and transferring residential, commercial, and beachfront property across Kwale, Mombasa, and nationwide—ensuring every transaction is thoroughly searched, properly documented, and registered without avoidable risk.",
    highlights: [
      "Official Land Registry searches & boundary verification",
      "Sale agreements, stakeholder escrow & completion",
      "Land Control Board consent, stamp duty & transfer registration",
      "Commercial leases, charges, discharges & succession transmissions",
    ],
  },
  {
    key: "litigation",
    title: "Litigation & Dispute Resolution",
    shortDesc: "Strategic advocacy before the Environment and Land Court, High Court, Magistrates' Courts, and tribunals.",
    fullDesc:
      "We represent individuals, landowners, and enterprises in civil, commercial, and land disputes before Kenyan courts and statutory tribunals—combining rigorous preparation with pragmatic dispute resolution to protect your rights and commercial interests.",
    highlights: [
      "Environment & Land Court (ELC) property disputes",
      "Commercial, contract & debt recovery litigation",
      "Urgent injunctions, judicial review & tribunal representation",
      "Mediation and negotiated settlements",
    ],
  },
  {
    key: "family",
    title: "Family & Succession Law",
    shortDesc: "Compassionate, confidential counsel for probate, estate administration, custody, and matrimonial matters.",
    fullDesc:
      "We offer practical and sensitive representation in family and estate matters—helping Kenyan and diaspora families navigate succession, wills, grants of probate and letters of administration, divorce, maintenance, and child custody with dignity and clarity.",
    highlights: [
      "Wills, trusts & estate planning",
      "Probate & Letters of Administration (Succession Causes)",
      "Matrimonial property, divorce & custody proceedings",
      "Cross-border & diaspora estate administration",
    ],
  },
  {
    key: "immigration",
    title: "Immigration & Residency",
    shortDesc: "Work permits, investor visas, permanent residency, and Kenyan citizenship compliance for international clients.",
    fullDesc:
      "We guide expatriates, hospitality investors, retirees, and international organizations through Kenyan immigration processes—handling permit applications, renewals, dependant passes, and compliance with the Directorate of Immigration Services.",
    highlights: [
      "Class G (Investor) & Class D (Employment) work permits",
      "Class K (Ordinary Resident) permits & permanent residency",
      "Special passes, dependant passes & citizenship applications",
      "Employer immigration compliance & renewals",
    ],
  },
  {
    key: "compliance",
    title: "Government Regulatory Compliance",
    shortDesc: "Licensing, statutory filings, environmental & county permits, and regulatory risk management.",
    fullDesc:
      "We help businesses, developers, and hospitality operators navigate Kenyan national and county regulatory frameworks—securing licenses, ensuring statutory compliance, and mitigating administrative and enforcement risks.",
    highlights: [
      "County business, tourism & hospitality licensing",
      "NEMA, NCA & coastal development regulatory clearances",
      "Data Protection Act (2019) & statutory compliance reviews",
      "Regulatory correspondence and administrative appeals",
    ],
  },
  {
    key: "advisory",
    title: "Corporate & Legal Advisory",
    shortDesc: "Tailored legal opinions, commercial contracts, company formation, and ongoing legal retainers.",
    fullDesc:
      "We provide clear, commercially grounded legal advice to founders, investors, NGOs, and established enterprises—drafting contracts, structuring Kenyan entities, conducting legal due diligence, and acting as trusted external legal counsel.",
    highlights: [
      "Company incorporation, shareholder & joint venture agreements",
      "Commercial contracts, NDAs & service level agreements",
      "Legal due diligence & formal written legal opinions",
      "Retained external legal counsel for growing businesses",
    ],
  },
];

export const TIME_SLOTS = [
  "09:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "02:00 PM",
  "03:00 PM",
  "04:00 PM",
] as const;

export interface PublicAttorney {
  id: string;
  slug: string;
  full_name: string;
  role_title: string;
  short_bio: string;
  full_bio: string;
  specializations: string[];
  education: string[];
  admissions: string[];
  email: string;
  phone: string | null;
  photo_path: string | null;
  cv_path: string | null;
  display_order: number;
}

export interface PublicPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content_md: string;
  category: string;
  cover_image_path: string | null;
  published_at: string | null;
  author_name: string | null;
}

export const FALLBACK_ATTORNEYS: PublicAttorney[] = [
  {
    id: "fallback-ezra",
    slug: "ezra-nyariki",
    full_name: "Ezra Nyariki",
    role_title: "Managing Partner",
    short_bio: "Advocate of the High Court of Kenya specializing in Conveyancing, Land Transactions, and Commercial Litigation.",
    full_bio:
      "Ezra Nyariki is a Managing Partner at C & E Law LLP Advocates in Diani Beach, Kenya. He advises individual investors, hospitality enterprises, and corporate clients on coastal real estate conveyancing, land title regularization, dispute resolution, and regulatory compliance.",
    specializations: ["Conveyancing & Real Estate", "Commercial & Civil Litigation", "Corporate Advisory"],
    education: ["LL.B (Hons) — University of Nairobi", "Postgraduate Diploma in Law — Kenya School of Law"],
    admissions: ["Advocate of the High Court of Kenya", "Member, Law Society of Kenya"],
    email: "ezra@celawllp.com",
    phone: "+254 704 285 692",
    photo_path: "/images/ezra-nyariki.jpg",
    cv_path: null,
    display_order: 1,
  },
  {
    id: "fallback-cynthia",
    slug: "cynthia-wambua",
    full_name: "Cynthia Wambua",
    role_title: "Partner",
    short_bio: "Advocate of the High Court of Kenya focusing on Conveyancing, Family Law, Immigration, and Regulatory Compliance.",
    full_bio:
      "Cynthia Wambua is a Partner at C & E Law LLP Advocates. She guides local and international clients through property acquisitions in Kwale and Mombasa Counties, family & succession matters, work permits and residency applications, and statutory compliance.",
    specializations: [
      "Conveyancing & Land Law",
      "Family & Succession Law",
      "Immigration & Work Permits",
      "Government Regulatory Compliance",
    ],
    education: ["LL.B (Hons)", "Postgraduate Diploma in Law — Kenya School of Law"],
    admissions: ["Advocate of the High Court of Kenya", "Member, Law Society of Kenya"],
    email: "cynthia@celawllp.com",
    phone: "+254 708 512 408",
    photo_path: "/images/cynthia-wambua.jpg",
    cv_path: null,
    display_order: 2,
  },
];

export const FALLBACK_POSTS: PublicPost[] = [
  {
    id: "fallback-post-1",
    slug: "due-diligence-buying-land-diani-kwale",
    title: "Essential Due Diligence Steps When Buying Land in Diani & Kwale County",
    excerpt:
      "A practical checklist covering official land searches, Land Control Board consent, survey verification, and stamp duty before signing a sale agreement.",
    content_md: `## 1. Conduct an Official Land Search\nAlways verify ownership, acreage, encumbrances, and caveats at the Kwale Land Registry before paying any deposit.\n\n## 2. Verify Physical Boundaries & Survey Maps\nEngage a licensed surveyor to confirm physical beacons and verify that ground measurements match the Registry Index Map (RIM).\n\n## 3. Confirm Land Control Board & County Clearances\nObtain Land Control Board consent where applicable, together with land rates and rent clearance certificates.\n\n## 4. Engage an Advocate Through Completion\nYour advocate drafts the Sale Agreement, safeguards stakeholder deposits, oversees government valuation and stamp duty assessment, and registers the transfer in your name.`,
    category: "Conveyancing",
    cover_image_path: null,
    published_at: "2026-11-15T09:00:00Z",
    author_name: "Ezra Nyariki",
  },
  {
    id: "fallback-post-2",
    slug: "kenya-work-permits-residency-investors",
    title: "Navigating Kenyan Work Permits & Residency for Foreign Investors",
    excerpt:
      "Understanding Class G investor permits, Class D employment permits, and compliance timelines with the Directorate of Immigration Services.",
    content_md: `## Key Permit Classes for Coastal Investors\nForeign nationals investing in hospitality, real estate development, or consultancy along Kenya's South Coast commonly apply under **Class G** (specific trade, business, or consultancy) or **Class D** (employment).\n\n## Preparing a Complete Application\nAlign company incorporation, KRA PIN, proof of capital, and sector clearances before filing with the Directorate of Immigration Services to avoid avoidable processing delays.`,
    category: "Immigration",
    cover_image_path: null,
    published_at: "2026-11-28T09:00:00Z",
    author_name: "Cynthia Wambua",
  },
];
