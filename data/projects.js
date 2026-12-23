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
};

export const PROJECT_FILTERS = [
  "All",
  "Commerce",
  "EdTech & CRM",
  "Hospitality & Studio",
];

export const ALL_PROJECTS = [
  {
    slug: "creators-kit",
    plate: "01",
    featured: true,
    title: "Creators Kit",
    cardCategory: "Client",
    shortTagline:
      "Creator-gear e-commerce with bundles, live-sale marquee & zero hardcoded data.",
    category: "E-Commerce & Admin Platform",
    filterGroups: ["Commerce"],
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
      "Google OAuth 2.0",
      "Brevo OTP",
      "Razorpay",
    ],
    summary:
      "Creator-gear e-commerce platform with product bundles, live-sale marquee, database-driven admin dashboard (no hardcoded data), Google OAuth 2.0, Brevo 6-digit OTP verification, and Razorpay checkout. Deployed on Vercel with GoDaddy DNS.",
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
    gallery: [
      {
        src: "/projects/creators-kit-1.jpg",
        alt: "Creators Kit studio gear bundle photography",
        eyebrow: "BUNDLE STOREFRONT",
        caption: "Curated Creator Gear Bundles",
      },
      {
        src: "/projects/creators-kit-2.jpg",
        alt: "Creators Kit audio and lighting kit flat-lay",
        eyebrow: "AUTH & OTP",
        caption: "Google OAuth + Brevo 6-Digit OTP",
      },
      {
        src: "/projects/creators-kit-3.jpg",
        alt: "Creators Kit desk setup and live-sale checkout",
        eyebrow: "CHECKOUT & CMS",
        caption: "Live-Sale Marquee + Razorpay",
      },
    ],
  },
  {
    slug: "zinmatt-courses",
    plate: "02",
    featured: true,
    title: "Zinmatt Courses",
    cardCategory: "Client",
    shortTagline:
      "MERN course platform with Brevo OTP, Razorpay checkout, bundle coupons & revenue dashboard.",
    category: "MERN EdTech Platform",
    filterGroups: ["EdTech & CRM", "Commerce"],
    year: "2026",
    role: "Full-Stack Developer",
    liveUrl: "https://mahakumbh-courses.zinmatt.com",
    liveLabel: "mahakumbh-courses.zinmatt.com",
    stack: [
      "React",
      "Node.js",
      "Express",
      "MongoDB Atlas",
      "Brevo OTP",
      "Razorpay",
      "Revenue Analytics",
    ],
    summary:
      "MERN course enrollment platform featuring Brevo email OTP verification, server-verified Razorpay checkout, multi-course bundle coupons, and an admin revenue dashboard.",
    overview:
      "Built for Zinmatt's flagship course campaigns, Zinmatt Courses streamlines student registration with Brevo email OTP verification, multi-course bundle discounts, coupon validation, verified Razorpay checkout, and a live revenue dashboard for campaign leadership.",
    challenge:
      "Campaign launches drive concentrated traffic bursts where unverified signups, client-side coupon tampering, or scattered payment tracking can distort enrollment numbers and revenue visibility.",
    solution:
      "Implemented OTP-verified student onboarding via Brevo, authoritative server-side bundle coupon recalculation, HMAC-verified Razorpay payment confirmation, and a MongoDB aggregation-powered revenue dashboard.",
    highlights: [
      "Brevo 6-digit email OTP registration verifying learner contact details prior to checkout.",
      "Razorpay checkout with authoritative server-side order pricing and signature validation.",
      "Dynamic bundle coupon engine supporting single-course and multi-course campaign discounts.",
      "Admin revenue dashboard summarizing daily enrollments, coupon redemptions, and net collections.",
      "Mobile-first enrollment funnel optimized for social campaign traffic bursts.",
    ],
    outcomes: [
      "Eliminated unverified campaign registrations through Brevo email OTP gating.",
      "Automated multi-course bundle coupon pricing with zero manual spreadsheet reconciliation.",
      "Gave leadership instant visibility into campaign revenue and cohort conversion rates.",
    ],
    architecture: [
      {
        code: "OTP-01",
        title: "Brevo Email OTP Verification Gate",
        detail:
          "Short-lived email OTP tokens verify learner identities before creating checkout sessions.",
      },
      {
        code: "COUPON-02",
        title: "Server-Verified Bundle Coupon Engine",
        detail:
          "Coupon eligibility and multi-course bundle pricing calculate strictly on the Express backend before generating Razorpay orders.",
      },
      {
        code: "REV-03",
        title: "Live Revenue Aggregation Dashboard",
        detail:
          "Indexed MongoDB Atlas pipelines track verified Razorpay enrollments, daily revenue velocity, and top-performing bundles.",
      },
    ],
    deployment: {
      hosting: "Cloud Production Deployment (React + Node/Express)",
      dns: "Subdomain DNS (mahakumbh-courses.zinmatt.com)",
      integrations: "MongoDB Atlas · Brevo OTP · Razorpay · Revenue Dashboard",
    },
    metrics: [
      { label: "Onboarding", value: "Brevo Email OTP" },
      { label: "Checkout", value: "Razorpay Verified" },
      { label: "Promos", value: "Bundle Coupons" },
      { label: "Analytics", value: "Revenue Dashboard" },
    ],
    plateSpec: {
      eyebrow: "EDTECH CHECKOUT + REVENUE",
      lines: [
        "STEP 01 -> Brevo email OTP student verification",
        "STEP 02 -> Server-verified bundle coupons + Razorpay",
        "STEP 03 -> Live MongoDB revenue dashboard",
      ],
      status: "LIVE · MAHAKUMBH-COURSES.ZINMATT.COM",
    },
    gallery: [
      {
        src: "/projects/zinmatt-courses-1.jpg",
        alt: "Zinmatt Courses student enrollment experience",
        eyebrow: "LEARNER FUNNEL",
        caption: "Brevo Email OTP Enrollment",
      },
      {
        src: "/projects/zinmatt-courses-2.jpg",
        alt: "Zinmatt Courses revenue analytics workspace",
        eyebrow: "ANALYTICS",
        caption: "Live Revenue & Cohort Dashboard",
      },
      {
        src: "/projects/zinmatt-courses-3.jpg",
        alt: "Zinmatt Courses bundle coupons and curriculum checkout",
        eyebrow: "CHECKOUT",
        caption: "Bundle Coupons + Razorpay",
      },
    ],
  },
  {
    slug: "lensloom",
    plate: "03",
    featured: true,
    title: "LensLoom",
    cardCategory: "Client",
    shortTagline:
      "Wedding studio photography storefront with Next.js + MongoDB galleries & inline YouTube player.",
    category: "Wedding Photography Storefront",
    filterGroups: ["Hospitality & Studio"],
    year: "2026",
    role: "Full-Stack Developer",
    liveUrl: "https://lensloom.in",
    liveLabel: "lensloom.in",
    stack: ["Next.js", "React", "MongoDB", "Tailwind CSS", "Inline YouTube"],
    summary:
      "Wedding studio photography storefront engineered with Next.js and MongoDB galleries, curated wedding stories, and an inline YouTube cinema player deployed live at lensloom.in.",
    overview:
      "LensLoom is a visual storytelling storefront for a wedding photography and cinema studio. Backed by Next.js and MongoDB, it allows the studio to curate full photography albums and wedding highlight films while keeping prospective couples immersed on-site through a smooth inline YouTube player.",
    challenge:
      "Media-heavy wedding sites frequently slow down on mobile networks or bounce prospective clients away to external YouTube tabs, breaking booking momentum.",
    solution:
      "Built a Next.js + MongoDB gallery architecture with editorial photo pacing, clean collection management, and an on-demand inline YouTube film player that plays cinema reels smoothly inside the storefront.",
    highlights: [
      "MongoDB-backed wedding photography galleries structured by story, ceremony, and visual theme.",
      "Inline YouTube player for distraction-free wedding cinema playback directly inside lensloom.in.",
      "Editorial visual layout balancing generous whitespace, high-contrast typography, and fast mobile loading.",
      "SEO-optimized Next.js routing deployed live on lensloom.in.",
    ],
    outcomes: [
      "Kept prospective couples engaged across both photography galleries and cinema reels without tab-bouncing.",
      "Enabled quick studio portfolio updates via MongoDB collections without code redeployments.",
    ],
    architecture: [
      {
        code: "MEDIA-01",
        title: "Next.js + MongoDB Gallery Store",
        detail:
          "Curated wedding collections and photo stories hydrate cleanly from MongoDB through fast Next.js server routes.",
      },
      {
        code: "VIDEO-02",
        title: "Inline YouTube Cinema Player",
        detail:
          "On-demand inline iframe playback avoids loading heavy video embeds until requested, keeping initial page load crisp.",
      },
      {
        code: "WEB-03",
        title: "Mobile-First Visual Delivery",
        detail:
          "Responsive aspect-locked image frames ensure smooth browsing when couples open portfolio links from Instagram or WhatsApp.",
      },
    ],
    deployment: {
      hosting: "Production Next.js Hosting",
      dns: "Custom Domain (lensloom.in)",
      integrations: "Next.js · MongoDB · Inline YouTube Player",
    },
    metrics: [
      { label: "Framework", value: "Next.js + MongoDB" },
      { label: "Video UX", value: "Inline YouTube" },
      { label: "Live Domain", value: "lensloom.in" },
      { label: "Category", value: "Wedding Studio" },
    ],
    plateSpec: {
      eyebrow: "WEDDING STUDIO STOREFRONT",
      lines: [
        "GALLERY -> Next.js + MongoDB curated wedding albums",
        "CINEMA  -> Zero-bounce inline YouTube film player",
        "DEPLOY  -> Live production at lensloom.in",
      ],
      status: "LIVE · LENSLOOM.IN",
    },
    gallery: [
      {
        src: "/projects/lensloom-1.jpg",
        alt: "LensLoom luxury Indian bridal editorial detail",
        eyebrow: "EDITORIAL STORIES",
        caption: "Curated Wedding Galleries",
      },
      {
        src: "/projects/lensloom-2.jpg",
        alt: "LensLoom wedding cinema camera capturing glowing mandap",
        eyebrow: "INLINE CINEMA",
        caption: "On-Site YouTube Film Player",
      },
      {
        src: "/projects/lensloom-3.jpg",
        alt: "LensLoom fine-art wedding album prints flat-lay",
        eyebrow: "NEXT.JS + MONGODB",
        caption: "Dynamic Album Management",
      },
    ],
  },
  {
    slug: "zinmatt-foundation",
    plate: "04",
    featured: true,
    title: "Zinmatt Foundation",
    cardCategory: "Client",
    shortTagline:
      "Non-profit CMS with Razorpay donations, non-blocking Brevo receipts & monthly CSV export.",
    category: "Non-Profit & Donation Platform",
    filterGroups: ["EdTech & CRM"],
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
    gallery: [
      {
        src: "/projects/zinmatt-foundation-1.jpg",
        alt: "Zinmatt Foundation community education notebooks and textbooks",
        eyebrow: "INITIATIVES CMS",
        caption: "4-Module Full CRUD Admin",
      },
      {
        src: "/projects/zinmatt-foundation-2.jpg",
        alt: "Zinmatt Foundation community outreach supplies",
        eyebrow: "IMPACT & DONATIONS",
        caption: "Razorpay + Non-Blocking Brevo",
      },
      {
        src: "/projects/zinmatt-foundation-3.jpg",
        alt: "Zinmatt Foundation community outreach care kits",
        eyebrow: "REPORTING",
        caption: "Monthly CSV Ledger Export",
      },
    ],
  },
  {
    slug: "hotel-booking",
    plate: "05",
    featured: true,
    title: "Hotel Booking",
    cardCategory: "Full-Stack",
    shortTagline:
      "MERN room booking platform with JWT auth, Cloudinary media uploads & booking management.",
    category: "MERN Hospitality Platform",
    filterGroups: ["Hospitality & Studio", "EdTech & CRM"],
    year: "2025",
    role: "Full-Stack Developer",
    liveUrl: "https://hotel-booking-liart-one.vercel.app/",
    liveLabel: "hotel-booking-liart-one.vercel.app",
    stack: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "JWT Auth",
      "Cloudinary",
    ],
    summary:
      "Full-stack MERN room booking platform engineered with JWT authentication, Cloudinary media uploads for room galleries, date-availability checks, and booking management workflows.",
    overview:
      "Hotel Booking is a complete hospitality reservation platform built on the MERN stack. Guests browse high-resolution room suites backed by Cloudinary CDN media, authenticate cleanly via JWT sessions, and manage check-in/check-out reservations while hotel admins manage rooms, pricing, and booking status.",
    challenge:
      "Hospitality platforms require crisp media management for multi-photo room listings, secure session boundaries between guests and property managers, and conflict-free reservation records.",
    solution:
      "Architected a React + Express + MongoDB platform integrating Cloudinary signed/managed media uploads, JWT role-aware authentication, date-range availability validation, and unified guest/admin booking management.",
    highlights: [
      "JWT authentication with secure password hashing and protected guest & admin reservation routes.",
      "Cloudinary media upload pipeline storing optimized multi-image room and suite galleries.",
      "Date-range room availability search with dynamic night-count pricing calculations.",
      "End-to-end booking management dashboard for creating, inspecting, and updating reservations.",
      "Responsive luxury hospitality interface tuned for both desktop planners and mobile travelers.",
    ],
    outcomes: [
      "Unified room catalog uploads, availability checks, and booking management into one MERN codebase.",
      "Offloaded heavy hotel photography delivery cleanly to Cloudinary CDN transformations.",
    ],
    architecture: [
      {
        code: "AUTH-01",
        title: "JWT Authentication & Protected Routes",
        detail:
          "Stateless JWT verification middleware protects reservation mutations, guest history, and room administration APIs.",
      },
      {
        code: "MEDIA-02",
        title: "Cloudinary Media Upload Pipeline",
        detail:
          "Multi-image room uploads stream through Express to Cloudinary with automatic format and dimension optimization.",
      },
      {
        code: "BOOK-03",
        title: "Reservation & Availability Ledger",
        detail:
          "MongoDB booking records validate date windows and link room inventory directly to guest reservation history.",
      },
    ],
    deployment: {
      hosting: "Full-Stack MERN Build",
      dns: "Portfolio Showcase Build",
      integrations: "MongoDB · JWT Auth · Cloudinary Media CDN",
    },
    metrics: [
      { label: "Stack", value: "MERN Full-Stack" },
      { label: "Auth Layer", value: "JWT Protected" },
      { label: "Media CDN", value: "Cloudinary Uploads" },
      { label: "Core Flow", value: "Booking Management" },
    ],
    plateSpec: {
      eyebrow: "MERN RESERVATION ENGINE",
      lines: [
        "AUTH  -> JWT guest & admin route protection",
        "MEDIA -> Cloudinary room suite gallery pipeline",
        "ROOMS -> Date availability + booking management",
      ],
      status: "MERN HOSPITALITY PLATFORM",
    },
    gallery: [
      {
        src: "/projects/hotel-booking-1.jpg",
        alt: "Luxury hotel suite bedroom interior",
        eyebrow: "SUITE CATALOG",
        caption: "Cloudinary Room Galleries",
      },
      {
        src: "/projects/hotel-booking-2.jpg",
        alt: "Luxury hotel infinity pool terrace at dusk",
        eyebrow: "AVAILABILITY",
        caption: "Date-Range Booking Engine",
      },
      {
        src: "/projects/hotel-booking-3.jpg",
        alt: "Minimalist luxury hotel suite interior detail",
        eyebrow: "MANAGEMENT",
        caption: "JWT Auth & Reservation Ops",
      },
    ],
  },
  {
    slug: "the-tasty-zone",
    plate: "06",
    featured: true,
    title: "The Tasty Zone",
    cardCategory: "Client",
    shortTagline:
      "Fresh Taste. Happy Moments. Burgers, pizzas, momos, fries & shakes with 30-min delivery in Gondia.",
    category: "Food & Cafe Ordering Platform",
    filterGroups: ["Hospitality & Studio", "Commerce"],
    year: "2026",
    role: "Full-Stack Developer",
    liveUrl: "https://cafe-ten-phi.vercel.app/",
    liveLabel: "cafe-ten-phi.vercel.app",
    stack: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "Cart & Offers",
      "User Auth",
      "Takeaway & Delivery",
    ],
    summary:
      "Fast-casual food & cafe ordering website for The Tasty Zone in Gondia — featuring burgers, pizzas, momos, fries, shakes, offers, shopping cart, user login/signup, and 30-minute takeaway & delivery ordering.",
    overview:
      "The Tasty Zone brings Gondia's favorite comfort food online with a bright, appetizing storefront built around speed and conversion. Customers explore burgers, pizzas, momos, fries, shakes, and live offers, add items to the cart, sign in or sign up, and place takeaway or 30-minute delivery orders from 12:00 PM to 12:00 AM.",
    challenge:
      "Local quick-service cafes often lose repeat orders to third-party aggregator commissions or clunky static menus that make browsing combos, offers, and ordering slow on mobile.",
    solution:
      "Designed and engineered a crisp Next.js + React + Tailwind CSS ordering platform for The Tasty Zone featuring categorized menu discovery, dedicated Offers section, interactive cart & account auth (Log In / Sign Up), 2k+ happy customer social proof, and direct Order Now & Explore Menu funnels deployed on Vercel.",
    highlights: [
      "Complete storefront for The Tasty Zone (Gondia) covering burgers, pizzas, momos, fries, shakes, and combos.",
      "Dedicated Menu, Offers, About, and Contact sections paired with quick Order Now and Explore Menu CTAs.",
      "Interactive shopping cart plus Log In and Sign Up account flows for repeat takeaway & delivery customers.",
      "Clear operational cues highlighting 30-minute delivery, 12:00 PM – 12:00 AM hours, and 2k+ happy customers.",
      "Deployed live on Vercel at cafe-ten-phi.vercel.app with responsive mobile-first performance.",
    ],
    outcomes: [
      "Gave The Tasty Zone a direct digital ordering presence in Gondia without relying solely on aggregators.",
      "Streamlined menu browsing, offers discovery, and cart checkout for hungry mobile visitors.",
    ],
    architecture: [
      {
        code: "MENU-01",
        title: "Categorized Menu & Offers Engine",
        detail:
          "Structured menu catalog showcases burgers, pizzas, momos, fries, shakes, and promotional offers with instant browsing.",
      },
      {
        code: "ORDER-02",
        title: "Cart, Auth & 30-Min Delivery Flow",
        detail:
          "Integrated cart state with Log In / Sign Up user flows tailored for Gondia takeaway and 30-minute local delivery.",
      },
      {
        code: "DEPLOY-03",
        title: "Vercel Production Storefront",
        detail:
          "Fast-loading responsive UI deployed on Vercel (cafe-ten-phi.vercel.app) with crisp visual hierarchy and clear store hours.",
      },
    ],
    deployment: {
      hosting: "Vercel Production Deployment",
      dns: "cafe-ten-phi.vercel.app",
      integrations: "Interactive Menu · Cart · Offers · Log In / Sign Up",
    },
    metrics: [
      { label: "Location", value: "Gondia, India" },
      { label: "Delivery", value: "30 Mins · Takeaway" },
      { label: "Hours", value: "12 PM – 12 AM" },
      { label: "Customers", value: "2k+ Happy Orders" },
    ],
    plateSpec: {
      eyebrow: "FOOD & CAFE ORDERING",
      lines: [
        "BRAND    -> The Tasty Zone · Fresh Taste. Happy Moments.",
        "MENU     -> Burgers, pizzas, momos, fries, shakes & offers",
        "DELIVERY -> Gondia takeaway & 30-min delivery (12 PM–12 AM)",
      ],
      status: "LIVE · CAFE-TEN-PHI.VERCEL.APP",
    },
    gallery: [
      {
        src: "/projects/cafe-the-cartel-1.jpg",
        alt: "The Tasty Zone cafe ordering ambiance",
        eyebrow: "THE TASTY ZONE · GONDIA",
        caption: "Fresh Taste. Happy Moments.",
      },
      {
        src: "/projects/cafe-the-cartel-2.jpg",
        alt: "The Tasty Zone menu and shakes showcase",
        eyebrow: "MENU & OFFERS",
        caption: "Burgers, Pizzas, Momos & Shakes",
      },
      {
        src: "/projects/cafe-the-cartel-3.jpg",
        alt: "The Tasty Zone takeaway and 30-minute delivery spread",
        eyebrow: "ORDER NOW",
        caption: "Takeaway & 30-Min Delivery",
      },
    ],
  },
];

