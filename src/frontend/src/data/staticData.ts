import type {
  BlogPost,
  CaseStudy,
  PortfolioProject,
  Testimonial,
} from "../backend.d";

export const staticTestimonials: Testimonial[] = [
  {
    clientName: "Rajeev Menon",
    company: "PropNest Realty",
    role: "Managing Director",
    message:
      "eSight built us a complete real estate CRM that transformed how we manage leads. Our conversion rate doubled within 3 months. The team understands business, not just code.",
    rating: 5n,
  },
  {
    clientName: "Dr. Anitha Krishnan",
    company: "Krishnan Multi-Specialty Clinic",
    role: "Chief Medical Officer",
    message:
      "The clinic management software eSight developed handles everything from appointments to billing seamlessly. It has saved us 4+ hours of admin work every single day.",
    rating: 5n,
  },
  {
    clientName: "Thomas Varghese",
    company: "Summit Education Group",
    role: "CEO",
    message:
      "Our institution's digital transformation was handled end-to-end by eSight. The student ERP they built has become the backbone of how we run all three of our campuses.",
    rating: 5n,
  },
  {
    clientName: "Farid Al-Rashidi",
    company: "Gulf Trading Co.",
    role: "Operations Head",
    message:
      "Working with eSight from Dubai was seamless. Their WhatsApp automation system now handles 80% of our customer inquiries automatically. Outstanding ROI.",
    rating: 5n,
  },
  {
    clientName: "Priya Nambiar",
    company: "Bloom & Co.",
    role: "Founder",
    message:
      "As a startup, we needed a tech partner who understood our vision. eSight delivered a beautiful ecommerce platform that helped us scale from ₹0 to ₹50L monthly revenue.",
    rating: 5n,
  },
];

