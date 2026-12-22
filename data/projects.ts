export type ProjectFilterCategory =
  | "All"
  | "Full-Stack"
  | "CRM & SaaS"
  | "Commerce";

export interface CaseStudyMetric {
  label: string;
  value: string;
}

export interface ArchitectureStep {
  code: string;
  title: string;
  detail: string;
}

export interface ProjectRecord {
  slug: string;
  plate: string; // "01" through "07"
  featured: boolean;
  title: string;
  shortTagline: string;
  category: string;
  filterGroups: Exclude<ProjectFilterCategory, "All">[];
  year: string;
  role: string;
  liveUrl?: string;
  liveLabel?: string;
  stack: string[];
  summary: string;
  overview: string;
  challenge: string;
  solution: string;
  highlights: string[];
  outcomes: string[];
  architecture: ArchitectureStep[];
  deployment: {
    hosting: string;
    dns: string;
    integrations: string;
  };
  metrics: CaseStudyMetric[];
  plateSpec: {
    eyebrow: string;
    lines: string[];
    status: string;
  };
}

export interface ProcessItem {
  layer: string;
  title: string;
  items: string[];
  note: string;
}

export interface JourneyEntry {
  period: string;
  badge: string;
  role: string;
  organization: string;
  location: string;
  summary: string;
  highlights: string[];
}

export interface SkillGroup {
  code: string;
  category: string;
  summary: string;
  skills: string[];
}

export const PROFILE = {
  fullName: "Md Dilshad Alam",
  wordmark: "DILSHAD.",
  role: "Full-Stack Developer (MERN & Next.js)",
  shortRole: "Full-Stack Developer · Patna",
  location: "Patna, Bihar, India",
  email: "dmd68699@gmail.com",
  github: "https://github.com/Dilshad1234-alam",
  linkedin: "https://www.linkedin.com/in/dilshad-alam",
  domain: "https://dilshadalam.com",
  availability: "Available for full-stack builds & engineering teams",
  education: {
    degree: "B.Tech in Computer Science Engineering",
    institution: "Maulana Azad College of Engineering & Technology (MACET)",
    location: "Patna, Bihar",
    period: "2021–2025",
    cgpa: "7.9 / 10",
  },
} as const;

export const PROJECT_FILTERS: ProjectFilterCategory[] = [
  "All",
  "Full-Stack",
  "CRM & SaaS",
  "Commerce",
];

