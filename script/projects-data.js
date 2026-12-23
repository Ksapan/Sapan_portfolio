/* ═══════════════════════════════════════════════════════════════
   PROJECTS DATA  —  shared by projects.html & project-detail.html
   ═══════════════════════════════════════════════════════════════
   All fields are optional except id, title, type.
   Missing fields are simply not rendered — nothing breaks.

   Fields:
   ─────────────────────────────────────────────
   id          number      unique identifier
   title       string      project name
   type        string      "Landing" | "Business" | "E-commerce" | "Platform" | "Web App"
   stack       string[]    tech tags e.g. ["HTML", "CSS", "JavaScript"]
   year        string      e.g. "2024"
   country     string      e.g. "🇺🇸 United States"
   client      string      e.g. "Restaurant Business"
   platform    string      e.g. "Fiverr" | "UpWork" | "Direct"
   image       string      path to main image  e.g. "images/VRLounge.webp"
   gallery     object[]    extra media items:
                           { type: "image" | "video", src: "path/to/file" }
   brief       string      1–2 sentence task description
   deliverables string[]   what you did (bullet points)
   review      object      { text, author, initials, stars, platform, country }
                              stars: 1-5 (optional), platform: "Fiverr"|"UpWork"|"Direct"
                              initials: 2-char avatar e.g. "SK" (optional)
   liveUrl     string      demo URL — the delivered version hosted on GitHub Pages (omit or "#" to hide the "View Demo" button)
   ═══════════════════════════════════════════════════════════════ */