export const staticPortfolioProjects: PortfolioProject[] = [
  {
    title: "PropNest Real Estate CRM",
    shortDescription:
      "Full-featured CRM for real estate developers with lead management, site visits, and automated follow-ups.",
    description:
      "A comprehensive real estate CRM built for PropNest Realty, featuring automated lead scoring, site visit scheduling, broker commission tracking, and a WhatsApp-integrated follow-up system. The platform handles 2000+ active leads monthly.",
    category: "Software",
    technologies: ["Laravel", "React", "MySQL", "WhatsApp API", "Redis"],
    client: "PropNest Realty",
    results:
      "2x increase in lead conversion rate. 60% reduction in manual follow-up time. ₹2Cr+ deals tracked monthly.",
    featured: true,
  },
  {
    title: "Krishnan Clinic Management System",
    shortDescription:
      "End-to-end clinic software with patient records, billing, appointments, and pharmacy management.",
    description:
      "A complete clinic management platform for Krishnan Multi-Specialty Clinic. Features include OPD/IPD management, digital prescriptions, lab integration, pharmacy inventory, billing with GST, and patient history tracking across multiple branches.",
    category: "Software",
    technologies: ["Node.js", "React", "PostgreSQL", "SMS API"],
    client: "Krishnan Multi-Specialty Clinic",
    results:
      "4+ hours saved daily in administrative tasks. Paperless operations. 1200+ patient records digitized.",
    featured: true,
  },
  {
    title: "Summit Education ERP",
    shortDescription:
      "Multi-campus educational ERP covering admissions, academics, fees, and parent communication.",
    description:
      "An integrated ERP system for Summit Education Group managing 3 campuses. Covers admissions workflow, timetable management, attendance tracking, fee collection, examination management, and a dedicated parent communication portal.",
    category: "Software",
    technologies: ["Laravel", "Vue.js", "MySQL", "AWS S3"],
    client: "Summit Education Group",
    results:
      "Manages 3 campuses. 40% reduction in admin overhead. Real-time parent engagement improved by 70%.",
    featured: true,
  },
  {
    title: "Sreevallabha Temple Management",
    shortDescription:
      "Digital temple management with vazhipad booking, donation tracking, and devotee management.",
    description:
      "A specialized temple management platform for Sreevallabha Temple Trust. Features include online vazhipad booking with slot management, cash donation tracking with receipts, prasad distribution management, event scheduling, and devotee database.",
    category: "Software",
    technologies: ["Laravel", "React", "Payment Gateway", "SMS API"],
    client: "Sreevallabha Temple Trust",
    results:
      "3000+ vazhipad bookings per month. Zero queuing for popular dates. ₹15L+ donations tracked monthly.",
    featured: false,
  },
  {
    title: "Bloom & Co. eCommerce Store",
    shortDescription:
      "Premium ecommerce platform for a D2C lifestyle brand with subscription box capabilities.",
    description:
      "A custom WooCommerce-based ecommerce platform for Bloom & Co. with personalized product recommendations, subscription box management, loyalty program, abandoned cart recovery, WhatsApp order notifications, and detailed analytics dashboard.",
    category: "eCommerce",
    technologies: ["WordPress", "WooCommerce", "WhatsApp API", "Razorpay"],
    client: "Bloom & Co.",
    results:
      "₹50L monthly GMV. 35% repeat purchase rate. 4.8/5 customer satisfaction score.",
    featured: true,
  },
  {
    title: "Gulf Trading Mobile App",
    shortDescription:
      "B2B trading app for Gulf market with real-time inventory, multi-currency pricing, and Arabic support.",
    description:
      "A Flutter-based mobile application for Gulf Trading Co. enabling their sales team to manage orders, check live inventory, generate quotes in multiple currencies (AED, SAR, USD), with full Arabic/English bilingual support and offline mode.",
    category: "Mobile",
    technologies: ["Flutter", "Node.js", "Firebase", "Payment Gateway"],
    client: "Gulf Trading Co.",
    results:
      "Used by 45 sales representatives. Order processing time reduced by 65%. Arabic RTL fully supported.",
    featured: false,
  },
  {
    title: "TechNova Corporate Website",
    shortDescription:
      "Premium corporate website with advanced animations, case study CMS, and lead generation system.",
    description:
      "A visually striking corporate website for TechNova with smooth scroll animations, interactive service showcases, an integrated case study CMS, contact lead routing, Google Analytics 4, and full SEO optimization including schema markup.",
    category: "Website",
    technologies: ["React", "Framer Motion", "Sanity CMS", "Vercel"],
    client: "TechNova Systems",
    results:
      "Page 1 Google rankings for 12 target keywords within 4 months. 3x increase in qualified leads.",
    featured: false,
  },
  {
    title: "KeralaFresh Brand Identity",
    shortDescription:
      "Complete brand identity system for a premium organic food brand targeting export markets.",
    description:
      "A full brand identity project for KeralaFresh Organics including logo design, brand guidelines, packaging design for 20+ products, marketing collateral, trade fair booth design, and a brand story that positioned them for international markets.",
    category: "Branding",
    technologies: ["Adobe Illustrator", "Photoshop", "Figma", "InDesign"],
    client: "KeralaFresh Organics",
    results:
      "Brand secured distribution deals in 3 Gulf countries. Premium positioning achieved. 40% higher shelf price.",
    featured: false,
  },
];