export const ALL_PROJECTS: ProjectRecord[] = [
  {
    slug: "creators-kit",
    plate: "01",
    featured: true,
    title: "Creators Kit",
    shortTagline: "Creator-gear e-commerce with zero hardcoded catalog data.",
    category: "E-Commerce & Admin Platform",
    filterGroups: ["Full-Stack", "Commerce"],
    year: "2026",
    role: "Full-Stack Developer",
    liveUrl: "https://www.creatorskithub.com",
    liveLabel: "creatorskithub.com",
    stack: [
      "Next.js",
      "React",
      "Node.js",
      "Express",
      "MongoDB Atlas",
      "Razorpay",
      "Brevo",
    ],
    summary:
      "Creator-gear e-commerce platform with product bundles, live-sale marquee, admin dashboard (no hardcoded data), Google OAuth 2.0, Brevo 6-digit OTP verification, and Razorpay checkout. Deployed on Vercel with GoDaddy DNS.",
    overview:
      "Creators Kit is a full-stack commerce platform tailored for content creators buying lighting, audio, and desk setups in curated bundles. Built end-to-end so the store team controls every product, bundle discount, live-sale marquee announcement, and order state directly from a database-backed admin panel without ever touching code.",
    challenge:
      "Most early-stage storefronts hardcode hero banners, bundle pricing, or promotional strips, creating developer bottlenecks for every campaign. The platform also needed frictionless sign-in alongside verified email ownership and tamper-proof Razorpay payment confirmation.",
    solution:
      "Architected a Next.js storefront paired with an Express and MongoDB Atlas API where catalog items, curated bundles, and live-sale marquees are 100% CMS-driven. Implemented dual onboarding via Google OAuth 2.0 and Brevo 6-digit OTP verification, backed by server-verified Razorpay checkout signatures.",
    highlights: [
      "Dynamic product bundles with automatic bundle pricing and inventory-aware cart calculations.",
      "Live-sale marquee banner managed directly from the Admin Dashboard with zero hardcoded store copy.",
      "Dual authentication supporting Google OAuth 2.0 and transactional Brevo 6-digit email OTP verification.",
      "End-to-end Razorpay checkout with server-side order creation and cryptographic payment verification.",
      "Dedicated Admin Dashboard to manage products, categories, bundles, marquee promos, and customer orders.",
      "Production rollout on Vercel paired with GoDaddy custom domain DNS routing and SSL.",
    ],
    outcomes: [
      "Eliminated developer intervention for promotional marquee changes, bundle pricing, and product launches.",
      "Cut checkout drop-offs by pairing one-tap Google OAuth 2.0 with reliable 6-digit Brevo OTP email onboarding.",
      "Shipped live on creatorskithub.com with server-validated Razorpay signatures protecting every order record.",
    ],
    architecture: [
      {
        code: "AUTH-01",
        title: "Google OAuth 2.0 + Brevo 6-Digit OTP",
        detail:
          "Supports instant Google sign-in and custom email flows using short-lived, hashed 6-digit OTPs delivered over Brevo SMTP/API with rate limiting.",
      },
      {
        code: "CMS-02",
        title: "Zero-Hardcoded Storefront Engine",
        detail:
          "Products, creator gear bundles, pricing tiers, and the live-sale marquee hydrate from MongoDB Atlas collections edited through protected admin endpoints.",
      },
      {
        code: "PAY-03",
        title: "Verified Razorpay Checkout Pipeline",
        detail:
          "Server generates authoritative order totals from DB prices, creates Razorpay orders, and validates HMAC signatures before marking orders paid.",
      },
    ],
    deployment: {
      hosting: "Vercel (Next.js App & Node/Express API)",
      dns: "GoDaddy DNS (www.creatorskithub.com)",
      integrations: "MongoDB Atlas · Razorpay · Brevo · Google OAuth 2.0",
    },
    metrics: [
      { label: "Hardcoded Catalog Data", value: "0%" },
      { label: "Auth Verification", value: "OAuth + 6-Digit OTP" },
      { label: "Payment Gateway", value: "Razorpay Live" },
      { label: "DNS & Hosting", value: "Vercel + GoDaddy" },
    ],
    plateSpec: {
      eyebrow: "STOREFRONT + ADMIN ENGINE",
      lines: [
        "GET /api/catalog -> 100% DB-driven bundles & marquee",
        "POST /api/auth/otp -> Brevo 6-digit verification",
        "POST /api/checkout -> Razorpay HMAC verified",
      ],
      status: "LIVE · CREATORSKITHUB.COM",
    },
  },
  {
    slug: "zinmatt-support-crm",
    plate: "02",
    featured: true,
    title: "Zinmatt Support CRM",
    shortTagline:
      "Role-based internal CRM separating Team ops from HOD analytics.",
    category: "Internal Operations CRM",
    filterGroups: ["Full-Stack", "CRM & SaaS"],
    year: "2026",
    role: "Full-Stack Developer",
    liveUrl: "https://support.zinmatt.com",
    liveLabel: "support.zinmatt.com",
    stack: [
      "React",
      "Node.js",
      "Express",
      "MongoDB Atlas",
      "Vercel",
      "Cloudflare DNS",
    ],
    summary:
      "Role-based internal CRM with separate Team Member and HOD/Admin portals, repeat-student history, mobile/batch/date filters, daily progress analytics, and CORS-hardened Vercel backend.",
    overview:
      "Zinmatt Support CRM replaces scattered spreadsheets with a dedicated internal operations tool built for student support counselors and department heads. Team members log and track student interactions rapidly while HODs and Admins monitor daily resolution progress across batches in real time.",
    challenge:
      "Support counselors frequently spoke with repeat students without instant visibility into prior follow-ups, batch enrollment, or previous ticket outcomes. Meanwhile, leadership needed isolated HOD/Admin controls and clean daily metrics without exposing sensitive records across roles.",
    solution:
      "Engineered a strict role-based access system separating Team Member and HOD/Admin portals on a CORS-hardened Node.js/Express backend deployed on Vercel. Indexed MongoDB Atlas fields enable fast repeat-student lookup alongside composable mobile, batch, and date-range filters.",
    highlights: [
      "Separate Team Member and HOD/Admin portals enforced by role-based access control middleware.",
      "Automatic repeat-student history lookup so counselors immediately see prior touchpoints and context.",
      "Fast multi-facet filtering by student mobile number, batch identifier, and custom date ranges.",
      "Daily progress analytics view tracking counselor activity, pending follow-ups, and resolution throughput.",
      "CORS-hardened Express backend on Vercel allowing strictly whitelisted production origins.",
      "Subdomain routing and edge DNS management configured via Cloudflare DNS on support.zinmatt.com.",
    ],
    outcomes: [
      "Replaced manual spreadsheet tracking with unified repeat-student timelines visible on the first lookup.",
      "Gave HODs real-time daily team progress visibility without exposing admin controls to counselor accounts.",
      "Locked API endpoints behind explicit CORS allowlists and Cloudflare DNS routing on support.zinmatt.com.",
    ],
    architecture: [
      {
        code: "RBAC-01",
        title: "Dual-Portal Role Enforcement",
        detail:
          "Scoped JWT session claims isolate Team Member logging workflows from HOD/Admin oversight, team performance dashboards, and management routes.",
      },
      {
        code: "DATA-02",
        title: "Repeat-Student History & Indexed Filters",
        detail:
          "Compound MongoDB Atlas indexes on mobile number, batch, and createdAt keep repeat-student timeline lookups and date filtering snappy under load.",
      },
      {
        code: "SEC-03",
        title: "CORS-Hardened Vercel + Cloudflare Edge",
        detail:
          "Strict origin allowlists, preflight validation, and Cloudflare DNS routing protect internal student records between frontend and API.",
      },
    ],
    deployment: {
      hosting: "Vercel (React Client + Hardened Express API)",
      dns: "Cloudflare DNS (support.zinmatt.com)",
      integrations: "MongoDB Atlas · Role-Based Auth · Daily Analytics",
    },
    metrics: [
      { label: "Access Portals", value: "Team + HOD/Admin" },
      { label: "Query Filters", value: "Mobile · Batch · Date" },
      { label: "API Security", value: "CORS-Hardened" },
      { label: "Edge & DNS", value: "Vercel + Cloudflare" },
    ],
    plateSpec: {
      eyebrow: "DUAL-PORTAL RBAC CRM",
      lines: [
        "ROLE:TEAM -> Log ticket + repeat-student timeline",
        "ROLE:HOD  -> Daily progress analytics & batch filter",
        "EDGE      -> CORS allowlist + Cloudflare DNS",
      ],
      status: "LIVE · SUPPORT.ZINMATT.COM",
    },
  },
  {
    slug: "zinmatt-foundation",
    plate: "03",
    featured: true,
    title: "Zinmatt Foundation",
    shortTagline:
      "Non-profit platform with full CRUD CMS, donations & auto receipts.",
    category: "Non-Profit & Donation Platform",
    filterGroups: ["Full-Stack", "CRM & SaaS"],
    year: "2026",
    role: "Full-Stack Developer",
    liveUrl: "https://zinmatt.org",
    liveLabel: "zinmatt.org",
    stack: ["React", "Node.js", "MongoDB", "Razorpay", "Brevo", "Hostinger"],
    summary:
      "Non-profit web platform with full CRUD Admin CMS (Initiatives, Impact, Gallery, Inquiries), Razorpay donation checkout, automated non-blocking Brevo email receipts, and monthly CSV exports.",
    overview:
      "Zinmatt Foundation serves as the public digital home and donor management backbone for community initiatives. Designed so non-technical staff can publish new initiatives, impact stories, and gallery media while donors complete verified Razorpay contributions and receive instant automated email receipts.",
    challenge:
      "The foundation needed a trustworthy public site that doubled as an operational hub — allowing staff to update content across four domains, confirm online donations reliably without slow email calls blocking checkout responses, and export clean monthly accounting sheets.",
    solution:
      "Built a full-stack React, Node.js, and MongoDB platform featuring a modular CRUD Admin CMS (Initiatives, Impact, Gallery, Inquiries), integrated Razorpay donation checkout, non-blocking Brevo receipt dispatch, and one-click monthly CSV donation exports deployed on Hostinger.",
    highlights: [
      "Full CRUD Admin CMS governing Initiatives, Impact metrics/stories, Photo Gallery, and Contact Inquiries.",
      "Seamless Razorpay donation checkout supporting preset and custom contribution amounts.",
      "Automated, non-blocking Brevo transactional email receipts sent immediately after payment verification.",
      "Monthly CSV export generator giving the foundation finance-ready donation and donor logs.",
      "Clean, high-trust editorial layout optimized for mobile donors and low-bandwidth connections.",
      "Production hosting and domain management configured on Hostinger at zinmatt.org.",
    ],
    outcomes: [
      "Empowered foundation staff to publish initiatives, impact updates, and gallery photos with zero developer effort.",
      "Decoupled Brevo email receipt dispatch so donor confirmations stay fast and resilient under traffic spikes.",
      "Streamlined monthly donor reconciliation with one-click filtered CSV ledger exports.",
    ],
    architecture: [
      {
        code: "CMS-01",
        title: "4-Module Admin Content System",
        detail:
          "Unified authenticated CRUD workflows for Initiatives, Impact, Gallery, and Inquiries keep the public site fresh without code redeployments.",
      },
      {
        code: "MAIL-02",
        title: "Non-Blocking Brevo Receipt Dispatch",
        detail:
          "After verifying Razorpay payment signatures and persisting the donation record, email receipt delivery runs asynchronously so donors never wait on SMTP latency.",
      },
      {
        code: "OPS-03",
        title: "Monthly CSV Accounting Exports",
        detail:
          "Server-side date-window queries stream sanitized CSV reports of verified donations for transparent monthly bookkeeping.",
      },
    ],
    deployment: {
      hosting: "Hostinger Production Deployment",
      dns: "Hostinger DNS (zinmatt.org)",
      integrations: "MongoDB · Razorpay Donations · Brevo Receipts · CSV Export",
    },
    metrics: [
      { label: "CMS Modules", value: "4 Full CRUD" },
      { label: "Donation Receipts", value: "Async Brevo Mail" },
      { label: "Reporting", value: "Monthly CSV Export" },
      { label: "Hosting", value: "Hostinger Live" },
    ],
    plateSpec: {
      eyebrow: "CMS + DONATION LEDGER",
      lines: [
        "ADMIN CRUD -> Initiatives · Impact · Gallery · Inquiries",
        "RAZORPAY   -> Verified donation + async Brevo receipt",
        "EXPORT     -> Monthly accounting CSV stream",
      ],
      status: "LIVE · ZINMATT.ORG",
    },
  },
  {
    slug: "zinmatt-courses",
    plate: "04",
    featured: false,
    title: "Zinmatt Courses",
    shortTagline:
      "EdTech enrollment hub with Brevo OTP, Razorpay & bundle coupons.",
    category: "EdTech Commerce Platform",
    filterGroups: ["Full-Stack", "Commerce"],
    year: "2026",
    role: "Full-Stack Developer",
    liveUrl: "https://mahakumbh-courses.zinmatt.com",
    liveLabel: "mahakumbh-courses.zinmatt.com",
    stack: ["React", "Node.js", "MongoDB", "Brevo OTP", "Razorpay"],
    summary:
      "Brevo OTP registration, Razorpay checkout, and multi-course bundle coupon logic built for high-volume campaign enrollments.",
    overview:
      "Built for Zinmatt's flagship course campaigns, Zinmatt Courses streamlines student registration with Brevo email OTP verification, multi-course bundle discounts, coupon validation, and server-verified Razorpay checkout.",
    challenge:
      "Campaign launches drive concentrated traffic bursts where unverified signups, inconsistent coupon discounts, or failed payment callbacks can lose enrollments.",
    solution:
      "Implemented OTP-verified student onboarding via Brevo, server-side bundle coupon recalculation, and verified Razorpay payment confirmation so every enrollment matches authoritative pricing.",
    highlights: [
      "Brevo OTP registration verifying learner contact details before checkout.",
      "Razorpay checkout with authoritative server-side order pricing.",
      "Dynamic bundle coupon engine supporting multi-course promotional combinations.",
      "Mobile-first enrollment flow tuned for social-media campaign traffic.",
    ],
    outcomes: [
      "Reduced bogus campaign signups through 6-digit Brevo OTP verification.",
      "Automated promotional bundle discounts without manual order reconciliation.",
    ],
    architecture: [
      {
        code: "OTP-01",
        title: "Brevo Verification Gate",
        detail:
          "Short-lived email OTP tokens ensure valid learner email addresses prior to course enrollment.",
      },
      {
        code: "COUPON-02",
        title: "Server-Verified Bundle Pricing",
        detail:
          "All coupon codes and multi-course bundle discounts calculate server-side before creating Razorpay orders.",
      },
      {
        code: "PAY-03",
        title: "Enrollment Persistence",
        detail:
          "Signature-verified payments immediately bind purchased course bundles to the learner's account.",
      },
    ],
    deployment: {
      hosting: "Cloud Production Deployment",
      dns: "Subdomain DNS (mahakumbh-courses.zinmatt.com)",
      integrations: "Brevo OTP · Razorpay · Bundle Coupons",
    },
    metrics: [
      { label: "Onboarding", value: "Brevo Email OTP" },
      { label: "Checkout", value: "Razorpay Verified" },
      { label: "Promos", value: "Bundle Coupons" },
      { label: "Status", value: "Live Production" },
    ],
    plateSpec: {
      eyebrow: "EDTECH CHECKOUT FLOW",
      lines: [
        "STEP 01 -> Brevo OTP student verification",
        "STEP 02 -> Multi-course bundle coupon validation",
        "STEP 03 -> Razorpay verified enrollment",
      ],
      status: "LIVE · MAHAKUMBH-COURSES.ZINMATT.COM",
    },
  },
  {
    slug: "snitch-ecommerce",
    plate: "05",
    featured: false,
    title: "Snitch E-Commerce",
    shortTagline:
      "High-motion fashion storefront with RBAC, persistent cart & wishlist.",
    category: "Fashion Commerce App",
    filterGroups: ["Full-Stack", "Commerce"],
    year: "2025",
    role: "Full-Stack Developer",
    stack: ["React", "Framer Motion", "Node.js", "Express", "MongoDB", "RBAC"],
    summary:
      "Modern menswear e-commerce experience combining tactile Framer Motion interactions, role-based access control (RBAC), persistent shopping cart, and wishlist sync.",
    overview:
      "Snitch E-Commerce explores responsive fashion merchandising with fluid Framer Motion transitions, role-gated catalog administration, and full customer shopping workflows including size filtering, persistent carts, and wishlists.",
    challenge:
      "Fashion storefronts need kinetic visual polish without sacrificing cart state reliability or admin security across product mutations.",
    solution:
      "Engineered a MERN commerce stack pairing choreographed Framer Motion product interactions with strict RBAC middleware, synced cart state, and wishlist persistence.",
    highlights: [
      "Tactile Framer Motion product transitions, drawer reveals, and micro-interactions.",
      "Role-Based Access Control (RBAC) separating shopper accounts from catalog admins.",
      "Persistent shopping cart and wishlist synchronized cleanly across sessions.",
      "Responsive lookbook grid designed for mobile-first browsing.",
    ],
    outcomes: [
      "Delivered smooth 60fps storefront navigation paired with secure role-isolated inventory management.",
    ],
    architecture: [
      {
        code: "UI-01",
        title: "Choreographed Motion Primitives",
        detail:
          "Shared Framer Motion variants keep drawers, product cards, and filters cohesive and responsive.",
      },
      {
        code: "RBAC-02",
        title: "Role-Gated Store API",
        detail:
          "Express middleware enforces shopper vs. admin permissions across catalog and order endpoints.",
      },
      {
        code: "STATE-03",
        title: "Cart & Wishlist Persistence",
        detail:
          "Unified client and database state keeps saved items intact across login and device changes.",
      },
    ],
    deployment: {
      hosting: "Full-Stack MERN Build",
      dns: "GitHub Repository / Demo",
      integrations: "Framer Motion · MongoDB · RBAC Auth",
    },
    metrics: [
      { label: "Motion Layer", value: "Framer Motion" },
      { label: "Access Control", value: "RBAC Middleware" },
      { label: "Shopper UX", value: "Cart + Wishlist" },
      { label: "Stack", value: "MERN Full-Stack" },
    ],
    plateSpec: {
      eyebrow: "MOTION FASHION COMMERCE",
      lines: [
        "UI   -> Framer Motion lookbook & cart drawer",
        "AUTH -> Role-based shopper / admin guards",
        "SYNC -> Persistent cart & wishlist state",
      ],
      status: "COMMERCE BUILD · MERN",
    },
  },
  {
    slug: "lensloom-studio",
    plate: "06",
    featured: false,
    title: "Wedding Studio / LensLoom",
    shortTagline:
      "Next.js + MongoDB photography galleries & inline YouTube film player.",
    category: "Editorial Media Portfolio",
    filterGroups: ["Full-Stack"],
    year: "2026",
    role: "Full-Stack Developer",
    liveUrl: "https://lensloom.in",
    liveLabel: "lensloom.in",
    stack: ["Next.js", "React", "MongoDB", "Tailwind CSS", "YouTube Embed"],
    summary:
      "Visual storytelling platform for a wedding photography and cinema studio featuring Next.js + MongoDB galleries and a seamless inline YouTube player.",
    overview:
      "LensLoom showcases wedding photography collections and cinematic highlight reels in an editorial, distraction-free layout backed by Next.js and MongoDB so the studio can curate albums and video showcases dynamically.",
    challenge:
      "Media-heavy wedding portfolios frequently stall on mobile devices or bounce prospective couples away to external YouTube tabs.",
    solution:
      "Built a Next.js + MongoDB gallery architecture with optimized visual grids and an inline YouTube film player that keeps visitors immersed on lensloom.in.",
    highlights: [
      "Database-backed photography galleries stored and organized via MongoDB.",
      "Inline YouTube film player for seamless wedding cinema playback without leaving the site.",
      "Editorial layout highlighting visual pacing, whitespace, and mobile clarity.",
      "Fast Next.js rendering deployed to production at lensloom.in.",
    ],
    outcomes: [
      "Kept prospective wedding clients engaged on-site across both photo stories and film reels.",
    ],
    architecture: [
      {
        code: "MEDIA-01",
        title: "MongoDB Album Collections",
        detail:
          "Structured wedding stories and photo sequences load cleanly via Next.js server routes.",
      },
      {
        code: "VIDEO-02",
        title: "Inline YouTube Player",
        detail:
          "Lightweight on-demand iframe activation prevents heavy video scripts from slowing initial page load.",
      },
      {
        code: "WEB-03",
        title: "SEO-Ready Next.js Delivery",
        detail:
          "Clean metadata and responsive layouts help couples browse seamlessly from mobile links.",
      },
    ],
    deployment: {
      hosting: "Production Next.js Hosting",
      dns: "Custom Domain (lensloom.in)",
      integrations: "Next.js · MongoDB · Inline YouTube",
    },
    metrics: [
      { label: "Framework", value: "Next.js + MongoDB" },
      { label: "Video UX", value: "Inline YouTube" },
      { label: "Domain", value: "lensloom.in" },
      { label: "Focus", value: "Editorial Media" },
    ],
    plateSpec: {
      eyebrow: "VISUAL STORYTELLING PLATFORM",
      lines: [
        "GALLERY -> Next.js + MongoDB curated albums",
        "CINEMA  -> On-demand inline YouTube player",
        "DEPLOY  -> Live production at lensloom.in",
      ],
      status: "LIVE · LENSLOOM.IN",
    },
  },
  {
    slug: "urban-threads",
    plate: "07",
    featured: false,
    title: "Urban Threads",
    shortTagline:
      "Shopify menswear storefront with custom collections & cart drawer.",
    category: "Shopify Commerce",
    filterGroups: ["Commerce"],
    year: "2025",
    role: "Frontend & Commerce Developer",
    stack: ["Shopify", "Liquid / Storefront", "Custom Collections", "Cart Drawer"],
    summary:
      "Shopify menswear store engineered with curated custom collections, clean product merchandising, and a slide-over cart drawer for frictionless checkout.",
    overview:
      "Urban Threads is a contemporary menswear Shopify storefront customized for clean collection browsing and fast add-to-bag flows via an interactive slide-over cart drawer.",
    challenge:
      "Default Shopify themes often force full-page reloads on cart updates and lack tailored merchandising hierarchy for capsule menswear drops.",
    solution:
      "Configured structured custom collections and an inline slide-over cart drawer so shoppers adjust quantities and proceed straight to checkout without losing browsing context.",
    highlights: [
      "Custom menswear collections organized by silhouette, drop, and essentials.",
      "Slide-over cart drawer keeping shoppers in-flow during multi-item selection.",
      "Clean, mobile-first product cards and typography tuned for apparel conversion.",
    ],
    outcomes: [
      "Streamlined add-to-cart interactions and elevated brand presentation on Shopify.",
    ],
    architecture: [
      {
        code: "SHOP-01",
        title: "Custom Collection Taxonomy",
        detail:
          "Structured Shopify collection rules surface seasonal drops and core essentials clearly.",
      },
      {
        code: "CART-02",
        title: "Slide-Over Cart Drawer",
        detail:
          "Instant cart feedback lets shoppers update sizes, quantities, and launch checkout effortlessly.",
      },
    ],
    deployment: {
      hosting: "Shopify Commerce Platform",
      dns: "Shopify Storefront",
      integrations: "Shopify Collections · Slide-Over Cart Drawer",
    },
    metrics: [
      { label: "Platform", value: "Shopify" },
      { label: "Merchandising", value: "Custom Collections" },
      { label: "Checkout UX", value: "Cart Drawer" },
      { label: "Vertical", value: "Menswear" },
    ],
    plateSpec: {
      eyebrow: "SHOPIFY MENSWEAR STORE",
      lines: [
        "CATALOG -> Custom capsule & menswear collections",
        "UX      -> Zero-reload slide-over cart drawer",
        "ENGINE  -> Shopify storefront checkout",
      ],
      status: "SHOPIFY COMMERCE BUILD",
    },
  },
];