const PROJECTS = [

  {
    id: 17,
    slug: "ad-aerospace",
    title: "AD Aerospace",
    type: "Corporate Website · WordPress",
    stack: ["WordPress", "PHP", "JavaScript", "Three.js"],
    year: "2026",
    country: "United Kingdom",
    client: "AD Aerospace · Aircraft video surveillance systems",
    platform: "Fiverr",
    image: "images/ADAerospace.webp",
    gallery: [
      { type: "image", src: "images/ADAerospace1.webp" },
      { type: "image", src: "images/ADAerospace2.webp" },
      { type: "image", src: "images/ADAerospace3.webp" },
      { type: "image", src: "images/ADAerospace4.webp" },
      { type: "image", src: "images/ADAerospace5.webp" },
      { type: "image", src: "images/ADAerospace6.webp" },
      { type: "image", src: "images/ADAerospace7.webp" },
      { type: "image", src: "images/ADAerospace8.webp" },
      { type: "image", src: "images/ADAerospace9.webp" },
      { type: "image", src: "images/ADAerospace10.webp" },
      { type: "image", src: "images/ADAerospace11.webp" },
    ],
    brief: "A full redesign and custom WordPress build for AD Aerospace, a British manufacturer of aircraft video surveillance systems. The brief covered a new visual identity and information architecture, a product catalogue the client edits on their own, and a site in four languages.",
    caseStudy: {
      challenge: "AD Aerospace, a British manufacturer of aircraft video surveillance systems, needed its whole website rebuilt: a new look and information architecture, a product catalogue the team can update without a developer, and a site in four languages, including Arabic.",
      approach: [
        "Designed the full site first as an HTML/CSS/JS prototype, so every page, hover and interaction was agreed before any WordPress work started.",
        "Built a custom WordPress theme with custom post types for systems, LRUs, aircraft, documents and certificates, all edited through custom fields.",
        "Made one reusable template per content type instead of one-off pages, so every new product follows the same design and markup.",
        "Added an interactive 3D viewer of the 4K camera with Three.js, loaded only when it scrolls into view.",
        "Translated the site into Chinese, Russian and Arabic, with a full right-to-left layout for Arabic.",
        "Checked accessibility against WCAG 2.0 level A and optimised PageSpeed on the live server."
      ],
      result: "48 pages in four languages, with every page, product and document editable from the WordPress admin."
    },
    deliverables: [
      "Design, UX and content architecture captured in an HTML/CSS/JS prototype",
      "Custom WordPress theme with custom post types for systems, LRUs, aircraft and documents",
      "Every page, product and document editable from the WordPress admin",
      "Interactive 3D viewer of the 4K camera (Three.js), loaded on scroll",
      "Aircraft hotspot map linking each point to its product range",
      "English, Chinese, Russian and Arabic with a full right-to-left layout",
      "WCAG 2.0 level A and PageSpeed optimisation"
    ],
    review: {
      text: "Oleksandr delivered a great website refresh with speed and efficiency. His clear communication and proactive approach made collaborating with him very straightforward throughout. We would recommend his services to anyone looking for support with their website.",
      author: "Mark",
      role: "Sales & Marketing Executive, AD Aerospace",
      initials: "M",
      stars: 5,
      platform: "LinkedIn",
      country: "United Kingdom"
    },
    review2: {
      text: "Excellent service, communication and delivery. We would recommend Oleksandr to anyone requiring a website refresh.",
      author: "ad_aerospace",
      platform: "Fiverr"
    },
    liveUrl: "https://ad-aero.com/"
  },

  {
    id: 18,
    slug: "strata",
    title: "STRATA — 3D Watch Landing",
    type: "3D Product Landing Page",
    stack: ["Three.js", "GSAP", "JavaScript", "Vite"],
    year: "2026",
    client: "Concept project · Fictional watch brand",
    image: "images/Strata.webp",
    gallery: [
      { type: "image", src: "images/Strata1.webp" },
      { type: "image", src: "images/Strata2.webp" },
      { type: "image", src: "images/Strata3.webp" },
      { type: "image", src: "images/Strata4.webp" },
      { type: "image", src: "images/Strata5.webp" },
      { type: "image", src: "images/Strata6.webp" },
      { type: "image", src: "images/Strata7.webp" },
    ],
    brief: "A cinematic landing page for a fictional rugged field chronograph, told as a short film in five chapters: real-time WebGL, scroll-driven camera work, weather, sound and a live colour switcher on a single page.",
    caseStudy: {
      challenge: "A personal concept project: present a product the way a film trailer would. A fictional field chronograph told in five chapters, with real-time 3D instead of video.",
      approach: [
        "One continuous Three.js scene that follows the scroll through five chapters with GSAP, with no page reloads or video files.",
        "A real-time PBR watch whose hands show the visitor's local time.",
        "Exploded view, macro dolly and four colour variants switched live on the 3D model.",
        "Ambient rain and thunder synthesised with the Web Audio API, with no audio files.",
        "A fallback without WebGL and support for reduced-motion settings."
      ],
      result: "Lighthouse scores of 98 / 100 / 96 / 100, and 21 automated Playwright tests, including accessibility checks with axe-core."
    },
    deliverables: [
      "One continuous 3D scene driven by scroll through five chapters",
      "Real-time PBR watch whose hands show the visitor's local time",
      "Exploded view, macro dolly and live colour variants on the 3D model",
      "Ambient rain and thunder synthesised with the Web Audio API",
      "Works without WebGL and respects reduced-motion settings",
      "21 automated tests, including accessibility checks"
    ],
    liveUrl: "https://oleksandr-vyshnevskyi.github.io/Strata.github.io/",
    codeUrl: "https://github.com/oleksandr-vyshnevskyi/Strata.github.io"
  },

  {
    id: 19,
    slug: "react-product-catalog",
    title: "Shelf — React Product Catalog",
    type: "Web App · SPA",
    stack: ["React", "TypeScript", "Vite", "React Router"],
    year: "2026",
    client: "Personal project",
    image: "images/ProductCatalog.webp",
    gallery: [
      { type: "image", src: "images/ProductCatalog1.webp" },
      { type: "image", src: "images/ProductCatalog2.webp" },
      { type: "image", src: "images/ProductCatalog3.webp" },
      { type: "image", src: "images/ProductCatalog4.webp" },
      { type: "image", src: "images/ProductCatalog5.webp" },
    ],
    brief: "A single-page product catalog built with React and TypeScript: almost two hundred products from a public API, with search, category filters, product pages and a validated review form.",
    caseStudy: {
      challenge: "My first complete React and TypeScript project: a product catalog that behaves like a real app, with routing, data loading, search and forms, built without a UI library.",
      approach: [
        "TypeScript in strict mode with no any; form types are inferred from the Zod schema.",
        "A reusable, generic useFetch hook that cancels outdated requests.",
        "A loading, error and empty state for every screen.",
        "A review form with React Hook Form and Zod: errors appear after a field is touched and invalid fields are marked with aria-invalid.",
        "Nested routes with React Router and a shared layout, styles in CSS Modules, deployed on Vercel."
      ],
      result: "Almost two hundred products from the public DummyJSON API, live on Vercel, with the source code on GitHub."
    },
    deliverables: [
      "TypeScript in strict mode, form types inferred from the Zod schema",
      "Reusable generic useFetch hook that cancels outdated requests",
      "Search by name and category filter with an empty state and reset",
      "Product pages with image gallery, discount, rating and stock",
      "Accessible review form with React Hook Form and Zod",
      "Responsive layout in CSS Modules, no UI libraries, deployed on Vercel"
    ],
    liveUrl: "https://react-product-catalog-ecru.vercel.app/",
    codeUrl: "https://github.com/oleksandr-vyshnevskyi/react-product-catalog"
  },

  {
    id: 20,
    slug: "domek",
    title: "Domek — Apartment Booking Platform",
    type: "Full-stack Web App",
    stack: [
      "Next.js",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "Better Auth",
      "Tailwind CSS",
      "TanStack Query",
      "Vitest",
      "Playwright",
      "GitHub Actions"
    ],
    year: "2026",
    client: "Personal project",
    image: "images/Domek.webp",
    gallery: [
      {
        type: "image",
        src: "images/Domek1.webp"
      },
      {
        type: "image",
        src: "images/Domek2.webp"
      },
      {
        type: "image",
        src: "images/Domek3.webp"
      },
      {
        type: "image",
        src: "images/Domek4.webp"
      },
      {
        type: "image",
        src: "images/Domek5.webp"
      }
    ],
    brief: "A full-stack marketplace for short stays in Poland: guests search and book apartments and houses, hosts publish listings and confirm requests, and an admin moderates the catalogue. The interface is in Polish.",
    caseStudy: {
      challenge: "My first full-stack project, built like a production app: real accounts and roles, a database, bookings that can never overlap, tests on every level and a public demo anyone can try.",
      approach: [
        "No double bookings: the overlap check and the insert run in one serializable transaction, retried automatically on a write conflict.",
        "Three roles (guest, host, admin) with Zod validation and session, role and ownership checks on the server in every action.",
        "Search by city, dates and guests with filters, sorting and pagination, all kept in the URL, so every search can be shared and survives a refresh.",
        "Server Components read data directly; TanStack Query only refreshes the availability calendar after a booking.",
        "A protected public demo: one-click guest and host accounts, no editing or uploads, and a daily Vercel Cron job that resets demo bookings.",
        "Tested on three levels: 39 unit and component tests with Vitest and Testing Library, an end-to-end booking flow with Playwright on a separate Neon database branch, and CI on GitHub Actions on every push."
      ],
      result: "A finished booking marketplace live on Vercel with 25 listings in 6 cities, Lighthouse mobile scores of 96–98 for performance and 100 for accessibility, best practices and SEO, and the source code on GitHub."
    },
    deliverables: [
      "Overlap-safe bookings in a serializable transaction with retries",
      "Guest, host and admin roles checked on the server in every action",
      "Search with filters, sorting and pagination, all stored in the URL",
      "Host dashboard: listings, photo uploads and booking requests",
      "Protected public demo with a daily Cron reset",
      "39 unit and component tests, a Playwright end-to-end test and CI on GitHub Actions",
      "Lighthouse mobile: 96–98 performance, 100 accessibility, best practices and SEO"
    ],
    liveUrl: "https://domek-six.vercel.app/",
    codeUrl: "https://github.com/oleksandr-vyshnevskyi/domek"
  },

  {
    id: 21,
    slug: "halny-barbering",
    title: "Halny — Barbershop Website",
    type: "Website · Booking flow",
    stack: [
      "Next.js",
      "TypeScript",
      "GSAP",
      "Lenis",
      "SCSS Modules"
    ],
    year: "2026",
    client: "Concept project",
    image: "images/Halny.webp",
    gallery: [
      {
        type: "image",
        src: "images/Halny1.webp"
      },
      {
        type: "image",
        src: "images/Halny2.webp"
      },
      {
        type: "image",
        src: "images/Halny3.webp"
      },
      {
        type: "image",
        src: "images/Halny4.webp"
      },
      {
        type: "image",
        src: "images/Halny5.webp"
      }
    ],
    brief: "An editorial website in Polish for a fictional barbershop with two locations, with scroll-driven motion and a complete online booking flow: front-end and API validation, no database (concept project).",
    caseStudy: {
      challenge: "Build the kind of site small businesses really order: a strong visual identity, plus a booking flow a customer can finish in a minute.",
      approach: [
        "A 5-step booking panel: location → service → barber → date and time → details. Steps that are already chosen are skipped.",
        "Time slots are generated from each location's opening hours and the service duration; bookings are simulated, no data is stored.",
        "Every \"Book\" button can pre-select a location, a service or a barber.",
        "The same validation runs in the browser and in the API route.",
        "The confirmation screen gives an .ics file for any calendar app.",
        "Preloader, split-text reveals, a pinned horizontal gallery and a hover preview that follows the cursor; everything is responsive and respects reduced motion."
      ],
      result: "A complete multi-page site with a booking flow, live on Vercel, source code on GitHub."
    },
    deliverables: [
      "5-step booking panel with a live summary and total price",
      "Time slots from opening hours and service duration",
      "Shared validation in the browser and in the API route",
      "Calendar export as an .ics file",
      "GSAP and Lenis motion: preloader, split text, pinned gallery",
      "Responsive layouts with reduced-motion support"
    ],
    liveUrl: "https://halny-barbering.vercel.app/",
    codeUrl: "https://github.com/oleksandr-vyshnevskyi/halny-barbering"
  },

  {
    id: 24,
    slug: "oponyplus",
    title: "OponyPlus — Tyre Shop Website",
    type: "Local Business Website",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "next-intl", "GSAP", "Lenis", "Vitest", "GitHub Actions"],
    year: "2026",
    client: "Concept project · Local tyre shop in Warsaw",
    image: "images/OponyPlus.webp",
    gallery: [
      { type: "image", src: "images/OponyPlus1.webp" },
      { type: "image", src: "images/OponyPlus2.webp" },
      { type: "image", src: "images/OponyPlus3.webp" },
      { type: "image", src: "images/OponyPlus4.webp" },
      { type: "image", src: "images/OponyPlus5.webp" },
    ],
    brief: "A website for a local tyre shop in Warsaw: customers check an indicative price for their car, see what the shop does and when it is open, and find the way there. Interface in Polish, Ukrainian and English; the brand, address and phone number are fictional (concept project).",
    caseStudy: {
      challenge: "Most calls to a tyre shop are the same questions: how much, how long, do I need to book. The site should answer them before the phone rings — it saves the customer a call and the mechanic's time in peak season.",
      approach: [
        "The price list and quote rules live in one pricing module that feeds the calculator, the service list and the assistant demo, so prices never disagree.",
        "Rules such as \"balancing is included with a tyre change\" or \"a tyre change and a wheel swap exclude each other\" sit in that module, not in the UI.",
        "Open / closed status is calculated in Warsaw time with Intl.DateTimeFormat and rendered on the client only, to avoid a hydration mismatch; spring and autumn seasons have longer hours.",
        "The calculator uses real radio buttons and checkboxes styled as cards, so it works with a keyboard and a screen reader without extra ARIA.",
        "Three languages with localized URLs via next-intl, per-locale metadata and hreflang, TireShop and FAQPage structured data.",
        "GSAP with SplitText animates the headings, the tyre spins with the scroll and Lenis smooths scrolling; with reduced motion all of it is switched off."
      ],
      result: "A three-language site with a price calculator, live opening status and an assistant demo; pricing and opening-hours logic covered by 23 unit tests, CI on every push, live on Vercel."
    },
    deliverables: [
      "Price calculator: vehicle, services, rim size and type, extras, receipt with total and work time",
      "Seven services with starting prices; photo preview follows the cursor on desktop",
      "Assistant demo with four scripted conversations, prices from the pricing module",
      "Live open / closed status in Warsaw time with seasonal hours",
      "Polish, Ukrainian and English with localized URLs",
      "Unit tests (Vitest) and CI with type check, tests and build"
    ],
    liveUrl: "https://oponyplus.vercel.app/",
    codeUrl: "https://github.com/oleksandr-vyshnevskyi/oponyplus"
  },

  {
    id: 1,
    slug: "nations-on-fire",
    title: "Nations On Fire",
    type: "Church / Event Landing Page",
    stack: ["HTML", "CSS", "JavaScript", "GSAP"],
    year: "2023",
    country: "Poland",
    client: "Christian Ministry · Nations On Fire",
    image: "images/NationsOnFire.webp",
    gallery: [
      { type: "image", src: "images/NationsOnFire1.webp" },
      { type: "image", src: "images/NationsOnFire2.webp" },
      { type: "image", src: "images/NationsOnFire3.webp" },
      { type: "image", src: "images/NationsOnFire4.webp" },
      { type: "image", src: "images/NationsOnFire9.webp" },
      { type: "image", src: "images/NationsOnFire5.webp" },
      { type: "image", src: "images/NationsOnFire6.webp" },
      { type: "image", src: "images/NationsOnFire7.webp" },
      { type: "image", src: "images/NationsOnFire8.webp" },
      { type: "image", src: "images/NationsOnFire10.webp" },
    ],
    brief: "A multi-page website for Nations On Fire — a Polish Christian missionary movement, featuring video hero, event listings, media gallery, and support/donation flow.",
    deliverables: [
      "Video background hero section",
      "Events listing page",
      "Media page",
      "Church/NOF info sections",
      "Support & donation CTA",
      "Responsive multi-page structure"
    ],
    liveUrl: "https://oleksandr-vyshnevskyi.github.io/Nations-On-Fire-git.io/"
  },

  {
    id: 2,
    slug: "kaas-kitchens",
    title: "KAAS Kitchens",
    type: "Business Landing Page",
    stack: ["HTML", "CSS", "JavaScript"],
    year: "2025",
    country: "Kazakhstan",
    client: "Furniture & Kitchen Business",
    image: "images/KAAS.webp",
    gallery: [
      { type: "image", src: "images/KAAS8.webp" },
      { type: "image", src: "images/KAAS6.webp" },
      { type: "image", src: "images/KAAS4.webp" },
      { type: "image", src: "images/KAAS3.webp" },
      { type: "image", src: "images/KAAS5.webp" },
      { type: "image", src: "images/KAAS2.webp" },
      { type: "image", src: "images/KAAS1.webp" },
    ],
    brief: "A multi-page landing site for KAAS Kitchens — a Kazakhstan-based furniture company selling custom kitchens and wardrobes, with showroom locations and a callback form.",
    deliverables: [
      "Multi-page structure (kitchens, wardrobes, showrooms, about)",
      "Product catalogue UI",
      "Contact & consultation CTA",
      "Social media integration (WhatsApp, Instagram, TikTok)",
      "Responsive layout"
    ],
    review: {
      text: "Excellent work!",
      author: "Kaitimbet",
      initials: "KA",
      stars: 5,
      platform: "Fiverr",
      country: "Kazakhstan"
    },
    liveUrl: "https://oleksandr-vyshnevskyi.github.io/KAAS.github.io/"
  },

  {
    id: 3,
    slug: "htp-group",
    title: "HTP Group — IT Consulting",
    type: "Corporate Landing Page",
    stack: ["HTML", "CSS", "JavaScript"],
    year: "2025",
    country: "United States",
    client: "High Tech Pros Group Inc.",
    image: "images/HTP.webp",
    gallery: [
      { type: "image", src: "images/HTP1.webp" },
      { type: "image", src: "images/HTP2.webp" },
      { type: "image", src: "images/HTP5.webp" },
      { type: "image", src: "images/HTP4.webp" },
      { type: "image", src: "images/HTP3.webp" },
    ],
    brief: "A multi-page corporate website for HTP Group Inc. — a US IT staffing, offshore development, payrolling, and billing services company operating since 1997.",
    deliverables: [
      "Multi-page site (Home, Services, About, Contact)",
      "IT expertise & tech stack section",
      "Offshore development services",
      "Payrolling & billing services sections",
      "Phone CTA & LinkedIn integration"
    ],
    review: {
      text: "I had a great experience working with Oleksandr. He was professional, knowledgeable, and attentive to my needs throughout the process. I truly appreciate his hard work and would highly recommend Oleksandr to anyone looking for website design and development services!",
      author: "Igor K.",
      role: "President, Brains Workgroup, Inc.",
      initials: "IK",
      stars: 5,
      platform: "LinkedIn",
      country: "United States"
    },
    review2: {
      text: "Oleksandr truly impressed with an attention to detail and coding expertise that exceeded expectations. His proactive communication and ability to deliver on time made working with him a seamless experience. A fantastic choice in website development!",
      author: "Igor K.",
      platform: "Fiverr"
    },
    liveUrl: "https://oleksandr-vyshnevskyi.github.io/HTP.github.io/"
  },

  {
    id: 22,
    slug: "iml-technology",
    title: "IML Technology — Industrial Automation Landing",
    type: "Corporate Landing Page",
    stack: ["HTML", "SCSS", "JavaScript", "Gulp"],
    year: "2023",
    country: "Poland",
    client: "MATSIM Sp. z o.o. · IML automation for injection moulding",
    platform: "Upwork",
    image: "images/IML.webp",
    gallery: [
      { type: "image", src: "images/IML1.webp" },
      { type: "image", src: "images/IML2.webp" },
      { type: "image", src: "images/IML3.webp" },
      { type: "image", src: "images/IML4.webp" },
    ],
    brief: "A landing page for MATSIM's IML technology — side-entry robots that place in-mould labels during injection moulding. I designed it and built it in Polish and English, around the product's key selling points and a direct line to the company's engineers.",
    deliverables: [
      "Own design and responsive layout",
      "Polish and English versions",
      "Technology sections: direct drives and modular construction",
      "Animated key-figure counters",
      "Scroll-reveal animations",
      "Contact CTAs with engineers' phone numbers, map and social links"
    ],
    review: {
      text: "Everything went very well and smoothly. There is nothing to improve. Well done! I would recommend this guy to anyone.",
      author: "MATSIM Sp. z o.o.",
      stars: 5,
      platform: "Upwork",
      country: "Poland"
    },
    liveUrl: "https://oleksandr-vyshnevskyi.github.io/IMLwebsite.github.io/"
  },

  {
    id: 23,
    slug: "crm-calendar",
    title: "CRM Calendar — AI SaaS Landing",
    type: "SaaS Landing Page",
    stack: ["HTML", "Tailwind CSS", "JavaScript", "GSAP", "ScrollTrigger", "Swiper", "SplitType"],
    year: "2025",
    country: "Italy",
    client: "SaaS startup · AI marketing calendar",
    platform: "Fiverr",
    image: "images/CRM.webp",
    gallery: [
      { type: "image", src: "images/CRM1.webp" },
      { type: "image", src: "images/CRM2.webp" },
      { type: "image", src: "images/CRM3.webp" },
      { type: "image", src: "images/CRM4.webp" },
    ],
    brief: "A landing page for an AI tool that builds a brand's email and SMS campaign calendar in minutes. A repeat order from the same client: I designed the page and built it with placeholder content for the client to fill in.",
    deliverables: [
      "Own design and responsive layout",
      "Hero image slider (Swiper)",
      "Text and scroll animations with GSAP, ScrollTrigger and SplitType",
      "Feature accordion",
      "Four-tier pricing section",
      "Footer with newsletter form"
    ],
    review: {
      text: "Oleksandr is very nice to work with. Everything was done very quickly and the quality was very good.",
      author: "Ivan D.",
      stars: 5,
      platform: "Fiverr",
      country: "Italy"
    },
    liveUrl: "https://oleksandr-vyshnevskyi.github.io/CRM.github.io/"
  },

  {
    id: 4,
    slug: "casehug",
    title: "CaseHug — CS2 Skin Platform",
    type: "Gaming / E-commerce Landing",
    stack: ["HTML", "CSS", "JavaScript"],
    year: "2025",
    country: "Global",
    client: "CS2 Skin Trading Platform",
    image: "images/CaseHyg.webp",
    gallery: [
      { type: "image", src: "images/CaseHyg1.webp" },
      { type: "image", src: "images/CaseHyg2.webp" },
      { type: "image", src: "images/CaseHyg3.webp" },
      { type: "image", src: "images/CaseHyg4.webp" },
    ],
    brief: "A promo landing page for CaseHug — a CS2 skin case-opening and trading platform, featuring top skins, hot cases, daily rewards, and a partner team section.",
    deliverables: [
      "Hero with promo CTA (+20% bonus)",
      "Top skins & hot cases listings",
      "Daily cases reward section",
      "Official esports partner banner",
      "Live support & instant platform UI",
      "Steam login integration link"
    ],
    review: {
      text: "Great work and very professional! Highly recommend!",
      author: "Skip P.",
      initials: "SK",
      stars: 5,
      platform: "Fiverr",
      country: "United Kingdom"
    },
    liveUrl: "https://oleksandr-vyshnevskyi.github.io/CaseHyg.github.io/"
  },

  {
    id: 5,
    slug: "taskflow",
    title: "TaskFlow — Planning & Time Management App",
    type: "Full-stack Web App",
    stack: [
      "React",
      "TypeScript",
      "NestJS",
      "Prisma",
      "PostgreSQL",
      "TanStack Query",
      "Zod",
      "SCSS Modules",
      "Vitest",
      "Playwright"
    ],
    year: "2026",
    client: "Personal project",
    image: "images/TaskFlow.webp",
    gallery: [
      {
        type: "image",
        src: "images/TaskFlow1.webp"
      },
      {
        type: "image",
        src: "images/TaskFlow2.webp"
      },
      {
        type: "image",
        src: "images/TaskFlow3.webp"
      },
      {
        type: "image",
        src: "images/TaskFlow4.webp"
      },
      {
        type: "image",
        src: "images/TaskFlow5.webp"
      }
    ],
    brief: "A full-stack planner that connects long-term goals with everyday tasks: it suggests what to do today, forecasts whether you will make it, and turns plain-language notes into structured tasks. Available in Polish, English and Ukrainian.",
    caseStudy: {
      challenge: "Planning apps are either simple to-do lists or rigid systems. I wanted one tool that works for any horizon, from today to several years ahead, without forcing anyone into a strict method.",
      approach: [
        "Monorepo (pnpm): React SPA, NestJS REST API and two shared packages — Zod contracts used by both client and server, and a domain package of pure, tested algorithms.",
        "Daily planning algorithms: task scoring and priority, a day plan that fits tasks into free time like a knapsack problem, deadline forecasts from your real pace, and automatic correction of time estimates.",
        "AI features behind one LLM layer with swappable providers (Anthropic, OpenAI-compatible, local Ollama): turning a sentence into a task, splitting a goal into steps, and a summary of the past period.",
        "Goals → projects → tasks hierarchy, recurring tasks, a focus timer, progress analytics, calendar sync via ICS links and push notifications.",
        "JWT auth with password reset and rate limiting, a one-click demo account, and the API proxied through Vercel to a Docker service on Render.",
        "409 automated tests in 90 files (Vitest), end-to-end tests with Playwright, and lint, type check and tests on GitHub Actions on every push."
      ],
      result: "A working planner live on Vercel with a demo account. The source code is private for now."
    },
    deliverables: [
      "Day plan, priorities and deadline forecast from pure, tested algorithms",
      "AI task parsing and goal breakdown with swappable LLM providers",
      "Goals, projects, recurring tasks, timer and progress analytics",
      "Calendar sync, push notifications, PL / EN / UK interface",
      "Shared Zod contracts between React and NestJS in a pnpm monorepo",
      "409 unit and integration tests, Playwright e2e, CI on GitHub Actions"
    ],
    liveUrl: "https://taskflow-beige-gamma.vercel.app/"
  },

  {
    id: 6,
    slug: "restaurant-business",
    title: "Restaurant Business",
    type: "Restaurant Landing Page",
    stack: ["HTML", "CSS", "JavaScript"],
    year: "2023",
    client: "Concept project",
    platform: "Personal",
    image: "images/Restaurant.webp",
    gallery: [
      { type: "image", src: "images/Restaurant1.webp" },
      { type: "image", src: "images/Restaurant2.webp" },
      { type: "image", src: "images/Restaurant3.webp" },
      { type: "image", src: "images/Restaurant4.webp" },
    ],
    brief: "A Russian-language restaurant landing page featuring the brand story, food gallery, menu stats, and a table reservation CTA.",
    deliverables: [
      "Full-screen hero with reservation CTA",
      "Brand story section",
      "Dish gallery grid",
      "Menu stats (drinks, food, snacks)",
      "Table booking form",
      "Responsive design"
    ],
    liveUrl: "https://oleksandr-vyshnevskyi.github.io/Restaurant-Busienss.github.io/"
  },

  {
    id: 7,
    slug: "digital-journalism-csa",
    title: "Digital Journalism & CSA",
    type: "Editorial / Interactive Article",
    stack: ["HTML", "CSS", "JavaScript"],
    year: "2025",
    country: "Europe",
    client: "Academic Project · Journalism",
    image: "images/SexualAssault.webp",
    gallery: [
      { type: "image", src: "images/SexualAssault2.webp" },
      { type: "image", src: "images/SexualAssault1.webp" },
      { type: "image", src: "images/SexualAssault3.webp" },
      { type: "image", src: "images/SexualAssault4.webp" }
    ],
    brief: "A long-form digital journalism project exploring ethics of reporting on child sexual assault, combining survivor storytelling, research, and trauma-informed UX.",
    deliverables: [
      "Long-form editorial layout",
      "Multi-section scroll navigation",
      "Survivor story presentation system",
      "Responsive typography & content hierarchy",
      "Data & research sections"
    ],
    liveUrl: "https://oleksandr-vyshnevskyi.github.io/SexualAssault.github.io/"
  },

  {
    id: 8,
    slug: "levantine-collective",
    title: "Levantine Collective",
    type: "Editorial / Landing Page",
    stack: ["HTML", "CSS", "JavaScript"],
    year: "2025",
    country: "United Kingdom",
    client: "Cultural Creative Collective · London",
    image: "images/LevantineCollective.webp",
    gallery: [
      { type: "image", src: "images/LevantineCollective3.webp" },
      { type: "image", src: "images/LevantineCollective2.webp" },
      { type: "image", src: "images/LevantineCollective1.webp" },
      { type: "image", src: "images/LevantineCollective4.webp" },
    ],
    brief: "A cultural landing page for The Levantine Collective — a London-based creative community celebrating Levantine identity through art, story, and community, featuring an interactive quiz and video section.",
    deliverables: [
      "Brand-focused editorial UI",
      "Interactive cultural quiz",
      "Embedded video section (Tatreez)",
      "Responsive layout",
      "Multi-page navigation structure"
    ],
    liveUrl: "https://oleksandr-vyshnevskyi.github.io/LevantineCollective.github.io/"
  },

  {
    id: 9,
    slug: "vr-lounge",
    title: "VR Lounge",
    type: "Landing Page",
    stack: ["HTML", "CSS", "JavaScript", "GSAP"],
    year: "2023",
    country: "United States",
    client: "VR Entertainment Business",
    platform: "Fiverr",
    image: "images/VRLounge.webp",
    gallery: [
      { type: "image", src: "images/VRLounge1.webp" },

    

    ],
    brief: "A conversion-focused landing page for a real VR lounge business, showcasing attractions with pricing, photo gallery, FAQ, and a waiver page.",
    deliverables: [
      "Hero section with animated CTA",
      "Attractions & pricing cards",
      "Real photo gallery",
      "FAQ accordion",
      "Waiver subpage",
      "Responsive layout"
    ],
    liveUrl: "https://oleksandr-vyshnevskyi.github.io/VRLounge2.github.io/"
  },

  {
    id: 10,
    slug: "swiperoulette",
    title: "SwipeRoulette — Chat App",
    type: "Web App",
    stack: ["HTML", "CSS", "JavaScript"],
    year: "2025",
    country: "Global",
    client: "Social Chat App",
    image: "images/Chat0.webp",
    gallery: [
      { type: "image", src: "images/Chat1.webp" },
      { type: "image", src: "images/Chat2.webp" },
      { type: "image", src: "images/Chat3.webp" },
      { type: "image", src: "images/Chat4.webp" },

    ],
    brief: "A full-featured random chat web app UI — SwipeRoulette — with gender/region filters, subscription plans, user profiles, and an online counter.",
    deliverables: [
      "Chat interface with message list",
      "User profile & edit system",
      "Gender & region filter UI",
      "Subscription / pricing plans",
      "Authentication modals (Sign In / Register)"
    ],
    review: {
      text: "Excellent work and good communication, professional approach to project. Looking forward to working on future projects!",
      author: "Selw P.",
      initials: "SP",
      stars: 5,
      platform: "Fiverr",
      country: "Poland"
    },
    liveUrl: "https://oleksandr-vyshnevskyi.github.io/Chat.github.io/"
  },

  {
    id: 11,
    slug: "matrix-technology",
    title: "Matrix Technology",
    type: "Business / Product Landing Page",
    stack: ["HTML", "CSS", "JavaScript"],
    year: "2023",
    country: "Poland",
    client: "Matrix Technology · VR/5D Attractions",
    platform: "Direct",
    image: "images/Matrix.webp",
    gallery: [
      { type: "image", src: "images/Matrix1.webp" },
      { type: "image", src: "images/Matrix2.webp" },
      { type: "image", src: "images/Matrix3.webp" },
      { type: "image", src: "images/Matrix4.webp" },

    ],
    brief: "A corporate product website for Matrix Technology — a Polish company manufacturing VR and 5D attraction capsules for shopping malls, with a product catalogue and about section.",
    deliverables: [
      "Video hero section",
      "Product catalogue (VR/5D capsules)",
      "Stats & brand growth counters",
      "Contact page"
    ],
    liveUrl: "http://matrix.dreamerstudio.pl/"
  },

  {
    id: 12,
    slug: "qbl",
    title: "QBL — Industrial Storage Systems",
    type: "B2B Landing Page",
    stack: ["HTML", "CSS", "JavaScript"],
    year: "2023",
    country: "Poland",
    client: "Industrial Equipment Manufacturer",
    image: "images/QBL.webp",
    gallery: [
      { type: "image", src: "images/QBL1.webp" },
      { type: "image", src: "images/QBL2.webp" },
      { type: "image", src: "images/QBL3.webp" },
      { type: "image", src: "images/QBL4.webp" },
      { type: "image", src: "images/QBL5.webp" },
      { type: "image", src: "images/QBL6.webp" },
      { type: "image", src: "images/QBL7.webp" },

    ],
    brief: "A multi-page B2B website for an industrial storage and shelving systems company, featuring a full product catalogue, references, technology, and advantages sections.",
    deliverables: [
      "Multi-page B2B structure",
      "Product catalogue (storage, drying, shop display systems)",
      "Full-width banner sections",
      "Contact & login UI"
    ],
    liveUrl: "https://oleksandr-vyshnevskyi.github.io/QBL.github.io/"
  },

  {
    id: 13,
    slug: "dream-apart",
    title: "Dream Apart",
    type: "Apartment Booking Platform",
    stack: ["HTML", "CSS", "JavaScript"],
    year: "2023",
    country: "Poland",
    client: "Vacation Rental Platform",
    image: "images/DreamApart.webp",
    gallery: [
      { type: "image", src: "images/DreamApart1.webp" },
      { type: "image", src: "images/DreamApart2.webp" },
      { type: "image", src: "images/DreamApart3.webp" },
      { type: "image", src: "images/DreamApart4.webp" },
      { type: "image", src: "images/DreamApart5.webp" },
      { type: "image", src: "images/DreamApart6.webp" },
      { type: "image", src: "images/DreamApart7.webp" },
      { type: "image", src: "images/DreamApart8.webp" },
      { type: "image", src: "images/DreamApart9.webp" },
      { type: "image", src: "images/DreamApart10.webp" },
     

    ],
    brief: "A Polish vacation apartment booking platform UI with location/guests search, map view, filters, and a ski-resort-focused property listing.",
    deliverables: [
      "Search bar with location, dates & guest count",
      "Property listing cards with ski amenity icons",
      "Map integration placeholder",
      "Filter UI",
      "Promo code & discount banner"
    ],
    liveUrl: "https://oleksandr-vyshnevskyi.github.io/DreamApart/"
  },

  {
    id: 14,
    slug: "skicarv",
    title: "SkiCarv",
    type: "Service Booking Landing Page",
    stack: ["HTML", "CSS", "JavaScript"],
    year: "2025",
    country: "Poland",
    client: "Ski School & Equipment Rental",
    image: "images/Ski.webp",
    gallery: [
      { type: "image", src: "images/Ski1.webp" },
      { type: "image", src: "images/Ski2.webp" },
      { type: "image", src: "images/Ski3.webp" },
      { type: "image", src: "images/Ski4.webp" },
      { type: "image", src: "images/Ski5.webp" },
      { type: "image", src: "images/Ski6.webp" },
      { type: "image", src: "images/Ski7.webp" },

    ],
    brief: "A Polish ski school and equipment rental booking page, featuring lesson type selector, slope chooser, participant counter, and an equipment rental calculator.",
    deliverables: [
      "Lesson type & slope selector UI",
      "Adults / children counter with equipment toggle",
      "Booking inquiry form",
      "Social media links",
      "Responsive layout"
    ],
    liveUrl: "https://oleksandr-vyshnevskyi.github.io/Ski-Carv.github.io/"
  },

  {
    id: 15,
    slug: "karma-hair-transplant",
    title: "KARMA Hair Transplant",
    type: "Medical / Business Landing Page",
    stack: ["HTML", "CSS", "JavaScript"],
    year: "2023",
    country: "Germany",
    client: "KARMA Hair · Munich Hair Transplant Clinic",
    platform: "Fiverr",
    image: "images/KARMA.webp",
    gallery: [
      { type: "image", src: "images/KARMA1.webp" },
      { type: "image", src: "images/KARMA2.webp" },
      { type: "image", src: "images/KARMA3.webp" },
      { type: "image", src: "images/KARMA4.webp" },


    ],
    brief: "A German-language medical landing page for KARMA Hair — a Munich hair transplant clinic offering Turkish-standard FUE procedures, with before/after comparison, team, FAQ, and appointment booking.",
    deliverables: [
      "Medical service hero with appointment CTA",
      "Before/after comparison section",
      "Team & specialist profiles",
      "Blog with sidebar variations",
      "FAQ section",
      "Contact & map section",
      "Multi-page blog structure"
    ],
    liveUrl: "https://oleksandr-vyshnevskyi.github.io/karma-hair.github.io/"
  },

  {
    id: 16,
    slug: "finsweet",
    title: "Finsweet — Eco NGO Website",
    type: "NGO / Non-Profit Landing Page",
    stack: ["HTML", "CSS", "JavaScript"],
    year: "2023",
    client: "Concept project",
    platform: "Personal",
    image: "images/Finsweet.webp",
    gallery: [
      { type: "image", src: "images/Finsweet1.webp" },
      { type: "image", src: "images/Finsweet2.webp" },
      { type: "image", src: "images/Finsweet3.webp" },
      { type: "image", src: "images/Finsweet4.webp" },
      { type: "image", src: "images/Finsweet5.webp" },
      { type: "image", src: "images/Finsweet6.webp" },
      { type: "image", src: "images/Finsweet7.webp" },
      { type: "image", src: "images/Finsweet8.webp" },
      { type: "image", src: "images/Finsweet9.webp" },
      { type: "image", src: "images/Finsweet10.webp" }
  
     

    ],
    brief: "A Finsweet-style premium agency website built as an environmental NGO concept — featuring tree planting stats, donation flow, project showcase, supporter logos, and a blog.",
    deliverables: [
      "Hero with live stats (trees planted, donations)",
      "Mission & about sections",
      "Project showcase grid",
      "Donation allocation pie chart",
      "Blog with multi-layout support",
      "Volunteer & donate CTA"
    ],
    liveUrl: "https://oleksandr-vyshnevskyi.github.io/finsweetwebsiteoleksandr.github.io/home.html"
  }

];