export const staticCaseStudies: CaseStudy[] = [
  {
    title: "How We Built a Real Estate ERP That Doubled Conversions",
    industry: "Real Estate",
    challenge:
      "PropNest Realty was managing 2000+ monthly leads across 5 projects using WhatsApp and spreadsheets. Sales team spent 3+ hours daily on manual follow-ups. Hot leads were going cold due to lack of systematic nurturing, and there was zero visibility into the sales pipeline.",
    solution:
      "We built a custom CRM with intelligent lead scoring based on engagement signals, automated WhatsApp follow-up sequences, site visit scheduling with SMS reminders, broker commission tracking, and a real-time dashboard giving management instant visibility into every deal's status.",
    results:
      "Lead conversion rate increased from 4% to 9% within 3 months. Manual follow-up time reduced by 60%. Pipeline visibility improved 100%. Sales team morale improved significantly as tedious work was automated. ₹2Cr+ deals now tracked systematically every month.",
    technologies: [
      "Laravel",
      "React",
      "MySQL",
      "WhatsApp Business API",
      "Redis",
      "AWS",
    ],
  },
  {
    title:
      "Paperless Clinic: Digitizing a 50-Year-Old Multi-Specialty Practice",
    industry: "Healthcare",
    challenge:
      "Krishnan Clinic was operating on paper-based records since 1974. With 150+ daily patients across 12 specialties, finding patient history, managing lab reports, billing accurately, and coordinating between departments was becoming impossible. They risked compliance issues and were losing patients to more modern competitors.",
    solution:
      "We designed and built a comprehensive clinic management system from scratch, starting with the billing and patient registration workflow. We ran parallel systems for 2 weeks during transition, provided on-site training, and built the system to be usable by non-tech-savvy staff.",
    results:
      "Completely paperless within 60 days of launch. 1200+ patient records digitized from physical files. 4+ hours daily admin time saved. Billing errors dropped to near zero. Patient wait time reduced by 35%. Zero compliance issues. The clinic director calls it 'the best investment the clinic has made.'",
    technologies: [
      "Node.js",
      "React",
      "PostgreSQL",
      "AWS S3",
      "Razorpay",
      "SMS API",
    ],
  },
  {
    title: "WhatsApp Automation That Handles 80% of Customer Inquiries",
    industry: "eCommerce",
    challenge:
      "Gulf Trading Co. was receiving 300+ daily customer inquiries via WhatsApp. Their 3-person customer service team was overwhelmed, response times had stretched to 6+ hours, and orders were being lost to faster competitors. They needed scale without proportional headcount growth.",
    solution:
      "We built a WhatsApp Business API integration with an intelligent chatbot that handles product inquiries, pricing (in AED, SAR, USD), order status checks, and reorder initiation. Complex queries are escalated to human agents with full conversation context. Arabic and English both supported natively.",
    results:
      "80% of inquiries now handled automatically. Average response time reduced from 6 hours to 2 minutes. 3 customer service staff now focus on relationship-building only. Order volume increased 40% without any increase in headcount. Customer satisfaction scores improved from 3.2 to 4.7 out of 5.",
    technologies: [
      "Node.js",
      "WhatsApp Business API",
      "Firebase",
      "NLP",
      "Dashboard",
    ],
  },
  {
    title: "SEO & Digital Strategy That Tripled Organic Traffic in 6 Months",
    industry: "Education",
    challenge:
      "Summit Education Group was spending ₹3L/month on Google Ads with poor ROI. Their organic search presence was minimal. Competitors were outranking them for key admission-season keywords. The marketing team lacked a structured digital strategy, resulting in inconsistent messaging across channels.",
    solution:
      "We conducted a full SEO audit and competitive analysis, rebuilt the website with proper technical SEO, created a content calendar targeting 45 high-intent keywords, set up Google Ads with proper conversion tracking, and developed a social media strategy focused on parent communities.",
    results:
      "Organic traffic tripled in 6 months. Cost per lead from Google Ads reduced by 55%. 12 target keywords now rank on Page 1. Admissions inquiries increased 85% year-over-year during the admission season. Google Ads ROI improved from 120% to 380%.",
    technologies: [
      "SEO",
      "Google Ads",
      "Meta Ads",
      "Content Marketing",
      "Analytics",
    ],
  },
];