export const FEATURED_PROJECTS = ALL_PROJECTS.filter((p) => p.featured);
export const ADDITIONAL_PROJECTS = ALL_PROJECTS.filter((p) => !p.featured);

export const LIVE_OUTPUT_STACK: ProcessItem[] = [
  {
    layer: "01 / FRONTEND",
    title: "Editorial Interfaces & Motion",
    items: [
      "Next.js (App Router)",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Responsive Mobile-First UI",
    ],
    note: "Fast, accessible, statically optimized pages with tactile editorial micro-interactions.",
  },
  {
    layer: "02 / BACKEND",
    title: "APIs, Auth & Payments",
    items: [
      "Node.js & Express",
      "MongoDB Atlas",
      "Google OAuth 2.0",
      "Brevo 6-Digit OTP & Receipts",
      "Razorpay Checkout",
      "CSV Reporting & Admin CMS",
    ],
    note: "Clean REST APIs where zero catalog data is hardcoded and every payment is server-verified.",
  },
  {
    layer: "03 / INFRASTRUCTURE",
    title: "Deployment, DNS & Hardening",
    items: [
      "Vercel Production Deploys",
      "Cloudflare DNS",
      "GoDaddy DNS",
      "Hostinger",
      "CORS-Hardened Origins",
      "Shopify Storefront Ops",
    ],
    note: "End-to-end ownership from local commit to custom domain SSL and live monitoring.",
  },
];

