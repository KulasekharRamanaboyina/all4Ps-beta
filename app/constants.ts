import {
  Megaphone,
  TrendingUp,
  PenTool,
  Search,
  Monitor,
  PieChart,
  Target,
  Zap,
  Coffee,
  Globe,
  MessageSquare,
  UserCheck,
  Magnet,
  Workflow,
  Send,
  Settings,
  Rocket,
  Shield,
} from "lucide-react";

import { Service, TeamMember, CaseStudy, JobPosition, BlogPost } from "./types";

/* ================= SERVICES ================= */

export const SERVICES: Service[] = [
  // ROW 1: BUILD AUTHORITY
  {
    id: "brand-strategy",
    title: "B2B Brand Strategy",
      navLabel: "B2B Brand Strategy",
      
    heroHighlight: "for Complex Industrial & Technology Businesses.",
    shortDescription:
      "Build a distinctive B2B brand strategy that defines your market position, strengthens differentiation, and aligns marketing with business goals",
    fullDescription:
      "Build a brand foundation that makes complex B2B value clear.",
    intro:
      "We help established robotics and industrial automation businesses define a differentiated market position, communicate technical value and build a consistent brand foundation. We also support specialist manufacturers and selected B2B technology firms with complex offers",
    titleCTA: { label: "Define Brand Strategy", link: "/contact" },
    features: [
      "Brand Positioning Strategy",
      "Competitive Market Analysis ",
      "Brand Messaging Framework",
      "Market Opportunity Mapping",
    ],
    outcomesHeading: "Expected Outcomes",
    outcomesHeadingMetrics: [
      { label: "Improved", value: "Brand Positioning" },
      { label: "Higher", value: "Customer Trust" },
    ],
    outComesHeadingImage: "/images/services/brand-identity.webp",
    iconName: "Target",
    caseStudyIds: ["unbox", "motherson"],
    bottomCTA: {
      heading: "Ready for a Real Plan?",
      subText: "Let's build a strategy that actually guides growth.",
      label: "Start Building",
      link: "/contact",
    },
  },
  {
    id: "positioning-messaging",
    title: "B2B Positioning & Messaging",
      navLabel: "Positioning & Messaging",
    heroHighlight: "for Complex Products",
    shortDescription:
      "Clarify your value proposition and turn complex B2B offerings into messaging that resonates with business and technical decision-makers",
    fullDescription:
      "Make complex products easier for buying teams to understand.",
    intro:
      "We help established robotics and industrial automation businesses clarify their market position and explain complex products to technical, operational and commercial buying groups. We also support specialist manufacturers and selected B2B technology firms with complex solutions",
    titleCTA: { label: "Clarify Positioning", link: "/contact" },
    features: [
      "Messaging Framework",
      "Positioning Strategy ",
      "Technical Value Communication ",
      "Sales Conversation Guides",
    ],
    outcomesHeading: "Expected Outcomes",
    outcomesHeadingMetrics: [
      { label: "Improved", value: "Buyer Understanding" },
      { label: "Stronger", value: "Brand Trust" },
    ],
    outComesHeadingImage: "/images/services/brand-identity.webp",
    iconName: "MessageSquare",
    caseStudyIds: ["motherson", "anscer"],
    bottomCTA: {
      heading: "Ready to Speak Clearly?",
      subText: "We align your B2B messaging to resolve pipeline roadblocks.",
      label: "Clarify Now",
      link: "/contact",
    },
  },
  {
    id: "thought-leadership",
    title: "B2B Thought Leadership",
     navLabel:"Thought Leadership",
    heroHighlight: "for Robotics & Industrial Brands.",
    shortDescription:
      "Build industry authority with executive insights, expert perspectives, and technical content that earns trust with B2B buyers",
   fullDescription:
  "Turn leadership expertise into buyer-relevant industry insight.",
   intro:
  "We help leaders in robotics, industrial automation and engineering businesses turn subject-matter expertise into credible industry insights that educate buying teams and build market authority. We also support selected B2B technology firms with complex solutions",
      titleCTA: { label: "Build Authority", link: "/contact" },
    features: [
      "Executive Narrative Development",
      "Technical Content Marketing",
      "Industry Speaking Opportunities ",
      "Keynote & Event Briefing",
    ],
    outcomesHeading: "Expected Outcomes",
    outcomesHeadingMetrics: [
      { label: "Greater", value: "Industry Authority" },
      { label: "Higher", value: "Audience Trust" },
    ],
    outComesHeadingImage: "/images/services/brand-identity.webp",
    iconName: "UserCheck",
    caseStudyIds: ["unbox"],
    bottomCTA: {
      heading: "Ready to Stand Out?",
      subText:
        "Position your leadership team as standard-setters in the market.",
      label: "Get Positioned",
      link: "/contact",
    },
  },
  {
    id: "content-marketing",
    title: "B2B Content Marketing",
    navLabel:"Content Marketing",
    heroHighlight: "Technical & Industrial Buyers.",
    shortDescription:
      "Educate B2B buyers with strategic blogs, case studies, and technical content that supports research and sales conversations",
    fullDescription:
      "Create content that helps technical buyers move from research to consideration.",
    intro:
      "We create content for robotics, industrial automation and engineering businesses that need to explain complex solutions, educate buying groups and support the sales journey. We also work with selected B2B SaaS and technology firms selling specialist solutions",
    titleCTA: { label: "Accelerate Content", link: "/contact" },
    features: [
      "B2B Content Marketing",
      "Technical Content Marketing",
      "Sales Enablement Content ",
      "Multi-Channel Distribution Strategy",
    ],
    outcomesHeading: "Expected Outcomes",
    outcomesHeadingMetrics: [
      { label: "Higher", value: "Buyer Engagement" },
      { label: "Stronger", value: "Sales Enablement" },
    ],
    outComesHeadingImage: "/images/services/content-marketing.webp",
    iconName: "PenTool",
    caseStudyIds: ["kloudlite", "anzo"],
    bottomCTA: {
      heading: "Ready to Create Content That Moves Buyers?",
      subText:
        "We create strategic B2B content that educates decision-makers, builds trust and supports your business growth.",
      label: "Start a Conversation",
      link: "/contact",
    },
  },

  // ROW 2: GENERATE DEMAND
  {
    id: "demand-generation",
    title: "B2B Demand Generation for",
    navLabel:"Demand Generation",
    heroHighlight: "Robotics & Industrial Businesses.",
    shortDescription:
      "Create and capture demand through targeted B2B campaigns that attract relevant buyers and generate qualified pipeline opportunities",
   fullDescription:
  "Build demand with the right buyers, not just more leads.",
   intro:
  "We help robotics and industrial automation companies reach relevant buying teams through targeted campaigns, useful content and coordinated demand programmes. For manufacturing and selected technology businesses, programmes are shaped around the audience, buying cycle and growth priority",
    titleCTA: { label: "Generate Inbound", link: "/contact" },
   features: [
  "ICP & Audience Strategy",
  "Integrated Campaign Planning",
  "Account-Based Programmes",
  "Lead Nurture & Conversion",
],
    outcomesHeading: "Expected Outcomes",
outcomesHeadingMetrics: [
  { label: "Stronger", value: "Market Demand" },
  { label: "Better", value: "Lead Quality" },
],
    outComesHeadingImage: "/images/services/growth-marketing.webp",
    iconName: "Workflow",
    caseStudyIds: ["unbox", "synergy"],
    bottomCTA: {
      heading: "Ready to Capture Real Demand?",
      subText:
        "Turn commercial strategy into high-intent inbound opportunities.",
      label: "Book a Strategy Call",
      link: "/contact",
    },
  },
  {
    id: "abm",
    title: "Account-Based Marketing",
    navLabel:"Thought Leadership",
    heroHighlight: "That Wins Enterprise Accounts.",
    shortDescription:
      "Engage high-value target accounts with personalized campaigns aligned to buying committees, account priorities, and sales goals",
    fullDescription:
      "Identify the accounts that matter most, understand their buying groups and create personalised engagement strategies that move high-value B2B relationships forward.We combine ICP mapping, account research, personalized content, demand generation and marketing automation to engage the right decision-makers. Our ABM approach helps B2B technology, robotics and automation companies reach target accounts, strengthen engagement and generate qualified pipeline.",
    intro:
      "We help B2B technology, robotics and industrial businesses identify high-value accounts, engage key decision-makers and build meaningful relationships through personalised marketing strategies",
    titleCTA: { label: "Launch ABM Campaigns", link: "/contact" },
    features: [
      "Target Account Selection",
      "Buying-Group Mapping",
      "Account Personalisation",
      "Multi-Channel Engagement",
    ],
    outcomesHeading: "Expected Outcomes",
   outcomesHeadingMetrics: [
  { label: "Higher", value: "Account Engagement" },
  { label: "Stronger", value: "Enterprise Relationships" },
],
    outComesHeadingImage: "/images/services/growth-marketing.webp",
    iconName: "Target",
    caseStudyIds: ["unbox", "anscer"],
    bottomCTA: {
      heading: "Ready to Target Key Accounts?",
      subText:
        "We help your team engage priority accounts through personalised, multi-channel ABM campaigns.",
      label: "Discuss Your Target Accounts",
      link: "/contact",
    },
  },
  {
    id: "campaign-execution",
    title: "Campaign Execution",
    navLabel:"Thought Leadership",
    heroHighlight: "That Converts Prospects Into Opportunities.",
    shortDescription:
      "Plan, launch, and optimize multi-channel B2B campaigns across paid media, email, and other channels to convert buyer interest",
    fullDescription:
      "Deliver multi-channel campaigns that convert prospects into qualified opportunities.",
    intro:
      "Deliver multi-channel campaigns that engage prospects, nurture buyer journeys, and convert interest into qualified business opportunities",
    titleCTA: { label: "Run Campaigns", link: "/contact" },
    features: [
      "Campaign Management",
      "Lead Nurture Workflows",
      "Performance Optimization",
      "Budget Optimization & Allocation",
    ],
    outcomesHeading: "Expected Outcomes",
    outcomesHeadingMetrics: [
      { label: "Higher", value: "Qualified Opportunities" },
      { label: "Improved", value: "Conversion Rates" },
    ],
    outComesHeadingImage: "/images/services/growth-marketing.webp",
    iconName: "Send",
    caseStudyIds: ["xpstays", "synergy"],
    bottomCTA: {
      heading: "Ready to Deploy Campaigns?",
      subText: "Let us run your paid search, paid social, and lead flows.",
      label: "Deploy Now",
      link: "/contact",
    },
  },
  {
    id: "marketing-automation",
    title: "Marketing Automation",
    navLabel:"Thought Leadership",
    heroHighlight: "That Generates Qualified Leads.",
    shortDescription:
      "Connect CRM and marketing workflows to nurture leads, streamline follow-ups, and support consistent buyer engagement",
    fullDescription:
      "Create automated marketing workflows that generate qualified leads and improve efficiency.",
    intro:
      "Create automated marketing workflows that generate qualified leads, improve operational efficiency, and accelerate business growth.",
    titleCTA: { label: "Optimize Automation", link: "/contact" },
    features: [
      "Marketing Automation Services",
      "Lead Nurturing Workflows",
      "CRM & Tech Stack Integration",
      "Automated Sequence Implementation",
    ],
    outcomesHeading: "Expected Outcomes",
    outcomesHeadingMetrics: [
      { label: "Higher", value: "Qualified Leads" },
      { label: "Improved", value: "Marketing Efficiency" },
    ],
    outComesHeadingImage: "/images/services/growth-marketing.webp",
    iconName: "Settings",
    caseStudyIds: ["kloudlite"],
    bottomCTA: {
      heading: "Ready to Automate Growth?",
      subText: "We configure, clean, and sync your B2B tech stack.",
      label: "Automate Now",
      link: "/contact",
    },
  },

  // ROW 3: ACCELERATE GROWTH
  {
    id: "seo-visibility",
    title: "SEO & Search Visibility",
    navLabel:"Thought Leadership",
    heroHighlight: "That Drives Qualified Traffic.",
    shortDescription:
      "Improve organic search visibility with B2B keyword strategy, technical SEO, and content optimization that attracts relevant buyers",
    fullDescription:
      "Increase search visibility with strategic B2B SEO and Technical SEO.",
    intro:
      "Improve rankings and attract qualified traffic with data-driven SEO strategies designed to increase visibility and generate business opportunities",
    titleCTA: { label: "Optimize SEO", link: "/contact" },
    features: [
      "B2B SEO Strategy",
      "Technical SEO Optimization",
      "Keyword Research & Content Strategy",
      "Organic CTR Enhancement Audits",
    ],
    outcomesHeading: "Expected Outcomes",
    outcomesHeadingMetrics: [
      { label: "Higher", value: "Search Visibility" },
      { label: "Increased", value: "Organic Traffic" },
    ],
    outComesHeadingImage: "/images/services/seo-sem.webp",
    iconName: "Search",
    caseStudyIds: ["synergy", "anzo"],
    bottomCTA: {
      heading: "Ready to Dominate Search?",
      subText: "Show up in high-intent keyword directories and search queries.",
      label: "Boost Visibility",
      link: "/contact",
    },
  },
  {
    id: "website-optimisation",
    title: "Website Optimisation",
    navLabel:"Thought Leadership",
    heroHighlight: "That Drives Business Growth.",
    shortDescription:
      "Improve website experience, landing pages, and conversion paths to turn relevant B2B traffic into enquiries and opportunities",
    fullDescription:
      "Transform your website into a high-converting platform for sustainable business growth.",
    intro:
      "Transform your website into a high-converting platform that attracts qualified visitors, improves user experience, and supports sustainable business growth",
    titleCTA: { label: "Optimize Website", link: "/contact" },
    features: [
      "Website Performance Optimization",
      "Landing Page Optimization",
      "User Experience (UX) Enhancement",
      "Form Friction & Drop-Off Analysis",
    ],
    outcomesHeading: "Expected Outcomes",
    outcomesHeadingMetrics: [
      { label: "Higher", value: "Website Conversions" },
      { label: "Improved", value: "Website Performance" },
    ],
    outComesHeadingImage: "/images/services/web-designing.webp",
    iconName: "Monitor",
    caseStudyIds: ["anzo", "panchayath"],
    bottomCTA: {
      heading: "Ready to Convert Traffic?",
      subText: "Turn your website into a high-performance sales asset.",
      label: "Optimize Conversion",
      link: "/contact",
    },
  },
  {
    id: "analytics-reporting",
    title: "Analytics & Reporting",
    navLabel:"Thought Leadership",
    heroHighlight: "That Drives Smarter Growth Decisions.",
    shortDescription:
      "Track marketing performance, campaign attribution, and pipeline contribution through actionable dashboards and reporting",
    fullDescription:
      "Measure marketing performance with actionable insights that drive smarter growth decisions.",
    intro:
      "Measure marketing performance with actionable insights, custom dashboards, and ROI reporting that support data-driven business growth",
    titleCTA: { label: "Configure Analytics", link: "/contact" },
    features: [
      "GA4 & Attribution Setup",
      "Custom Performance Dashboards",
      "Pipeline & ROI Reporting",
      "Pipeline Bottleneck Diagnostics",
    ],
    outcomesHeading: "Expected Outcomes",
    outcomesHeadingMetrics: [
      { label: "Improved", value: "Pipeline Visibility" },
      { label: "Higher", value: "Marketing ROI" },
    ],
    outComesHeadingImage: "/images/services/marketing-strategy.webp",
    iconName: "PieChart",
    caseStudyIds: [],
    bottomCTA: {
      heading: "Ready to Measure Outcomes?",
      subText: "Trace pipeline sourcing back to marketing touches.",
      label: "Setup Attribution",
      link: "/contact",
    },
  },
  {
    id: "gtm-execution",
    title: "GTM Execution",
    navLabel:"Thought Leadership",
    heroHighlight: "That Drives Successful Product Launches.",
    shortDescription:
      "Bring products and solutions to market with coordinated positioning, launch campaigns, demand generation, and sales enablement",
    fullDescription:
      "We execute go-to-market strategies that connect positioning, messaging, demand generation and sales activation to help B2B technology, robotics and automation companies enter markets and accelerate growth.",
    intro:
      "Execute go-to-market strategies that help B2B technology, robotics and automation companies reach the right markets, generate demand, and accelerate product adoption",
    titleCTA: { label: "Run GTM", link: "/contact" },
    features: [
      "Go-to-Market Strategy",
      "Product Launch Planning",
      "Market Expansion Programs",
      "Sales Team Enablement Toolkits",
    ],
    outcomesHeading: "Expected Outcomes",
    outcomesHeadingMetrics: [
      { label: "Stronger", value: "Product Adoption" },
      { label: "Higher", value: "Market Demand" },
    ],
    outComesHeadingImage: "/images/services/marketing-strategy.webp",
    iconName: "Rocket",
    caseStudyIds: ["motherson"],
    bottomCTA: {
      heading: "Ready to Launch?",
      subText: "Let's validate and scale your product's commercial footprint.",
      label: "Launch GTM",
      link: "/contact",
    },
  },
];