export const staticBlogPosts: BlogPost[] = [
  {
    title:
      "Why AI Automation Is the Competitive Advantage Your Business Is Missing in 2025",
    slug: "ai-automation-competitive-advantage-2025",
    excerpt:
      "Companies adopting AI automation are seeing 40-60% reduction in operational costs. Here's a practical guide to where AI automation delivers the highest ROI for Kerala and Gulf businesses.",
    content: `AI automation is no longer a luxury for large enterprises — it's a competitive necessity. In 2025, businesses that haven't started automating repetitive workflows are losing ground daily to competitors who have.\n\nThe most impactful areas where we see Kerala and Gulf businesses achieve ROI within 90 days:\n\n**1. Customer Communication Automation**\nWhatsApp and email response automation can handle 70-80% of routine inquiries — order status, pricing, appointment booking, FAQs. The cost of not doing this is 6-hour response times that send customers to your competitors.\n\n**2. Lead Nurturing Sequences**\nMost businesses capture leads but fail to nurture them systematically. An automated sequence of WhatsApp messages, emails, and follow-up calls can 3x your conversion rate from the same lead volume.\n\n**3. Internal Workflow Automation**\nManual data entry, report generation, approval workflows — these are stealing 2-3 hours per employee per day. RPA (Robotic Process Automation) tools can eliminate most of this with no-code solutions.\n\n**Getting Started**\nStart with your biggest pain point. Don't try to automate everything at once. Pick the one workflow where automation would have the most immediate impact on revenue or cost, and build from there.`,
    category: "AI & Automation",
    author: "Vipin Varghese",
    date: BigInt(Date.now() - 7 * 24 * 60 * 60 * 1000),
    published: true,
  },
  {
    title:
      "SEO vs AEO: Why You Need to Optimize for AI Search Engines Right Now",
    slug: "seo-vs-aeo-optimize-for-ai-search",
    excerpt:
      "Google's AI Overviews, ChatGPT browsing, and Perplexity are changing how customers find businesses. AEO (AI Engine Optimization) is the new frontier — and most businesses are completely unprepared.",
    content: `For 20+ years, SEO meant optimizing for Google's 10 blue links. That world is ending.\n\n**What is AEO?**\nAI Engine Optimization (AEO) is the practice of structuring your content so AI systems like Google's AI Overviews, ChatGPT, Perplexity, and Bing Copilot can understand, trust, and cite your business as an authoritative answer.\n\n**Why It Matters Right Now**\nIn 2024, over 30% of Google searches now show an AI Overview before the organic results. Many users never scroll past it. If your business isn't cited in AI responses, you're effectively invisible to a growing segment of searchers.\n\n**Key AEO Strategies**\n1. **Structured Data Markup** — Schema.org markup helps AI understand what your content is about with certainty.\n2. **Clear, Direct Answers** — AI systems prefer content that directly answers questions. Use FAQ sections, clear headings, and concise explanations.\n3. **E-E-A-T Signals** — Experience, Expertise, Authoritativeness, Trust. AI systems are trained to cite trusted sources.\n4. **Conversational Content** — Write for natural language questions your customers ask, not just keyword-stuffed content.\n\n**The Bottom Line**\nCompanies investing in AEO now are securing a first-mover advantage that will compound over the next 3-5 years. The time to act is before your competitors figure this out.`,
    category: "Digital Marketing",
    author: "eSight Team",
    date: BigInt(Date.now() - 14 * 24 * 60 * 60 * 1000),
    published: true,
  },
  {
    title: "WhatsApp Automation for Sales Teams: A Complete Guide for 2025",
    slug: "whatsapp-automation-sales-guide-2025",
    excerpt:
      "WhatsApp has 2.4 billion users. Your customers are already there. Here's exactly how to set up WhatsApp automation that generates sales while you sleep.",
    content: `WhatsApp is where your customers already are. With 95%+ open rates (vs. 20% for email), it's the highest-ROI marketing channel available to most businesses — if used right.\n\n**The WhatsApp Automation Stack**\n\n**1. WhatsApp Business API (Not Just the App)**\nThe free WhatsApp Business app is fine for 1-2 person teams. Beyond that, you need the API for automation, multiple agents, and analytics. The API unlocks everything.\n\n**2. Lead Capture + Instant Response**\nWhen a prospect messages your business, they need a response in under 2 minutes or the lead goes cold. An automated welcome + qualification flow does this 24/7.\n\n**3. Drip Campaigns**\nSequenced messages over days/weeks — showcasing testimonials, addressing objections, highlighting features — warm leads systematically without any manual effort.\n\n**4. Broadcast Campaigns**\nNew product launch? Festival offer? Broadcast to opted-in customers. We've seen 8-12% conversion rates on well-targeted WhatsApp broadcasts.\n\n**5. Order/Appointment Notifications**\nAutomatic confirmations, reminders, status updates. Reduce no-shows by 60%.\n\n**ROI Calculation**\nIf your average deal value is ₹10,000 and you get 100 leads per month with a 5% conversion rate, that's ₹50,000/month. Improve conversion to 10% with better follow-up automation, and you've doubled revenue without spending more on ads.`,
    category: "WhatsApp & Automation",
    author: "eSight Team",
    date: BigInt(Date.now() - 21 * 24 * 60 * 60 * 1000),
    published: true,
  },
  {
    title:
      "How Your Business Website Should Be Generating Leads (And Why Yours Probably Isn't)",
    slug: "website-lead-generation-guide",
    excerpt:
      "Most business websites are digital brochures. They cost money but generate nothing. Here's what separates a lead-generating website from a pretty-but-useless one.",
    content: `The average business website converts 1-2% of visitors into leads. Great websites convert 5-10%. The difference isn't design — it's strategy.\n\n**The 5 Elements of a Lead-Generating Website**\n\n**1. Clear Value Proposition Above the Fold**\nVisitors decide in 7 seconds whether to stay or leave. Your headline must answer: "What do you do, for whom, and why should I care?" If it doesn't, you're losing 70% of your traffic.\n\n**2. Social Proof Everywhere**\nTestimonials, client logos, project counts, years of experience — trust signals should appear on every key page, not just the homepage. Most visitors don't start on your homepage.\n\n**3. Multiple Conversion Points**\nDon't have one contact form at the bottom of the page. Offer a free consultation CTA, a WhatsApp quick contact, a downloadable guide, and a lead form on service pages. Different people convert differently.\n\n**4. Fast Load Times (Under 2 Seconds)**\nEvery additional second of load time reduces conversions by 20%. In 2025, Google's Core Web Vitals score directly impacts your search ranking. Slow websites lose twice — fewer visitors and fewer conversions.\n\n**5. Clear Next Steps on Every Page**\nEvery page should have a single, clear primary CTA and at least one secondary CTA. If a visitor can't figure out what to do next, they leave.\n\n**The Real Cost of a Poor Website**\nIf you spend ₹30,000/month on ads and your site converts at 1%, you're getting 10 leads. At 5% conversion, you'd get 50 leads for the same ad spend. That's the difference between survival and growth.`,
    category: "Website & SEO",
    author: "Vipin Varghese",
    date: BigInt(Date.now() - 28 * 24 * 60 * 60 * 1000),
    published: true,
  },
  {
    title:
      "Flutter vs React Native in 2025: Which Should You Choose for Your Business App?",
    slug: "flutter-vs-react-native-2025",
    excerpt:
      "Both Flutter and React Native can build great apps. But for most business applications, one has a clear edge. Here's our honest assessment after building dozens of apps in both.",
    content: `We've built mobile apps in both Flutter and React Native for clients across real estate, healthcare, education, and retail. Here's our unfiltered take.\n\n**Flutter: Our Default Choice for Business Apps**\nFor most business applications — field sales tools, customer portals, internal dashboards — Flutter is our default recommendation in 2025. Here's why:\n\n- **Performance**: Flutter apps feel native because they render with their own Skia/Impeller engine. No JavaScript bridge = better performance.\n- **One codebase, truly identical UI**: Both iOS and Android look exactly the same. No platform-specific bugs.\n- **Dart is easy to learn**: For a development team that writes mostly web code, Dart has a gentle learning curve.\n- **Google's backing**: Flutter is Google's primary framework for cross-platform. The ecosystem and tooling are excellent.\n\n**React Native: When It Makes Sense**\nIf your team is already heavy in JavaScript/TypeScript and you need to move fast, React Native is a solid choice. The Expo framework makes getting started very quick.\n\n**Our Recommendation**\nFor new business app projects: Flutter. For teams with existing React expertise who need to ship fast: React Native with Expo. For either, hire developers who specialize in the framework — a generalist will struggle with either.`,
    category: "Mobile Development",
    author: "eSight Team",
    date: BigInt(Date.now() - 35 * 24 * 60 * 60 * 1000),
    published: true,
  },
];