export const ARCHITECTURE_BLUEPRINT: ProcessItem[] = [
  {
    layer: "ARC / 01",
    title: "Strict Role-Based Access Control (RBAC)",
    items: [
      "Portal isolation (Team Member vs. HOD/Admin)",
      "Scoped JWT claims & route-level guards",
      "Zero-trust admin mutation endpoints",
    ],
    note: "Prevents privilege bleed between operational staff, department leads, and public storefronts.",
  },
  {
    layer: "ARC / 02",
    title: "Indexed MongoDB Atlas Queries",
    items: [
      "Compound indexes on mobile, batch, and date fields",
      "Fast repeat-student history timelines",
      "Aggregation pipelines for daily progress analytics",
    ],
    note: "Predictable sub-100ms lookups even as CRM records, orders, and donation ledgers scale.",
  },
  {
    layer: "ARC / 03",
    title: "Idempotent Razorpay Webhooks & Async Mail",
    items: [
      "HMAC-SHA256 signature verification on server",
      "Idempotency keys to guard against duplicate charges/events",
      "Non-blocking Brevo transactional receipts & OTPs",
    ],
    note: "Payment confirmations stay consistent across flaky mobile networks and webhook retries.",
  },
  {
    layer: "ARC / 04",
    title: "Planned Automation: n8n + WhatsApp Cloud API",
    items: [
      "Event-driven n8n workflows on new CRM leads & orders",
      "Automated WhatsApp Cloud API status alerts",
      "Zero-manual follow-up triggers for support & commerce",
    ],
    note: "Designed so teams get instant operational alerts without checking dashboards manually.",
  },
];