/* ================= TEAM ================= */

export const TEAM: TeamMember[] = [
  {
    id: "1",
    name: "K.Pavani",
    role: "Founder & CEO",
    bio: "Founded all4Ps because she hated corporate buzzwords.",
    sarcasticFact: "Allergic to buzzwords.",
    imageUrl: "/images/Team_Members/Pavani.webp",
  },
  {
    id: "2",
    name: "K.Tejeswini",
    role: "Co-founder & COO",
    bio: "Obsessed with charts that go up and to the right.",
    sarcasticFact: "Designs systems, not screens.",
    imageUrl: "/images/Team_Members/Tejeswini.webp",
  },
  {
    id: "3",
    name: "Siddhik Gagguturu",
    role: "Head, Business Development",
    bio: "Making B2B not look boring since 2015.",
    sarcasticFact: "Builds trust before pipelines.",
    imageUrl: "/images/Team_Members/siddik.webp",
  },
  {
    id: "4",
    name: "Shweta Kaushal",
    role: "Lead, UI/UX",
    bio: "Making B2B not look boring since 2015.",
    sarcasticFact: "Turns interfaces into experiences.",
    imageUrl: "/images/Team_Members/shweta.webp",
  },
  {
    id: "5",
    name: "P.V.L Supraja",
    role: "Brand Manager",
    bio: "Builds things that work. Fixes things you broke.",
    sarcasticFact: "Protects brand intent.",
    imageUrl: "/images/Team_Members/Supraja.webp",
  },
  {
    id: "6",
    name: "R.Kulasekhar",
    role: "Founder’s Office",
    bio: "Making B2B not look boring since 2015.",
    sarcasticFact: "Turns chaos into clarity.",
    imageUrl: "/images/Team_Members/Kulasekhar.webp",
  },
  {
    id: "7",
    name: "B.Kumari",
    role: "SEO Specialist",
    bio: "Builds things that work. Fixes things you broke.",
    sarcasticFact: "Talks to Google.",
    imageUrl: "/images/Team_Members/Kumari.webp",
  },
];