export const staticJobOpenings = [
  {
    id: 1,
    title: "Full Stack Developer (Laravel + React)",
    type: "Full Time",
    location: "Kochi, Kerala / Remote",
    experience: "2–5 Years",
    description:
      "We're looking for a skilled full stack developer who loves building elegant, performant web applications. You'll work on diverse client projects — from real estate CRMs to clinic management systems — using a Laravel + React stack.",
    requirements: [
      "Strong Laravel (5+ years preferred) and React experience",
      "Proficiency with MySQL/PostgreSQL and Redis",
      "Experience with RESTful API design",
      "Understanding of software architecture patterns",
      "Good communication skills (you'll work directly with clients)",
    ],
    niceToHave: [
      "Experience with AWS/cloud deployment",
      "WhatsApp Business API knowledge",
      "Knowledge of mobile app development",
    ],
  },
  {
    id: 2,
    title: "Flutter Developer",
    type: "Full Time",
    location: "Kochi, Kerala / Remote",
    experience: "1–3 Years",
    description:
      "Join our growing mobile team and build beautiful, high-performance business applications. You'll work on apps for real estate, healthcare, and logistics clients who are transforming their operations with technology.",
    requirements: [
      "Solid Flutter/Dart development experience",
      "Published apps on Play Store or App Store (show us your work)",
      "REST API integration experience",
      "Understanding of mobile UX principles",
      "Clean, maintainable code writing habits",
    ],
    niceToHave: [
      "Firebase experience",
      "Push notification implementation",
      "Knowledge of state management (Riverpod/Bloc)",
    ],
  },
  {
    id: 3,
    title: "Digital Marketing Executive",
    type: "Full Time",
    location: "Kochi, Kerala",
    experience: "1–3 Years",
    description:
      "Drive measurable results for our clients through data-driven digital marketing. You'll manage SEO, Google Ads, Meta campaigns, and content strategy for clients across diverse industries.",
    requirements: [
      "Proven track record in SEO (show us rankings you've achieved)",
      "Hands-on Google Ads and Meta Ads experience",
      "Google Analytics 4 and Search Console proficiency",
      "Strong written communication in English and Malayalam",
      "Analytical mindset — you love data and measuring results",
    ],
    niceToHave: [
      "AEO (AI Engine Optimization) knowledge",
      "LinkedIn Ads experience",
      "Video content production skills",
    ],
  },
  {
    id: 4,
    title: "UI/UX Designer",
    type: "Full Time",
    location: "Kochi, Kerala / Remote",
    experience: "1–4 Years",
    description:
      "Design stunning interfaces for software products and websites. You'll work closely with developers and clients to create user experiences that are both beautiful and highly functional.",
    requirements: [
      "Strong Figma proficiency (we'll ask for your portfolio)",
      "Experience designing web applications and mobile apps",
      "Understanding of design systems and component libraries",
      "Knowledge of accessibility standards",
      "Ability to translate business requirements into intuitive UI",
    ],
    niceToHave: [
      "Motion design / micro-interaction design",
      "HTML/CSS knowledge",
      "Experience designing for Arabic/RTL markets",
    ],
  },
];