export const JOURNEY_ITEMS: JourneyEntry[] = [
  {
    period: "2026 — NOW",
    badge: "Current",
    role: "Full-Stack Developer (MERN & Next.js)",
    organization: "Zinmatt & Independent Clients",
    location: "Patna, Bihar · Remote & Hybrid",
    summary:
      "Architecting, building, and deploying production full-stack web platforms — spanning e-commerce storefronts, internal support CRMs, EdTech checkouts, and non-profit donation hubs.",
    highlights: [
      "Shipped Creators Kit, Zinmatt Support CRM, Zinmatt Foundation, Zinmatt Courses, and LensLoom to live custom domains.",
      "Owned full lifecycle: MongoDB Atlas schema design, Express APIs, Razorpay + Brevo integrations, and Vercel/Cloudflare/Hostinger deployments.",
    ],
  },
  {
    period: "APR 2026 — JUL 2026",
    badge: "Internship",
    role: "Full-Stack Developer Intern",
    organization: "Zystra Technologies",
    location: "Engineering Team",
    summary:
      "Delivered production full-stack features across React, Node.js, Express, and MongoDB with focus on clean component architecture, role-based APIs, and dependable deployments.",
    highlights: [
      "Built responsive UI flows and backend REST endpoints in tight production release cycles.",
      "Strengthened habits around CORS hardening, indexed database queries, and zero-hardcoded admin workflows.",
    ],
  },
  {
    period: "2021 — 2025",
    badge: "Education",
    role: "B.Tech in Computer Science Engineering",
    organization: "Maulana Azad College of Engineering & Technology (MACET)",
    location: "Patna, Bihar, India",
    summary:
      "Graduated with a CGPA of 7.9/10, building a strong foundation in data structures, DBMS, operating systems, computer networks, and full-stack software engineering.",
    highlights: [
      "CGPA: 7.9 / 10 across Computer Science Engineering coursework.",
      "Transitioned classroom systems theory directly into shipping real-world MERN & Next.js web applications.",
    ],
  },
];