/* ================= CASE STUDIES ================= */

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "motherson",
    client: "ROBIS MOTHERSON",
    description:
  "ROBIS Motherson worked on building a go-to-market foundation for its robotics business. The engagement included brand architecture and naming, product positioning, marketing strategy, ideal customer profile definition, product launch readiness, and business planning for FY2026.",
  challenge: `ROBIS Motherson needed a clear go-to-market foundation to support the commercialization of its robotics offerings beyond internal automation requirements.

The focus was on defining market positioning, identifying target customer segments, establishing product positioning, and preparing a structured strategy for external growth.`,    
  challengeImage: "/images/portfolio/motherson.webp",
    industry: "Robotics",
    title:
      "Discover how all4Ps supported ROBIS Motherson with brand architecture, product positioning, ICP definition and GTM planning for its robotics business.",
    result: "FY26 GTM Strategy Launched",
    category: "GTM & Marketing Strategy",
   performanceMetrics: [
  { value: "Scalable", label: "Brand system built" },
  { value: "100%", label: "Shift to market-ready offerings" },
  { value: "<6 ", label: "Months to GTM readiness" },
  { value: "Global", label: "Product launch enabled" },
],

    pillars: [
  {
    title: "GTM & Marketing Strategy",
    points: [
      "Developed marketing strategy and defined the ideal customer profile (ICP).",
      "Created a go-to-market roadmap to support commercialization.",
    ],
  },
  {
    title: "Brand Architecture & Product Positioning",
    points: [
      "Developed brand architecture and naming for product offerings.",
      "Defined positioning across five product lines and architected 33 SKUs.",
    ],
  },
  {
    title: "Product Launch Readiness",
    points: [
      "Prepared technical datasheets and a business strategy deck for FY2026.",
      "Supported IWS 2025 global brand activation and launch planning.",
    ],
  },
],
    systemicResult:
      "We established a market ready go to market foundation that brought clarity to positioning, structured execution, and aligned teams to support ROBIS’ global commercialization journey.",
    imageUrl: "/images/portfolio/motherson-hero.webp",
  },
  {
    id: "anscer",
    client: "ANSCER ROBOTICS",
    description:
      "ANSCER Robotics is an industrial automation company focused on delivering advanced robotics solutions for complex manufacturing environments. Operating across India and the United States, the company designs and deploys robotic systems that help manufacturers improve operational efficiency, consistency, and scalability. ANSCER works closely with industrial clients to replace manual and semi-automated processes with intelligent, future-ready automation solutions.",
    challenge:
  "ANSCER Robotics needed a clear market narrative to strengthen its brand presence across India and the United States. The company also aimed to generate qualified leads from relevant industries, reach key decision-makers, and align marketing activities with sales priorities to support pipeline growth.",
    challengeImage: "/images/portfolio/anscer.webp",
    industry: "Robotics",
    title: "How ANSCER Robotics Strengthened Its Market Credibility",
    result: "Supported $1M lead conversion",
    category: "End to End Marketing",
    performanceMetrics: [
      {
        value: "$1M+",
        label: "Revenue Generated Through Lead Conversion",
      },
      {
        value: "75%",
        label: "Increase in Marketing Leads",
      },
      {
        value: "65%",
        label: "Growth in social engagement",
      },
      {
        value: "25%",
        label: "Rise in website traffic",
      },
    ],
    pillars: [
      {
        title: "Content & Product Marketing",
        points: [
          "Developed case studies, blogs, brochures, and product collaterals to clearly communicate value.",
          "Strengthened product marketing for flagship offerings to support sales conversations.",
        ],
      },
      {
        title: "Digital Experience & SEO",
        points: [
          "Optimized website structure and content to reflect refined positioning and messaging.",
          "Improved organic visibility and discoverability through SEO best practices.",
        ],
      },
      {
        title: "PR & Media Outreach",
        points: [
          "Built PR narratives to enhance brand credibility and industry presence.",
          "Secured media touchpoints to support awareness and thought leadership.",
        ],
      },
      {
        title: "Social Media & Content Distribution",
        points: [
          "Defined social media strategy aligned with brand and business goals.",
          "Created consistent, high-quality content to drive engagement and visibility.",
        ],
      },
      {
        title: "Growth Marketing & Sales Alignment",
        points: [
          "Designed growth initiatives focused on lead quality and pipeline impact.",
          "Aligned marketing efforts closely with sales priorities and targets.",
        ],
      },
      {
        title: "Events Planning & Marketing",
        points: [
          "Planned and executed marketing support for key industry events and exhibitions.",
          "Enabled lead generation and brand visibility at high-impact forums.",
        ],
      },
    ],
    systemicResult:
      "We established a clear market foundation that improved positioning, structured marketing execution, and enabled consistent commercial engagement across regions.",
    imageUrl: "/images/portfolio/anscer-hero.webp",
  },
  {
    id: "unbox",
    client: "UNBOX ROBOTICS",
    description:
      "Unbox Robotics is an industrial automation company specializing in robotics solutions for logistics and warehouse operations. Based in Pune, the company focuses on building intelligent robotic systems that enable faster order processing, improved accuracy, and scalable automation for high-volume fulfillment environments. Unbox works with enterprises looking to modernize warehouse operations and adopt next-generation automation technologies.",
    challenge:
      "Unbox Robotics needed a clear brand foundation to support early-stage growth and market visibility. While the technology and vision were strong, the brand required clearer identity, structured messaging, and consistent communication across channels. The engagement focused on defining the brand strategy and visual identity, aligning digital touchpoints with the new positioning, and enabling the internal team with frameworks for consistent marketing execution.",
    challengeImage: "/images/portfolio/unbox.webp",
    industry: "Robotics",
    title: "Established a Scalable Brand Foundation.",
    result: "~40% uplift in social & web traffic",
    category: "Social Media",
    performanceMetrics: [
      {
        value: "Marketing",
        label: "System established",
      },
      {
        value: "2×",
        label: "Improvement in brand clarity",
      },
      {
        value: "50%+",
        label: "Lift in social media engagement",
      },
      {
        value: "100%",
        label: "Digital touchpoint alignment",
      },
    ],
    pillars: [
      {
        title: "Brand Strategy",
        points: [
          "Conducted a brand discovery workshop to define brand persona and personality.",
          "Developed a comprehensive marketing strategy aligned with business goals.",
        ],
      },
      {
        title: "Visual Identity & Brand Assets",
        points: [
          "Created a complete brand kit including brochure, business card templates, and launch video.",
          "Ensured visual consistency across all core brand touchpoints.",
        ],
      },
      {
        title: "Content & Social Media Framework",
        points: [
          "Designed a structured social media framework with monthly plans and content calendars.",
          "Developed blogs and LinkedIn content to support ongoing brand communication.",
        ],
      },
      {
        title: "Website Messaging Alignment",
        points: [
          "Updated website content to reflect the new brand positioning and narrative.",
          "Aligned messaging to support clarity, consistency, and conversion.",
        ],
      },
    ],
    systemicResult:
      "We established a strong brand and marketing foundation that clarified messaging, structured communication, and supported confident enterprise engagement.",
    imageUrl: "/images/portfolio/unbox-hero.webp",
  },
  {
    id: "anzo",
    client: "Anzo Controls",
    description:
      "Anzo Controls is an industrial automation and robotics company based in Delhi, specializing in designing and implementing automation solutions for manufacturing and industrial operations. The company helps businesses improve efficiency, control, and scalability by integrating reliable, intelligent automation systems tailored to operational needs.",
    challenge:
      "Anzo Controls needed to strengthen its online presence and improve visibility in a competitive industrial automation market. The engagement focused on leveraging content marketing to build credibility, enhance discoverability, and attract relevant decision-makers, ultimately supporting sustained brand awareness and qualified lead generation.",
    challengeImage: "/images/portfolio/anzo.webp",
    industry: "Robotics",
    title: "Empowering teams to build sustainable digital visibility",
    result: "~30% uplift in social & web traffic",
    category: "Content Marketing",
    performanceMetrics: [
      {
        value: "Improved",
        label: "Digital visibility achieved",
      },
      {
        value: "2 ",
        label: "SEO-optimized blogs/month delivered",
      },
      {
        value: "100%",
        label: "SEO-ready blog templates deployed",
      },
      {
        value: "Internal",
        label: "Team enabled for content creation",
      },
    ],

    pillars: [
      {
        title: "SEO Content Production",
        points: [
          "Delivered two SEO-optimized blogs every month focused on relevant industrial keywords.",
          "Drafted and supported publishing to ensure consistency and quality.",
        ],
      },
      {
        title: "Content Structure & Templates",
        points: [
          "Created reusable blog templates covering keywords, URLs, meta tags, and headings.",
          "Standardized content structure to improve SEO performance and scalability.",
        ],
      },
      {
        title: "SEO Enablement & Training",
        points: [
          "Trained the internal team on SEO content creation and insight gathering.",
          "Enabled teams to independently plan and contribute high-quality content.",
        ],
      },
      {
        title: " Publishing & Optimization Support",
        points: [
          "Assisted with blog publishing and on-page optimization.",
          "Ensured content aligned with SEO best practices and visibility goals.",
        ],
      },
    ],
    systemicResult:
      "We established a structured content and SEO foundation that improved online visibility, strengthened credibility, and supported consistent lead generation.",
    imageUrl: "/images/portfolio/anzo-hero.webp",
  },
  {
    id: "kloudlite",
    client: "Kloudlite Labs (Pre-seed company)",
    description:
      "Kloudlite Labs is a pre-seed, open-source B2B SaaS company offering Development Environments as a Service. The platform helps engineering teams quickly set up secure, scalable, and consistent development environments, reducing setup time and operational complexity while enabling faster, more reliable software delivery for modern cloud-native teams.",
    challenge:
      "Kloudlite Labs needed to build a strong and credible brand presence while adopting an integrated marketing approach to support early-stage growth.",
    challengeImage: "/images/portfolio/kloudlite.webp",
    industry: "B2B SaaS platform",
    title: "Discover how all4Ps helped Kloudlite Labs build its B2B SaaS brand, improve search visibility, and grow a 250+ member developer community through integrated marketing.",
    result: "Converted high-value leads",
    category: "End to End Marketing",
    performanceMetrics: [
      {
        value: "Enterprise leads ",
        label: "Converted (Juspay, Razorpay)",
      },
      {
        value: "5",
        label: "Key search terms ranked on Page 1",
      },
      {
        value: "250+ ",
        label: "Developer community members built",
      },

      {
        value: "Developer-first ",
        label: "Brand established",
      },
    ],
    pillars: [
      {
        title: "Brand & Visual Identity",
        points: [
          "Defined brand positioning and designed a consistent visual identity.",
          "Established a cohesive look and feel across all digital touchpoints.",
        ],
      },
      {
        title: "Website Experience & Optimization",
        points: [
          "Designed and developed the website to clearly communicate product value.",
          "Optimized structure and content for usability, performance, and conversion.",
        ],
      },
      {
        title: "Content, SEO & SEM",
        points: [
          "Built a content-led growth approach supported by SEO and SEM initiatives.",
          "Improved discoverability and visibility among developer and B2B audiences.",
        ],
      },
      {
        title: "Social Media & Community Growth",
        points: [
          "Defined social media strategy and created consistent, developer-focused content.",
          "Built and nurtured a 250+ member developer community on Discord.",
        ],
      },
      {
        title: "Product Enablement & Demos",
        points: [
          "Created demo videos to showcase platform capabilities for developers.",
          "Enabled faster product understanding and adoption through visual walkthroughs.",
        ],
      },
    ],
    systemicResult:
      "We established scalable growth foundations that aligned brand, digital presence, and integrated marketing to support early stage adoption and traction.",
    imageUrl: "/images/portfolio/kloudlite-hero.webp",
  },

  {
    id: "synergy",
    client: "Synergy Homecare",
    description:
      "Synergy Homecare is a USA-based homecare provider delivering personalized, non-medical care services to individuals and families. The organization focuses on supporting seniors and those in need with reliable, compassionate in-home care, helping improve quality of life while enabling clients to live independently and comfortably.",
    challenge:
      "Synergy Homecare needed to improve local visibility and generate qualified leads across multiple franchise units in a competitive market. The engagement focused on strengthening localized marketing efforts, ensuring brand consistency across locations, and enabling scalable lead generation for franchise owners.",
    challengeImage: "/images/portfolio/synergy.webp",
    performanceMetrics: [
      {
        value: "Local SEO",
        label: "Performance significantly improved",
      },
      {
        value: "5",
        label: "Franchise locations optimized for local search",
      },
      {
        value: "50%+",
        label: "Increase in Google calls per franchise unit",
      },
      {
        value: "~100",
        label: "Monthly inbound calls achieved per location",
      },
    ],
    industry: "Home Healthcare",
    title: "Driving local lead growth for franchises",
    result: "Google calls grew to ~100 per unit",
    category: "SEO & SEM",
    pillars: [
      {
        title: "Local Listings & Presence",
        points: [
          "Managed local listings across Google My Business, Facebook, Nextdoor, and Yelp for five franchise units.",
          "Ensured consistent and optimized business information across platforms.",
        ],
      },
      {
        title: "Local SEO & Backlink Building",
        points: [
          "Built high-quality backlinks through localized content and blogs.",
          "Improved local search relevance and authority.",
        ],
      },
      {
        title: "Reviews & Customer Engagement",
        points: [
          "Drove customer reviews and ongoing engagement across local platforms.",
          "Strengthened credibility and trust at the franchise level.",
        ],
      },
      {
        title: "Offline Marketing Strategy",
        points: [
          "Developed and executed an offline-focused local marketing strategy.",
          "Boosted neighborhood visibility and community-level outreach.",
        ],
      },
    ],
    systemicResult:
      "We established a scalable local marketing foundation that improved discoverability, strengthened trust across franchise units, and enabled consistent lead generation.",
    imageUrl: "/images/portfolio/synergy-hero.webp",
  },
  {
    id: "xpstays",
    client: "XPStays",
    description:
      "XP Stays is a holiday home and homestay rental brand offering curated stay experiences for travelers seeking comfort, privacy, and value. Positioned as a “luxury within budget” destination, XP Stays caters to leisure travelers, families, groups, and event-based bookings, providing well-managed properties that combine premium amenities with personalized hospitality. With a growing social presence and a focus on experiential stays, XP Stays positions itself as a private sanctuary for memorable getaways and group experiences.",
    challenge:
      "wanted to drive bookings during the festive holiday period by running a focused holiday sale campaign from Dussehra to Christmas on selected properties across Karnataka. The objective was to maximize revenue through a performance-driven approach while maintaining efficient ad spend, resulting in strong returns and measurable campaign impact.",
    challengeImage: "/images/portfolio/xpstays.webp",
    performanceMetrics: [
      {
        value: "Festive",
        label: "Pan-Karnataka execution",
      },
      {
        value: "₹45K",
        label: "Revenue from ₹6K spend",
      },
      {
        value: "~7.5×",
        label: "ROAS achieved",
      },
      {
        value: "Consistent",
        label: "Booking enquiries generated",
      },
    ],
    industry: "Hospitality & Travel",
    title: "Festive campaigns with strong ROI",
    result: "ROAS: ~75%",
    category: " Performance Marketing",
    pillars: [
      {
        title: "Seasonal Campaign Strategy",
        points: [
          "Planned a festive holiday sale campaign aligned with Dussehra–Christmas travel demand.",
          "Selected high-performing properties across Karnataka for focused promotion.",
        ],
      },
      {
        title: "Performance Marketing Execution",
        points: [
          "Ran targeted paid campaigns to capture high-intent holiday travelers.",
          "Optimized campaigns continuously to maximize returns within a limited budget.",
        ],
      },
      {
        title: "Offer & Messaging Optimization",
        points: [
          "Crafted sale-led messaging highlighting value, location, and stay experience.",
          "Aligned creatives and copy with festive travel intent and urgency.",
        ],
      },
      {
        title: "ROI & Budget Efficiency",
        points: [
          "Managed ad spend efficiently to drive revenue-focused outcomes.",
          "Delivered strong campaign performance with high return on ad spend.",
        ],
      },
    ],
    systemicResult:
      "We established a performance driven marketing foundation that translated seasonal demand into bookings while maintaining strong budget efficiency.",
    imageUrl: "/images/portfolio/xpstays-hero.webp",
  },
  {
    id: "panchayath",
    client: "Panchayath App",
    description:
      "Panchayath App is a citizen engagement and governance platform designed to strengthen communication between local governing bodies and citizens. The platform enables transparent information sharing, issue reporting, and community participation, helping panchayats and local administrations improve service delivery, responsiveness, and public engagement through a digital-first approach.",
    challenge:
      "Panchayath App needed to increase visibility, community engagement, and app downloads across its target regions. The engagement focused on executing an integrated digital strategy that strengthened awareness, encouraged citizen participation, and drove sustained app adoption.",
    challengeImage: "/images/portfolio/panchayath.webp",
    performanceMetrics: [
      {
        value: "Consistent",
        label: "Outreach engine established",
      },
      {
        value: "1,500+",
        label: "Community followers built",
      },
      {
        value: "~1,000",
        label: " app installs achieved",
      },
      {
        value: "Higher ",
        label: "Citizen engagement enabled",
      },
    ],
    industry: "GovTech / Civic Engagement",
    title: "Digital adoption for citizen engagement",
    result: "1,000 app installs",
    category: "Social Media",
    pillars: [
      {
        title: "Website & Digital Experience",
        points: [
          "Designed and developed a clear, user-friendly website to support awareness and adoption.",
          "Optimized content structure to communicate the platform’s purpose and value.",
        ],
      },
      {
        title: "Social Media & Influencer Engagement",
        points: [
          "Managed social media presence to build visibility and community participation.",
          "Collaborated with influencers to amplify reach and drive app awareness.",
        ],
      },
      {
        title: "Community Outreach & Growth",
        points: [
          "Executed outreach programs focused on increasing app downloads and engagement.",
          "Strengthened on-ground and digital connections with target communities.",
        ],
      },
    ],
    systemicResult:
      "We established a structured digital foundation that improved visibility, strengthened community engagement, and enabled sustained app adoption.",

    imageUrl: "/images/portfolio/panchayath-hero.webp",
  },

 
{
  id: "fixbugs",
  client: "FIXBUGS",
  description:
    "FixBugs is an AI debugging agent that helps engineering teams investigate production alerts and bugs, identify root causes, reproduce issues, and validate fixes.",
  industry: "B2B SaaS / AI",
  title:
    "Reaching the Right Engineering Buyers Through Targeted B2B Outreach",
  performanceMetrics: [
    { value: "1,178", label: "Leads Added" },
    { value: "942", label: "Connection Requests Sent" },
    { value: "213", label: "New Connections" },
    { value: "75", label: "Replies Received" },
    { value: "4", label: "Demos Scheduled" },
    { value: "22.61%", label: "Connection Acceptance Rate" },
    { value: "24.75%", label: "Message Reply Rate" },
    { value: "303", label: "Messages Sent" },
  ],
  pillars: [
    {
      title: "Account Research & Targeting",
      points: [
        "Identified relevant technology companies and target accounts.",
        "Organized prospect research around potential product-fit opportunities.",
      ],
    },
    {
      title: "Contact Research & Prospect Sourcing",
      points: [
        "Researched relevant contacts across engineering and leadership roles.",
        "Built an organized prospect database for outreach.",
      ],
    },
    {
      title: "LinkedIn Outreach Campaigns",
      points: [
        "Executed LinkedIn connection requests and messaging sequences.",
        "Introduced FixBugs to relevant technology prospects.",
      ],
    },
    {
      title: "Campaign Tracking & Follow-Up",
      points: [
        "Tracked connection requests, new connections, messages, and replies.",
        "Monitored campaign activity and prospect engagement.",
      ],
    },
  ],
  challenge:
    "FixBugs needed a structured way to identify relevant technology companies, reach technical decision-makers, and introduce its AI-powered debugging solution to potential users. The focus was on building a targeted and measurable prospecting process rather than simply increasing outreach volume.",
  challengeImage: "/images/portfolio/fixbugs-logo.png",
  result: "4 Demos Scheduled",
  imageUrl: "/images/portfolio/fixbugs-logo.jpeg",
  category: "Lead Generation",
  systemicResult:
    "Through account research, contact sourcing, LinkedIn outreach, and campaign tracking, all4Ps helped FixBugs establish a structured prospecting process and measurable early-stage engagement.",
},


];
/* ================= JOBS ================= */