export const industries = [
  {
    slug: "real-estate",
    name: "Real Estate",
    icon: "Building2",
    tagline: "Technology for Realtors Who Refuse to Lose Leads",
    description:
      "We've built software for some of the fastest-growing real estate firms in Kerala. From intelligent CRMs that automate follow-ups to property portals that rank on Google, we understand what it takes to win in real estate.",
    services: [
      "Real Estate CRM",
      "Property Portal Development",
      "WhatsApp Lead Automation",
      "Broker Management System",
      "SEO for Real Estate",
    ],
    stats: [
      { label: "Leads managed monthly", value: "10,000+" },
      { label: "Conversion rate improvement", value: "2x avg" },
      { label: "Real estate clients", value: "15+" },
    ],
  },
  {
    slug: "healthcare",
    name: "Healthcare",
    icon: "Stethoscope",
    tagline: "Healthcare Software That Actually Works for Doctors",
    description:
      "From single-doctor clinics to multi-specialty hospitals, we build healthcare software that clinical and administrative staff love using. We understand healthcare workflows, compliance requirements, and the critical importance of data accuracy.",
    services: [
      "Clinic Management System",
      "Patient Record Management",
      "Appointment & Billing",
      "Lab Management",
      "Pharmacy Software",
    ],
    stats: [
      { label: "Patients served daily", value: "5,000+" },
      { label: "Admin time saved daily", value: "4+ hours" },
      { label: "Healthcare clients", value: "12+" },
    ],
  },
  {
    slug: "education",
    name: "Education",
    icon: "GraduationCap",
    tagline: "Transform Your Institution with Smart Technology",
    description:
      "Educational institutions face unique challenges: managing hundreds of students, keeping parents informed, handling fees, coordinating between departments. We've built ERP systems that make this manageable — and even enjoyable.",
    services: [
      "Student Information System",
      "Fee Management",
      "Timetable & Attendance",
      "Examination Management",
      "Parent Communication Portal",
    ],
    stats: [
      { label: "Students managed", value: "20,000+" },
      { label: "Campus reduction in admin work", value: "40%" },
      { label: "Education clients", value: "8+" },
    ],
  },
  {
    slug: "temple",
    name: "Religious Institutions",
    icon: "Landmark",
    tagline: "Serving Devotees Better with Smart Temple Management",
    description:
      "Temples and religious institutions have unique operational needs. We've built specialized software that handles vazhipad bookings, donation management, event coordination, and devotee communication with deep respect for traditional values.",
    services: [
      "Vazhipad Booking System",
      "Donation Management",
      "Event Management",
      "Devotee Database",
      "Online Payment Integration",
    ],
    stats: [
      { label: "Bookings managed monthly", value: "3,000+" },
      { label: "Donation tracking accuracy", value: "100%" },
      { label: "Temple clients", value: "6+" },
    ],
  },
  {
    slug: "startups",
    name: "Startups",
    icon: "Rocket",
    tagline: "The Tech Partner That Helps You Scale Fast",
    description:
      "We love working with startups. We understand the need for speed, the importance of MVP thinking, and the challenge of doing everything with limited resources. We've helped multiple startups go from idea to market, and from market to scale.",
    services: [
      "MVP Development",
      "Product Strategy",
      "Technical Architecture",
      "Growth Hacking",
      "Investor-Ready Demos",
    ],
    stats: [
      { label: "Startups launched", value: "20+" },
      { label: "Average MVP delivery", value: "6 weeks" },
      { label: "Funding raised by clients", value: "₹5Cr+" },
    ],
  },
];