export const FEATURED_PROJECTS = ALL_PROJECTS;
export const ARCHIVE_PROJECTS = ALL_PROJECTS;
export const ADDITIONAL_PROJECTS = ALL_PROJECTS;

export const LIVE_OUTPUT_STACK = [
  {
    layer: "01 / FRONTEND",
    title: "Editorial Interfaces & Motion",
    items: [
      "Next.js (App Router)",
      "React 19",
      "JavaScript (ES2023+)",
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
      "Cloudinary Media CDN",
    ],
    note: "End-to-end ownership from local commit to custom domain SSL and live monitoring.",
  },
];

export const ARCHITECTURE_BLUEPRINT = [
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
      "Aggregation pipelines for daily progress & revenue analytics",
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

export const JOURNEY_ITEMS = [
  {
    period: "2026 — NOW",
    badge: "Current",
    role: "Full-Stack Developer (MERN & Next.js)",
    organization: "Zinmatt & Independent Clients",
    location: "Patna, Bihar · Remote & Hybrid",
    summary:
      "Architecting, building, and deploying production full-stack web platforms — spanning e-commerce storefronts, EdTech course platforms, internal support CRMs, wedding media sites, and non-profit donation hubs.",
    highlights: [
      "Shipped Creators Kit, Zinmatt Courses, LensLoom, Zinmatt Foundation, and internal Zinmatt CRM tools to live custom domains.",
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

export const SKILLS_MATRIX = [
  {
    code: "SK-01",
    category: "Frontend & Editorial Motion",
    summary:
      "App Router SSR/SSG, tactile interfaces, and accessible responsive systems.",
    skills: [
      "Next.js (App Router)",
      "React",
      "JavaScript (ES2023+)",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "HTML5 / Semantic Accessibility",
    ],
  },
  {
    code: "SK-02",
    category: "Backend, Auth & Databases",
    summary:
      "Role-isolated REST APIs, indexed MongoDB schemas, and zero-hardcoded CMS engines.",
    skills: [
      "Node.js",
      "Express.js",
      "MongoDB & MongoDB Atlas",
      "Mongoose Schema & Compound Indexing",
      "Google OAuth 2.0",
      "JWT & Role-Based Access Control (RBAC)",
      "Cloudinary Media & CSV Exports",
    ],
  },
  {
    code: "SK-03",
    category: "Payments, Email & Commerce",
    summary:
      "Verified checkout flows, transactional email delivery, and storefronts.",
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

export const BRAND_MARQUEE_ITEMS = [
  "NEXT.JS",
  "REACT",
  "NODE.JS",
  "EXPRESS",
  "MONGODB ATLAS",
  "RAZORPAY",
  "BREVO OTP",
  "CLOUDINARY",
  "VERCEL",
  "CLOUDFLARE DNS",
  "GODADDY DNS",
  "HOSTINGER",
  "CREATORS KIT",
  "ZINMATT",
  "LENSLOOM",
  "THE TASTY ZONE",
];

export const SERVICES_LIST = [
  {
    number: "01",
    title: "Full-Stack Web Apps",
    summary:
      "Production MERN & Next.js web applications built with clean component architecture, SEO readiness, and responsive UI.",
  },
  {
    number: "02",
    title: "E-Commerce & Payments",
    summary:
      "End-to-end storefronts with dynamic bundles, live-sale marquees, Razorpay checkout, HMAC verification, and coupon engines.",
  },
  {
    number: "03",
    title: "CRM & Admin Dashboards",
    summary:
      "Role-isolated Team Member & HOD/Admin portals, custom CRUD CMS modules, repeat-student tracking, and monthly CSV exports.",
  },
  {
    number: "04",
    title: "Auth & Email Automation",
    summary:
      "Secure Google OAuth 2.0, JWT RBAC, and automated 6-digit Brevo OTP verification plus non-blocking transactional email receipts.",
  },
  {
    number: "05",
    title: "Deployment & DNS",
    summary:
      "Full-lifecycle production rollouts across Vercel, Hostinger, Cloudflare DNS, GoDaddy DNS, and MongoDB Atlas.",
  },
];

export const PROOF_QUOTES = [
  {
    initials: "CK",
    name: "Store Operations Lead",
    role: "Creators Kit · creatorskithub.com",
    quote:
      "Everything from product bundles to the live-sale marquee runs from our admin dashboard with zero hardcoded data. Launching a campaign now takes minutes instead of waiting on code changes.",
    tag: "E-Commerce & Razorpay",
  },
  {
    initials: "ZC",
    name: "Growth & Campaign Lead",
    role: "Zinmatt Courses · mahakumbh-courses.zinmatt.com",
    quote:
      "Brevo email OTP registration, bundle coupons, and Razorpay checkout handled campaign bursts effortlessly while the revenue dashboard kept our numbers transparent in real time.",
    tag: "MERN EdTech Platform",
  },
  {
    initials: "LL",
    name: "Creative Director",
    role: "LensLoom · lensloom.in",
    quote:
      "Couples browse full MongoDB-backed wedding galleries and watch highlight films right inside the inline YouTube player without bouncing off the site. Clean, fast, and effortless on mobile.",
    tag: "Wedding Storefront",
  },
  {
    initials: "ZF",
    name: "Foundation Coordinator",
    role: "Zinmatt Foundation · zinmatt.org",
    quote:
      "Our team manages Initiatives, Impact, Gallery, and Inquiries directly from the CMS while donors receive instant non-blocking Brevo receipts after Razorpay checkout and we export clean monthly CSVs.",
    tag: "Non-Profit CMS",
  },
];

export function getProjectBySlug(slug) {
  return ALL_PROJECTS.find((project) => project.slug === slug);
}

export function getAdjacentProjects(slug) {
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
