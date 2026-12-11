import type { ProfessionalMilestone } from "./types";

export const PROFESSIONAL_MILESTONES: ProfessionalMilestone[] = [
  {
    id: "foundations",
    slug: "foundations",
    route: "basecamp",
    campNumber: "BASE CAMP 00",
    chapterTitle: "The Foundations",
    organization: "Shared Base Camp",
    role: "Education, Early Leadership & Commercial Curiosity",
    period: "2014 – 2021",
    location: "Gorakhpur & Noida",
    elevationLabel: "BASE CAMP · SHARED ORIGIN",
    focusAreas: [
      "Early Leadership",
      "Commercial Curiosity",
      "Creative Execution",
      "Team Sports Discipline",
      "Problem Solving",
    ],
    summary:
      "Both routes begin here — the shared base camp of education, captaincy, creative direction, and early curiosity that shaped how I build and explore.",
    context:
      "Before stepping into high-growth startups, my foundation was formed across classrooms, basketball courts, and student-led creative initiatives at Surmount International School (Gorakhpur) and Amity University (Noida, B.A. in Tourism Administration, CGPA 7.3/10).",
    challenge:
      "Learning how to rally peers around shared goals without formal authority — whether organizing an annual cultural fest's design identity, competing in state-level basketball, or pitching ideas in college innovation contests.",
    approach: [
      "Took ownership early: served as elected School Captain, House Captain, and School & College Basketball Team Captain.",
      "Blended creative execution with structure by leading the Design Team for Amity University's annual cultural fest.",
      "Tested structured problem-solving in competitive environments, winning First Prize in the college-level Andro Invento innovation competition.",
    ],
    contribution: [
      "Led school and house student leadership bodies as elected School Captain and House Captain.",
      "Captained school and college basketball squads across zonal, CBSE cluster, and UPBA Youth (U16) state tournaments.",
      "Directed branding and creative execution as Design Team Lead for the annual college cultural fest.",
    ],
    metrics: [
      {
        value: "7.3 / 10",
        label: "Undergraduate CGPA",
        detail: "B.A. in Tourism Administration, Amity University (2018–2021)",
      },
      {
        value: "1st Prize",
        label: "Andro Invento Competition",
        detail: "College-level innovation challenge",
      },
      {
        value: "4th Place",
        label: "UPBA Youth State & CBSE Cluster",
        detail: "Competitive basketball captaincy",
      },
    ],
    fieldNote: {
      text: "Every major professional habit I rely on today — reading a room, aligning people under pressure, and staying curious about why things work — started long before my first corporate title.",
      isDraft: true,
      draftPrompt:
        "Editable reflection draft — replace with your own personal note from school or college days.",
    },
    connections: [
      {
        targetSlug: "athlete",
        targetRoute: "personal",
        targetTitle: "The Athlete",
        bridgeNote:
          "Basketball captaincy at school and college directly shaped my leadership style in high-tempo operating roles.",
      },
    ],
    flag: {
      id: "foundations",
      label: "BASE CAMP",
      sublabel: "FOUNDATIONS",
      primaryColor: "#182B36",
      secondaryColor: "#EAE6DC",
      accentColor: "#FF7628",
      emblemType: "foundations",
    },
    coords: {
      x: 0.0,
      z: 9.0,
      ledgeRadius: 1.5,
      flagOffset: [0.85, -0.35],
      cameraPosition: [0.6, 4.4, 15.6],
      cameraTarget: [0.0, 2.0, 8.2],
      journalCameraPosition: [-2.4, 4.4, 15.2],
      journalCameraTarget: [0.8, 2.1, 8.2],
    },
  },
  {
    id: "frontrow",
    slug: "frontrow",
    route: "professional",
    campNumber: "CAMP 01",
    chapterTitle: "Understanding People",
    organization: "FrontRow",
    role: "Business Development Associate",
    period: "May 2021 – November 2021",
    location: "Bengaluru",
    elevationLabel: "WEST FACE · CAMP 01",
    focusAreas: [
      "Customer Acquisition",
      "Customer Understanding",
      "Sales",
      "Lead Prioritisation",
      "Funnel Conversion",
    ],
    summary:
      "First-principles immersion into customer psychology, high-volume sales conversations, and disciplined pipeline conversion.",
    context:
      "FrontRow operated in consumer ed-tech, connecting learners with celebrity-led creative courses. Conversion depended heavily on understanding learner intent in real time and matching the right pitch to each prospect's motivation.",
    challenge:
      "Converting a high daily volume of inbound and outbound prospects consistently while identifying which leads deserved focused follow-up and improving execution discipline across the sales pod.",
    approach: [
      "Handled 100+ daily customer engagements, treating every call as direct primary research into objections, motivations, and decision triggers.",
      "Built structured lead prioritisation and outreach workflows so high-intent opportunities received timely, tailored follow-through.",
      "Tracked daily KPIs and instituted a tighter operating cadence across a four-member sales execution group.",
    ],
    contribution: [
      "Individually generated ₹1.5 lakh in monthly revenue while exceeding monthly targets by 10%.",
      "Managed 100+ daily customer interactions across the conversion funnel.",
      "Led four-member sales execution and helped standardize performance management workflows to raise team productivity.",
    ],
    metrics: [
      {
        value: "₹1.5L",
        label: "Monthly Revenue Generated",
        detail: "Prioritizing high-intent learner opportunities",
      },
      {
        value: "100+",
        label: "Daily Customer Engagements",
        detail: "Direct insight into buyer intent & objections",
      },
      {
        value: "+10%",
        label: "Above Monthly Targets",
        detail: "Sustained via KPI tracking & operating cadence",
      },
      {
        value: "4-Member",
        label: "Sales Execution Pod Led",
        detail: "Standardized workflows & performance tracking",
      },
    ],
    fieldNote: {
      text: "Speaking with a hundred customers a day removes every illusion you have about funnels on a spreadsheet. Growth starts with listening to why someone hesitates.",
      isDraft: true,
      draftPrompt:
        "Editable reflection draft — customize with a specific customer conversation or lesson from FrontRow.",
    },
    connections: [
      {
        targetSlug: "observer",
        targetRoute: "personal",
        targetTitle: "The Observer",
        bridgeNote:
          "Sharp observation — noticing subtle cues in people and framing — connects my photography habit with customer discovery.",
      },
    ],
    flag: {
      id: "frontrow",
      label: "FRONTROW",
      sublabel: "CAMP 01",
      primaryColor: "#182B36",
      secondaryColor: "#F8F7F4",
      accentColor: "#FF7628",
      logoAssetPath: "/logos/frontrow.svg",
      emblemType: "company-wordmark",
    },
    coords: {
      x: -4.1,
      z: 6.8,
      ledgeRadius: 1.25,
      flagOffset: [-0.65, -0.25],
      cameraPosition: [-7.8, 5.4, 12.2],
      cameraTarget: [-3.9, 3.3, 6.4],
      journalCameraPosition: [-9.2, 5.6, 12.6],
      journalCameraTarget: [-2.6, 3.4, 6.2],
    },
  },
  {
    id: "furlenco-category",
    slug: "furlenco-category",
    route: "professional",
    campNumber: "CAMP 02",
    chapterTitle: "Learning to Build",
    organization: "Furlenco",
    role: "Category Analyst",
    period: "June 2022 – December 2024 (Furlenco Tenure)",
    location: "Bengaluru",
    elevationLabel: "WEST FACE · CAMP 02",
    focusAreas: [
      "Demand Planning",
      "Category Management",
      "Merchandising",
      "Inventory Optimisation",
      "Growth Analytics",
      "Pricing",
    ],
    summary:
      "Mastering the commercial engine beneath a consumer subscription business: inventory capital, city-level demand, merchandising, and KPI visibility.",
    context:
      "Furlenco operates an asset-heavy furniture subscription and rental business across 17+ Indian cities. Because physical furniture inventory represents significant capital (₹20 Cr in managed assets), small improvements in utilization, availability, and merchandising directly impact unit economics.",
    challenge:
      "Balancing city-wise customer demand against finite inventory supply, improving category yield without causing stockouts, and replacing fragmented reporting with dependable KPI visibility.",
    approach: [
      "Built city-wise demand planning and capacity forecasting models to align supply availability with conversion peaks across 17+ cities.",
      "Analysed SKU and category performance to uncover merchandising levers that lifted category yield.",
      "Automated KPI dashboards for ongoing business reviews across pricing, acquisition, conversion, and inventory health.",
    ],
    contribution: [
      "Contributed to driving 90% asset utilization across ₹20 Cr of furniture inventory through capacity planning and cross-functional coordination.",
      "Identified merchandising opportunities through performance analysis, contributing to an approximately 12% uptick in category yield.",
      "Built automated KPI tracking dashboards and owned category-level visibility across pricing, conversion, and availability.",
    ],
    metrics: [
      {
        value: "90%",
        label: "Inventory Utilization",
        detail: "Optimised across ₹20 Cr of furniture assets",
      },
      {
        value: "~12%",
        label: "Category Yield Improvement",
        detail: "Driven by merchandising & performance analysis",
      },
      {
        value: "17+",
        label: "Cities Planned",
        detail: "City-wise demand & inventory availability forecasting",
      },
    ],
    fieldNote: {
      text: "Category analytics taught me that a business is an interconnected system — pricing, supply placement, merchandising, and conversion all pull on the same rope.",
      isDraft: true,
      draftPrompt:
        "Editable reflection draft — refine with your perspective on transitioning from analytics to business building.",
    },
    connections: [
      {
        targetSlug: "experimenter",
        targetRoute: "personal",
        targetTitle: "The Experimenter",
        bridgeNote:
          "Hands-on category and furniture-rental economics later sparked entrepreneurial concepts like Float.",
      },
    ],
    flag: {
      id: "furlenco-category",
      label: "FURLENCO",
      sublabel: "CATEGORY",
      primaryColor: "#145A64",
      secondaryColor: "#F8F7F4",
      accentColor: "#FFB647",
      logoAssetPath: "/logos/furlenco.svg",
      emblemType: "company-wordmark",
    },
    coords: {
      x: -5.9,
      z: 4.5,
      ledgeRadius: 1.25,
      flagOffset: [-0.65, -0.25],
      cameraPosition: [-10.0, 7.1, 9.8],
      cameraTarget: [-5.5, 4.9, 4.2],
      journalCameraPosition: [-11.4, 7.3, 10.2],
      journalCameraTarget: [-4.1, 4.9, 4.0],
    },
  },
  {
    id: "furlenco-growth",
    slug: "furlenco-growth",
    route: "professional",
    campNumber: "CAMP 03",
    chapterTitle: "Owning Growth",
    organization: "Furlenco",
    businessUnit: "UNLMTD & Furlenco Store",
    role: "Assistant Growth Manager",
    period: "June 2022 – December 2024 (Furlenco Tenure)",
    location: "Bengaluru",
    elevationLabel: "WEST FACE · CAMP 03",
    focusAreas: [
      "Business Ownership",
      "Growth Strategy",
      "Customer Acquisition",
      "Monetisation",
      "Conversion Optimisation",
      "Partnerships",
      "Cross-Functional Execution",
      "Subscription Models",
    ],
    summary:
      "Transitioning from analysing business performance to owning P&L-critical growth — reviving UNLMTD subscriptions and scaling Furlenco Store.",
    context:
      "After building a strong foundation in category analytics within Furlenco, I stepped into owning growth execution for UNLMTD (Furlenco's flagship subscription business unit) alongside commercial expansion for Furlenco Store.",
    challenge:
      "Reviving and scaling the UNLMTD subscription unit from a small base (50 subscriptions) while simultaneously raising ARPU, improving inside-sales conversion, unlocking ₹5 Cr of slow-moving inventory, and coordinating Product, Marketing, and Supply teams.",
    approach: [
      "Reworked pricing architecture and monetisation strategy to lift ARPU from ₹4,300 to ₹5,400 while doubling subscription volume.",
      "Built multi-channel acquisition engines: partnership-led GTM initiatives (~150 subscriptions/month) plus retargeting and cross-business-unit conversion (~40 monthly subscriptions).",
      "Redesigned end-to-end purchase flows and restructured inside-sales workflows while leading a four-member sales team, lifting CVR from 7% to 15%.",
      "Diagnosed demand gaps and applied targeted pricing optimisation to unlock ₹5 Cr of slow-moving inventory and scale Furlenco Store to ₹80 lakh monthly revenue.",
    ],
    contribution: [
      "Owned growth strategy and cross-functional execution across Product, Marketing, and Supply for the UNLMTD subscription revival (recognised with Furlenco's yearly Spotlight Award).",
      "Led a four-member inside-sales team through workflow restructuring that doubled conversion rates (7% → 15%).",
      "Drove partnership GTM, retargeting/cross-BU conversion funnels, pricing experiments, and Furlenco Store revenue expansion.",
    ],
    metrics: [
      {
        value: "50 → 800",
        label: "UNLMTD Subscriptions Scaled",
        detail: "2x subscription growth across cross-functional execution",
      },
      {
        value: "+26%",
        label: "ARPU Increase",
        detail: "₹4,300 → ₹5,400 through pricing & monetisation strategy",
      },
      {
        value: "7% → 15%",
        label: "Inside-Sales Conversion (~2x)",
        detail: "Restructured workflows & 4-member sales team",
      },
      {
        value: "₹80L / mo",
        label: "Furlenco Store Revenue",
        detail: "Plus ₹5 Cr slow-moving inventory unlocked",
      },
      {
        value: "150 + 40",
        label: "Monthly Acquisition Channels",
        detail: "~150 via partnerships/GTM & ~40 via retargeting/cross-BU",
      },
      {
        value: "Spotlight",
        label: "Yearly Spotlight Award",
        detail: "Recognised for reviving the UNLMTD subscription business",
      },
    ],
    comparisons: [
      {
        label: "UNLMTD Subscription Scale",
        beforeLabel: "Starting Base",
        beforeValue: 50,
        afterLabel: "Scaled Volume",
        afterValue: 800,
        unit: "subs",
        deltaText: "16x BU scale",
      },
      {
        label: "Average Revenue Per User (ARPU)",
        beforeLabel: "Before",
        beforeValue: 4300,
        afterLabel: "After",
        afterValue: 5400,
        unit: "₹",
        deltaText: "+26% lift",
      },
      {
        label: "Inside-Sales Conversion Rate",
        beforeLabel: "Before",
        beforeValue: 7,
        afterLabel: "After",
        afterValue: 15,
        unit: "%",
        deltaText: "~2x CVR",
      },
    ],
    fieldNote: {
      text: "Reviving UNLMTD was the inflection point where analysis stopped being an output and became a decision engine. Owning a number forces clarity across product, pricing, supply, and people.",
      isDraft: true,
      draftPrompt:
        "Editable reflection draft — replace with your personal reflection on winning the Spotlight Award and scaling UNLMTD.",
    },
    connections: [
      {
        targetSlug: "storyteller",
        targetRoute: "personal",
        targetTitle: "The Storyteller",
        bridgeNote:
          "Positioning a subscription offering so customers immediately grasp its value borrows directly from narrative craft.",
      },
      {
        targetSlug: "experimenter",
        targetRoute: "personal",
        targetTitle: "The Experimenter",
        bridgeNote:
          "Shipping pricing, GTM, and store experiments inside Furlenco mirrors how I test independent venture ideas.",
      },
    ],
    flag: {
      id: "furlenco-growth",
      label: "UNLMTD",
      sublabel: "FURLENCO",
      primaryColor: "#FF7628",
      secondaryColor: "#182B36",
      accentColor: "#FFB647",
      logoAssetPath: "/logos/unlmtd.svg",
      emblemType: "company-wordmark",
    },
    coords: {
      x: -4.8,
      z: 2.6,
      ledgeRadius: 1.2,
      flagOffset: [-0.6, -0.2],
      cameraPosition: [-8.8, 8.7, 7.8],
      cameraTarget: [-4.5, 6.7, 2.4],
      journalCameraPosition: [-10.2, 8.9, 8.2],
      journalCameraTarget: [-3.1, 6.7, 2.2],
    },
  },
  {
    id: "yocket",
    slug: "yocket",
    route: "professional",
    campNumber: "CAMP 04",
    chapterTitle: "Solving Complexity",
    organization: "Yocket",
    role: "Category Manager",
    period: "February 2025 – July 2025",
    location: "Mumbai",
    elevationLabel: "WEST FACE · CAMP 04",
    focusAreas: [
      "Operational Efficiency",
      "Customer Experience",
      "Partner Management",
      "Fulfilment",
      "Customer Research",
    ],
    summary:
      "Untangling high-touch fulfilment complexity — cutting delivery cost by 80% while lifting partner quality to 4.4/5 through operational design and customer research.",
    context:
      "Yocket serves international-education aspirants navigating high-stakes study-abroad decisions. Service delivery depends heavily on partner quality, predictable fulfilment workflows, and crisp product positioning.",
    challenge:
      "Delivery costs were elevated due to process inefficiencies, partner execution quality lacked standardisation, and category positioning needed stronger grounding in real student feedback.",
    approach: [
      "Audited end-to-end fulfilment processes to diagnose structural cost leaks and redesign operational workflows.",
      "Standardised partner onboarding, quality-control checkpoints, and stakeholder alignment routines across the partner network.",
      "Synthesised qualitative and quantitative insights from 100+ customer conversations into actionable product-positioning and acquisition recommendations.",
    ],
    contribution: [
      "Delivered an 80% reduction in delivery costs through root-cause diagnosis and workflow optimisation.",
      "Raised partner quality ratings to 4.4 / 5 via structured onboarding and quality-control standards.",
      "Converted primary research from 100+ customers into concrete category, product-positioning, and acquisition decisions.",
    ],
    metrics: [
      {
        value: "-80%",
        label: "Delivery Cost Reduction",
        detail: "Process inefficiency diagnosis & workflow redesign",
      },
      {
        value: "4.4 / 5",
        label: "Partner Quality Rating",
        detail: "Standardised onboarding & quality control",
      },
      {
        value: "100+",
        label: "Customers Interviewed",
        detail: "Translated into positioning & acquisition insights",
      },
    ],
    fieldNote: {
      text: "Cost efficiency and customer experience are often framed as opposites. At Yocket, fixing broken operational handoffs improved both at the same time.",
      isDraft: true,
      draftPrompt:
        "Editable reflection draft — add your own note on operational design and customer discovery at Yocket.",
    },
    connections: [
      {
        targetSlug: "adventurer",
        targetRoute: "personal",
        targetTitle: "The Adventurer",
        bridgeNote:
          "Navigating messy operational constraints feels a lot like adapting to changing terrain and weather on a trek.",
      },
    ],
    flag: {
      id: "yocket",
      label: "YOCKET",
      sublabel: "CAMP 04",
      primaryColor: "#E85D2A",
      secondaryColor: "#F8F7F4",
      accentColor: "#182B36",
      logoAssetPath: "/logos/yocket.svg",
      emblemType: "company-wordmark",
    },
    coords: {
      x: -3.6,
      z: 1.4,
      ledgeRadius: 1.15,
      flagOffset: [-0.55, -0.2],
      cameraPosition: [-7.5, 10.3, 6.2],
      cameraTarget: [-3.3, 8.4, 1.3],
      journalCameraPosition: [-9.0, 10.5, 6.6],
      journalCameraTarget: [-2.0, 8.4, 1.1],
    },
  },
  {
    id: "rapido",
    slug: "rapido",
    route: "professional",
    campNumber: "CAMP 05",
    chapterTitle: "Scaling Ecosystems",
    organization: "Rapido",
    role: "City Manager — Supply Side, Auto",
    period: "July 2025 – January 2026",
    location: "Mumbai",
    elevationLabel: "WEST FACE · CAMP 05",
    focusAreas: [
      "Marketplace Growth",
      "Supply Acquisition",
      "Captain Onboarding",
      "Lifecycle Marketing",
      "Retention",
      "Incentive Optimisation",
      "Marketplace Economics",
      "Experimentation",
    ],
    summary:
      "Operating a live two-sided mobility marketplace in Mumbai — balancing captain earnings, retention, surge economics, and vendor execution.",
    context:
      "Managing Auto supply in Mumbai meant operating in a hyper-local, real-time two-sided marketplace where captain liquidity, ride acceptance rates, onboarding velocity, and earnings predictability directly govern marketplace health.",
    challenge:
      "Closing captain earnings gaps to improve Gross-to-Net conversion, growing active supply, reactivating dormant captains, and balancing surge pricing against ride acceptance across fluctuating city demand.",
    approach: [
      "Conducted primary ground research with 50+ Auto captains to uncover real earnings friction and churn triggers.",
      "Designed a Minimum Guarantee incentive framework to close earnings gaps and lift Gross-to-Net performance by ~7–10%.",
      "Optimised onboarding SOPs and vendor execution (across the supply vendor network) to expand active captain supply by 8%.",
      "Launched targeted lifecycle reactivation incentives achieving 60% dormant captain participation, and ran A/B tests on surge pricing and demand-generation levers to improve acceptance rates.",
    ],
    contribution: [
      "Owned Mumbai Auto supply-side metrics across acquisition, onboarding SOPs, vendor execution, retention, and incentive design.",
      "Improved Gross-to-Net by ~7–10%, grew active captains by 8%, and achieved 60% dormant captain reactivation.",
      "Ran 50+ primary captain interviews and surge pricing A/B tests to translate ground reality into marketplace economics.",
    ],
    metrics: [
      {
        value: "~10%",
        label: "Gross-to-Net Improvement",
        detail: "7–10% lift via Minimum Guarantee earnings design",
      },
      {
        value: "+8%",
        label: "Active Captains Growth",
        detail: "SOP design, onboarding & vendor execution",
      },
      {
        value: "60%",
        label: "Dormant Captain Reactivation",
        detail: "Targeted retention & reactivation incentives",
      },
      {
        value: "50+",
        label: "Captain Interviews",
        detail: "Primary field research informing marketplace levers",
      },
    ],
    fieldNote: {
      text: "A marketplace never behaves the way a dashboard predicts until you stand on the street and talk to the people powering it. Fifty captain conversations sharpened every pricing and incentive decision we shipped.",
      isDraft: true,
      draftPrompt:
        "Editable reflection draft — add your own firsthand story from Mumbai Auto supply operations.",
    },
    connections: [
      {
        targetSlug: "athlete",
        targetRoute: "personal",
        targetTitle: "The Athlete",
        bridgeNote:
          "Real-time marketplace ops shares the tempo of competitive sport — reading shifting conditions and adjusting fast.",
      },
      {
        targetSlug: "observer",
        targetRoute: "personal",
        targetTitle: "The Observer",
        bridgeNote:
          "Spending time in the field with 50+ captains mirrors the curiosity of observing everyday human stories up close.",
      },
    ],
    flag: {
      id: "rapido",
      label: "RAPIDO",
      sublabel: "CAMP 05",
      primaryColor: "#F9C935",
      secondaryColor: "#182B36",
      accentColor: "#101A22",
      logoAssetPath: "/logos/rapido.svg",
      emblemType: "company-wordmark",
    },
    coords: {
      x: -2.55,
      z: 0.6,
      ledgeRadius: 1.1,
      flagOffset: [-0.5, -0.18],
      cameraPosition: [-6.4, 11.8, 5.2],
      cameraTarget: [-2.3, 10.1, 0.5],
      journalCameraPosition: [-7.8, 12.0, 5.6],
      journalCameraTarget: [-1.1, 10.1, 0.4],
    },
  },
  {
    id: "masters-union",
    slug: "masters-union",
    route: "professional",
    campNumber: "CAMP 06",
    chapterTitle: "Connecting the Dots",
    organization: "Masters' Union",
    role: "PGP in Technology & Business Management",
    period: "2026 – Present",
    location: "Gurugram",
    isCurrentChapter: true,
    elevationLabel: "WEST FACE · CURRENT CHAPTER",
    focusAreas: [
      "Business Strategy",
      "Growth",
      "Technology",
      "Entrepreneurship",
      "Product Development",
    ],
    summary:
      "My current professional chapter — synthesizing 4+ years of operating experience across growth, category, and marketplace roles with technology, strategy, and venture building.",
    context:
      "Enrolled in the Postgraduate Programme in Technology & Business Management at Masters' Union (Gurugram) — an applied business environment built around practitioner-led strategy, product building, and real-world entrepreneurial execution.",
    challenge:
      "Stepping back from single-function execution to synthesize cross-industry operating patterns, sharpen strategic and technical depth, and build towards larger leadership and entrepreneurial bets.",
    approach: [
      "Applying hands-on lessons from FrontRow, Furlenco, Yocket, and Rapido to live business strategy, product, and venture-building challenges.",
      "Deepening fluency across product development, AI-enabled workflows, and modern growth systems.",
      "Actively collaborating with operators, founders, and peers to test new business hypotheses.",
    ],
    contribution: [
      "Currently in progress — this chapter will document verified academic projects, case competitions, product builds, and entrepreneurial work as they are completed.",
    ],
    metrics: [
      {
        value: "2026–",
        label: "Current Chapter",
        detail: "PGP in Technology & Business Management, Gurugram",
      },
      {
        value: "4+ yrs",
        label: "Prior Operating Context",
        detail: "Brought into strategy, product & venture challenges",
      },
    ],
    editableSpaces: [
      {
        title: "Academic & Strategy Projects",
        description:
          "Structured slot ready in src/content/professional.ts for verified Masters' Union strategy and product projects.",
      },
      {
        title: "Case Competitions & Applied Builds",
        description:
          "Structured slot ready for verified competition outcomes and business-building experiments as they happen.",
      },
    ],
    fieldNote: {
      text: "This camp is live. The notebook is open, the climb continues upward, and the next milestones are actively being built.",
      isDraft: true,
      draftPrompt:
        "Editable reflection draft — update as your Masters' Union projects and milestones unfold.",
    },
    connections: [
      {
        targetSlug: "experimenter",
        targetRoute: "personal",
        targetTitle: "The Experimenter",
        bridgeNote:
          "Masters' Union bridges my operator track directly with my personal drive to build products and brand experiments.",
      },
    ],
    flag: {
      id: "masters-union",
      label: "MASTERS' UNION",
      sublabel: "CURRENT",
      primaryColor: "#101A22",
      secondaryColor: "#FFB647",
      accentColor: "#FF7628",
      logoAssetPath: "/logos/masters-union.svg",
      emblemType: "company-wordmark",
    },
    coords: {
      x: -1.65,
      z: 0.15,
      ledgeRadius: 1.05,
      flagOffset: [-0.48, -0.15],
      cameraPosition: [-5.3, 13.1, 4.4],
      cameraTarget: [-1.4, 11.6, 0.1],
      journalCameraPosition: [-6.6, 13.3, 4.8],
      journalCameraTarget: [-0.3, 11.6, 0.0],
    },
  },
];