export const SKILLS_MATRIX: SkillGroup[] = [
  {
    code: "SK-01",
    category: "Frontend & Editorial Motion",
    summary: "App Router SSR/SSG, tactile interfaces, and accessible responsive systems.",
    skills: [
      "Next.js (App Router)",
      "React",
      "TypeScript",
      "JavaScript (ES2023+)",
      "Tailwind CSS",
      "Framer Motion",
      "HTML5 / Semantic Accessibility",
    ],
  },
  {
    code: "SK-02",
    category: "Backend, Auth & Databases",
    summary: "Role-isolated REST APIs, indexed MongoDB schemas, and zero-hardcoded CMS engines.",
    skills: [
      "Node.js",
      "Express.js",
      "MongoDB & MongoDB Atlas",
      "Mongoose Schema & Compound Indexing",
      "Google OAuth 2.0",
      "JWT & Role-Based Access Control (RBAC)",
      "CSV Streaming & Analytics Endpoints",
    ],
  },
  {
    code: "SK-03",
    category: "Payments, Email & Commerce",
    summary: "Verified checkout flows, transactional email delivery, and storefronts.",
    skills: [
      "Razorpay Checkout & HMAC Verification",
      "Idempotent Webhook Design",
      "Brevo 6-Digit OTP & Async Receipts",
      "Bundle Pricing & Coupon Engines",
      "Shopify Storefronts & Cart Drawers",
    ],
  },
  {
    code: "SK-04",
    category: "Deployment, DNS & Planned Automation",
    summary: "Custom domain configuration, origin hardening, and event-driven ops.",
    skills: [
      "Vercel",
      "Cloudflare DNS",
      "GoDaddy DNS",
      "Hostinger",
      "CORS Hardening & SSL",
      "Git & GitHub Workflows",
      "n8n + WhatsApp Cloud API (Planned)",
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectRecord | undefined {
  return ALL_PROJECTS.find((project) => project.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  prev: ProjectRecord;
  next: ProjectRecord;
} {
  const index = ALL_PROJECTS.findIndex((project) => project.slug === slug);
  const safeIndex = index === -1 ? 0 : index;
  const prevIndex =
    (safeIndex - 1 + ALL_PROJECTS.length) % ALL_PROJECTS.length;
  const nextIndex = (safeIndex + 1) % ALL_PROJECTS.length;

  return {
    prev: ALL_PROJECTS[prevIndex],
    next: ALL_PROJECTS[nextIndex],
  };
}