export const services = [
  {
    slug: "website-design",
    title: "Website Design & Development",
    icon: "Globe",
    tagline: "Websites That Work as Hard as You Do",
    shortDescription:
      "Corporate, portfolio, and dynamic websites built for SEO and conversions.",
    description:
      "We design and develop premium websites that look stunning and convert visitors into customers. Every site we build is optimized for search engines, mobile devices, and performance.",
    features: [
      "Custom design — no templates",
      "SEO & Core Web Vitals optimized",
      "Mobile-first, fully responsive",
      "CMS integration (Sanity, WordPress)",
      "Lead generation forms and CTAs",
      "Google Analytics & Search Console setup",
      "Schema markup for AI search",
      "Under 2-second load time guarantee",
    ],
    technologies: ["React", "WordPress", "Webflow", "Sanity CMS"],
    pricing: "From ₹50,000",
  },
  {
    slug: "web-applications",
    title: "Web Applications & Custom Software",
    icon: "Code2",
    tagline: "Software Built Around Your Business, Not the Other Way Around",
    shortDescription:
      "ERP, CRM, dashboards, and custom business tools built for scale.",
    description:
      "Off-the-shelf software makes you adapt your business to the tool. We build custom software that adapts to your business — with the exact features you need and none of the bloat you don't.",
    features: [
      "Custom ERP and CRM systems",
      "Business process automation",
      "Multi-user role-based access",
      "Real-time dashboards and reporting",
      "Third-party API integrations",
      "Mobile-responsive web apps",
      "Data migration from legacy systems",
      "Ongoing support and enhancement",
    ],
    technologies: ["Laravel", "React", "Node.js", "MySQL", "PostgreSQL"],
    pricing: "From ₹1,50,000",
  },
  {
    slug: "ecommerce",
    title: "eCommerce Development",
    icon: "ShoppingCart",
    tagline: "Online Stores That Sell",
    shortDescription:
      "Shopify, WooCommerce, and custom ecommerce platforms built to scale.",
    description:
      "We build ecommerce platforms that are designed to sell — with smart product discovery, streamlined checkout, abandoned cart recovery, and the analytics you need to optimize performance.",
    features: [
      "Shopify, WooCommerce, or custom platform",
      "Payment gateway integration (Razorpay, Stripe)",
      "Inventory management system",
      "Order management and fulfillment",
      "WhatsApp order notifications",
      "Subscription and recurring billing",
      "Multi-vendor marketplace (if needed)",
      "Product SEO optimization",
    ],
    technologies: ["Shopify", "WooCommerce", "React", "Razorpay"],
    pricing: "From ₹75,000",
  },
  {
    slug: "mobile-apps",
    title: "Mobile App Development",
    icon: "Smartphone",
    tagline: "Apps Your Customers Actually Use",
    shortDescription:
      "Android, iOS, and Flutter apps for business and consumer use.",
    description:
      "We build mobile applications that people actually want to use — beautiful, performant, and solving real problems. Our Flutter-first approach means you get one codebase for iOS and Android, without compromise.",
    features: [
      "Flutter (cross-platform iOS + Android)",
      "Native performance",
      "Offline-first capability",
      "Push notifications",
      "Payment integration",
      "App Store & Play Store submission",
      "Firebase analytics integration",
      "Ongoing maintenance and updates",
    ],
    technologies: ["Flutter", "Dart", "Firebase", "Node.js"],
    pricing: "From ₹1,00,000",
  },
  {
    slug: "ai-automation",
    title: "AI Automation Solutions",
    icon: "Bot",
    tagline: "Automate the Repetitive. Focus on What Matters.",
    shortDescription:
      "AI chatbots, workflow automation, and intelligent business systems.",
    description:
      "We implement AI automation solutions that eliminate repetitive tasks, reduce errors, and let your team focus on high-value work. From AI chatbots to intelligent document processing, we make automation practical.",
    features: [
      "AI chatbots (web, WhatsApp, Instagram)",
      "Workflow automation (n8n, Make)",
      "AI-powered lead qualification",
      "Automated report generation",
      "Document processing and extraction",
      "Email/WhatsApp automation",
      "CRM automation and enrichment",
      "Custom AI model integration",
    ],
    technologies: ["OpenAI API", "n8n", "Make", "LangChain", "Python"],
    pricing: "From ₹75,000",
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing & Growth",
    icon: "TrendingUp",
    tagline: "Marketing That Generates Revenue, Not Just Traffic",
    shortDescription:
      "SEO, AEO, Google Ads, Meta Ads, Social Media, and Lead Generation.",
    description:
      "We run data-driven digital marketing campaigns focused on one thing: revenue. Not vanity metrics — actual leads, conversions, and business growth.",
    features: [
      "SEO (Technical, On-Page, Off-Page)",
      "AEO (AI Engine Optimization)",
      "Google Search & Display Ads",
      "Meta Ads (Facebook + Instagram)",
      "Social Media Management",
      "WhatsApp Marketing",
      "Personal Branding (LinkedIn)",
      "Lead generation campaigns",
    ],
    technologies: ["Google Ads", "Meta Ads", "Semrush", "Ahrefs", "GA4"],
    pricing: "From ₹25,000/month",
  },
  {
    slug: "whatsapp-automation",
    title: "WhatsApp Automation Solutions",
    icon: "MessageCircle",
    tagline: "Turn WhatsApp Into Your #1 Sales Channel",
    shortDescription:
      "WhatsApp chatbots, marketing automation, and CRM integration.",
    description:
      "With 95%+ open rates and 2.4 billion users, WhatsApp is the most powerful direct marketing channel available. We help you automate it intelligently — so you can scale customer communication without scaling headcount.",
    features: [
      "WhatsApp Business API setup",
      "Intelligent chatbot development",
      "Automated follow-up sequences",
      "Broadcast campaign management",
      "CRM integration and sync",
      "Multi-agent team inbox",
      "Analytics and performance tracking",
      "Arabic & multilingual support",
    ],
    technologies: [
      "WhatsApp Business API",
      "Node.js",
      "Firebase",
      "CRM platforms",
    ],
    pricing: "From ₹50,000",
  },
  {
    slug: "erp-crm",
    title: "ERP & CRM Solutions",
    icon: "Database",
    tagline: "The Operational Backbone Your Business Needs",
    shortDescription:
      "Business ERP, Sales CRM, inventory, and workflow automation systems.",
    description:
      "Growing businesses outgrow spreadsheets. We build custom ERP and CRM systems that become the operational backbone of your company — connecting all your departments and giving you real-time visibility into your entire business.",
    features: [
      "Custom ERP development",
      "Sales CRM with pipeline management",
      "Inventory and warehouse management",
      "Purchase and vendor management",
      "HR and payroll modules",
      "Financial accounting integration",
      "Custom reports and dashboards",
      "Mobile access for field teams",
    ],
    technologies: ["Laravel", "React", "MySQL", "Redis", "AWS"],
    pricing: "From ₹2,00,000",
  },
];