export const JOBS: JobPosition[] = [
  {
    id: "strat",
    title: "Senior Brand Strategist",
    subtitle: "aka The Visionary",
    department: "Strategy",
    location: "Remote",
    type: "Full-time",
  },
  {
    id: "growth",
    title: "Growth Marketing Specialist",
    subtitle: "aka Growth Hacker (We hate that term too)",
    department: "Marketing",
    location: "New York / Remote",
    type: "Full-time",
  },
  {
    id: "dev",
    title: "Senior Web Developer",
    subtitle: "aka The Fixer",
    department: "Engineering",
    location: "Remote",
    type: "Full-time",
  },
];

/* ================= BLOG POSTS ================= */

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "1",
    title: "Why Your B2B Marketing Is Boring (And How to Fix It)",
    excerpt: "Spoiler: It's because you're copying everyone else. Stop it.",
    author: "Sarah Jenkins",
    date: "Oct 12, 2025",
    readTime: "5 min read",
    category: "Strategy",
    imageUrl: "https://picsum.photos/id/180/600/400",
  },
  {
    id: "2",
    title: "Stop Using These 5 Buzzwords (We Dare You)",
    excerpt: "If we hear 'paradigm shift' one more time, we're quitting.",
    author: "Jessica Alverez",
    date: "Oct 08, 2025",
    readTime: "4 min read",
    category: "Culture",
    imageUrl: "https://picsum.photos/id/160/600/400",
  },
  {
    id: "3",
    title: "The Truth About Content Marketing ROI",
    excerpt:
      "It takes time. If you want instant gratification, buy a lottery ticket.",
    author: "Marcus Chen",
    date: "Sep 28, 2025",
    readTime: "7 min read",
    category: "Growth",
    imageUrl: "https://picsum.photos/id/119/600/400",
  },
];

/* ================= ICON MAP ================= */

export const ICONS_MAP: Record<string, any> = {
  Megaphone,
  TrendingUp,
  PenTool,
  Search,
  Monitor,
  PieChart,
  Target,
  Zap,
  Coffee,
  Globe,
  MessageSquare,
  UserCheck,
  Magnet,
  Workflow,
  Send,
  Settings,
  Rocket,
  Shield,
};
