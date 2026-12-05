import {
  ArrowUpRight,
  Briefcase,
  Cpu,
  GraduationCap,
  HeartHandshake,
  Layers,
  MousePointer2,
  Plus,
  ShieldCheck,
  Target,
  TrendingUp,
  Users,
  type LucideIcon,
} from "lucide-react";

export interface ServiceCapability {
  title: string;
  description: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  heroTitle: string;
  heroAccent: string;
  description: string;
  overview: string;
  icon: LucideIcon;
  category: "Technology" | "Advisory" | "Capability";
  tag: string;
  deliverables: string[];
  capabilities: ServiceCapability[];
  outcome: string;
}

export const services: ServiceItem[] = [
  {
    id: "it-solutions",
    title: "Information Technology (IT) Solutions",
    heroTitle: "Information Technology",
    heroAccent: "(IT) Solutions.",
    description:
      "We deliver cutting-edge IT services, including digital transformation, cloud integration, data analytics, and process automation to modernize infrastructure and enable smarter decision-making.",
    overview:
      "LeadSphere Solutions delivers end-to-end IT modernization, cloud and non-cloud infrastructure integration, data analytics, AI enablement, and process automation — helping organizations turn legacy systems into resilient, data-driven platforms.",
    icon: Cpu,
    category: "Technology",
    tag: "IT & Digital",
    deliverables: [
      "Digital transformation & applications/infra modernization",
      "Cloud & non-cloud integration, migrations, and upgrades",
      "Data analytics, AI enablement & process automation",
    ],
    capabilities: [
      {
        title: "Digital Transformation & Digitization",
        description:
          "Modernize legacy applications and enterprise workflows into agile, scalable systems aligned with business objectives.",
      },
      {
        title: "Cloud & Non-Cloud Migrations",
        description:
          "Execute multi-vendor application and infrastructure transitions, upgrades, and integrations cleanly across environments.",
      },
      {
        title: "Data Analytics & Decision Intelligence",
        description:
          "Transform operational data into reliable pipelines and structured reporting for smarter executive decision-making.",
      },
      {
        title: "AI & Process Automation",
        description:
          "Streamline repetitive manual workflows with intelligent automation and custom AI integrations tailored to your stack.",
      },
    ],
    outcome: "Modernized infrastructure and data-driven insights for smarter decisions.",
  },
  {
    id: "hr-consulting",
    title: "Human Resources (HR) Consulting",
    heroTitle: "Human Resources",
    heroAccent: "(HR) Consulting.",
    description:
      "Comprehensive HR advisory services — from talent acquisition and workforce planning to employee engagement and compliance — aligning human capital strategies with business goals.",
    overview:
      "Our HR advisory practice aligns talent strategy directly with organizational growth. From talent acquisition and strategic workforce planning to employee engagement and compliance, we help enterprises build productive, resilient teams.",
    icon: Users,
    category: "Advisory",
    tag: "Human Capital",
    deliverables: [
      "Talent acquisition & strategic workforce planning",
      "Employee engagement & organizational alignment",
      "HR compliance frameworks & retention strategy",
    ],
    capabilities: [
      {
        title: "Talent Acquisition & Workforce Planning",
        description:
          "Align hiring pipelines, role definitions, and capacity planning with upcoming business and technology roadmaps.",
      },
      {
        title: "Employee Engagement & Retention",
        description:
          "Design structured engagement programs and clear team operating rhythms that strengthen retention and productivity.",
      },
      {
        title: "HR Compliance & Policy Alignment",
        description:
          "Establish consistent HR governance, audit-ready documentation, and organizational policy frameworks.",
      },
      {
        title: "Cross-Functional People Alignment",
        description:
          "Bridge human capital initiatives with IT, marketing, and L&D programs so people and operations scale together.",
      },
    ],
    outcome: "Human capital aligned with business goals to drive productivity and retention.",
  },
  {
    id: "learning-development",
    title: "Learning & Development",
    heroTitle: "Learning &",
    heroAccent: "Development.",
    description:
      "Tailored learning programs fostering continuous skill development and leadership growth through adaptive learning pathways, blended and microlearning, and performance assessments.",
    overview:
      "We design and implement tailored learning programs that foster continuous skill development and leadership growth — combining adaptive learning pathways, blended and microlearning formats, and structured performance assessments.",
    icon: GraduationCap,
    category: "Capability",
    tag: "L&D Programs",
    deliverables: [
      "Adaptive learning pathways, blended & microlearning",
      "Technical, management, agile & leadership training",
      "Performance assessments & capability measurement",
    ],
    capabilities: [
      {
        title: "Adaptive Learning Pathways",
        description:
          "Role-specific learning tracks crafted for engineers, project managers, architects, business analysts, and team leads.",
      },
      {
        title: "Blended & Microlearning Programs",
        description:
          "Combine instructor-led workshops with targeted microlearning modules designed for practical workplace application.",
      },
      {
        title: "Technical, Agile & Leadership Tracks",
        description:
          "Hands-on enablement covering software delivery, Agile/SAFe practices, stakeholder management, and leadership growth.",
      },
      {
        title: "Performance Assessments",
        description:
          "Measure capability uplift systematically with pre- and post-program assessments tied to organizational goals.",
      },
    ],
    outcome: "Measurable improvements in organizational capability and leadership growth.",
  },
  {
    id: "business-consulting",
    title: "Business Consulting",
    heroTitle: "Business",
    heroAccent: "Consulting.",
    description:
      "Guiding organizations through complex business challenges with change management, operational efficiency, and strategic alignment across IT, HR, marketing, and L&D.",
    overview:
      "Our consulting practice guides organizations through complex operational and transformation challenges — uniting change management, process efficiency, and strategic alignment across IT, HR, marketing, and L&D functions.",
    icon: Briefcase,
    category: "Advisory",
    tag: "Strategy & Change",
    deliverables: [
      "Change management & operational efficiency programs",
      "Identifying and closing gaps across IT, HR, marketing & L&D",
      "Steering governance, scope control & delivery excellence",
    ],
    capabilities: [
      {
        title: "Cross-Functional Gap Closure",
        description:
          "Identify and resolve operational disconnects across IT, HR, marketing, and L&D to create cohesive, high-performing teams.",
      },
      {
        title: "Change Management & Adoption",
        description:
          "Guide stakeholders through organizational transitions, system upgrades, and new workflow adoption with minimal friction.",
      },
      {
        title: "Steering & Quality Governance",
        description:
          "Enforce clear expectation management, scope control, Steering Committee alignment, and Change Control discipline.",
      },
      {
        title: "Operational Efficiency",
        description:
          "Streamline multi-department execution models to eliminate delivery bottlenecks and protect business value.",
      },
    ],
    outcome: "Cohesive, high-performing teams aligned around tangible business value.",
  },
];

export const companyMission =
  "To empower organizations by bridging operational gaps, fostering innovation, and enabling people and technology to thrive together.";

export interface ValueProposition {
  title: string;
  description: string;
  icon: LucideIcon;
}

export const valuePropositions: ValueProposition[] = [
  {
    title: "Veteran Leadership",
    description:
      "Founded by industry veterans, LeadSphere brings deep expertise and a proven track record in IT and consulting, delivering trusted guidance to clients navigating transformation.",
    icon: ShieldCheck,
  },
  {
    title: "Integrated Approach",
    description:
      "We break down silos across IT, HR, marketing, and learning, ensuring seamless collaboration and alignment with your business objectives.",
    icon: Layers,
  },
  {
    title: "Personalized Solutions",
    description:
      "Every engagement is tailored to unique organizational needs, leveraging data-driven insights and innovative strategies to drive sustainable growth.",
    icon: Target,
  },
  {
    title: "Continuous Support",
    description:
      "Beyond initial implementation, LeadSphere Solutions provides ongoing support, performance evaluation, and continuous learning opportunities to maximize adoption and impact.",
    icon: HeartHandshake,
  },
];

export const industriesServed = [
  "Technology & Startups",
  "Banking, Manufacturing, Utilities & Supply Chain",
  "Professional Services",
  "Retail & Customer Experience",
  "Education & Training",
] as const;

export const whyPartnerPoints = [
  "Access to a multidisciplinary team of IT and consulting experts",
  "Proven methodologies for bridging functional gaps across IT, HR, marketing, and L&D",
  "Commitment to measurable outcomes and long-term partnership",
  "Agile, startup-driven mindset focused on innovation and client success",
  "Strong Global Governance, Steering Committee, and Change Control discipline",
  "Multi-locational delivery across cloud and non-cloud applications and infrastructure",
] as const;

export interface TeamMember {
  name: string;
  initials: string;
  role: string;
  badge?: string;
  bio?: string;
  linkedin?: string;
}

export const teamMembers: TeamMember[] = [
  {
    name: "Ashok Kumar",
    initials: "AK",
    role: "COO — Project Management & QA Testing",
    badge: "Operations & QA",
    bio: "Chief Operating Officer leading project management, delivery coordination, and quality assurance testing across engagements.",
  },
  {
    name: "Rahul Kalagadda",
    initials: "RK",
    role: "CTO — AI & Software Engineering",
    badge: "CTO · AI & Cloud",
    bio: "Chief Technology Officer and AI Engineer specializing in LLM and RAG systems, deterministic policy guardrails, FastAPI backends, and full-stack delivery — architecting platforms including SevaSetu AI, EstateFlow, and LeadEngine.",
    linkedin: "https://www.linkedin.com/in/rahul-kalagadda/",
  },
  {
    name: "Dr. Amit Khandelwal",
    initials: "AK",
    role: "CEO, Founder & Client Partner",
    badge: "26+ Years Core IT",
    bio: "26+ years of Core IT experience steering multi-million global cloud and non-cloud transformations, governance, and delivery excellence across US, Europe, UK, Middle East, SEA & India.",
    linkedin: "https://www.linkedin.com/in/amitk1",
  },
];

export interface ProcessStep {
  code: string;
  title: string;
  description: string;
  icon: LucideIcon;
  timeframe: string;
  focus: string;
  artifacts: string[];
}

export const processSteps: ProcessStep[] = [
  {
    code: "DISCOVER",
    title: "DISCOVER",
    description: "Map current systems, data, and bottlenecks to find maximum leverage.",
    icon: MousePointer2,
    timeframe: "Phase 01",
    focus: "Operational Discovery & Cross-Functional Assessment",
    artifacts: [
      "IT, HR, marketing & L&D operational gap mapping",
      "System topology, infrastructure & capability inventory",
      "Baseline KPI & scope alignment criteria",
    ],
  },
  {
    code: "DESIGN",
    title: "DESIGN",
    description: "Architect target solutions — technology choice, integrations, and KPI criteria.",
    icon: Plus,
    timeframe: "Phase 02",
    focus: "Solution Architecture & Program Blueprint",
    artifacts: [
      "Cloud & non-cloud integration architecture",
      "Change management & workforce readiness blueprint",
      "Governance, quality & acceptance thresholds",
    ],
  },
  {
    code: "DEVELOP",
    title: "DEVELOP",
    description: "Build high-throughput pipelines, solutions, and training programs securely.",
    icon: Target,
    timeframe: "Phase 03",
    focus: "Engineering, Consulting & Capability Execution",
    artifacts: [
      "Applications, data analytics & automation workflows",
      "Adaptive learning & leadership training tracks",
      "Integrated testing and stakeholder checkpoints",
    ],
  },
  {
    code: "DEPLOY",
    title: "DEPLOY",
    description: "Ship to production with change governance, monitoring, and team enablement.",
    icon: ArrowUpRight,
    timeframe: "Phase 04",
    focus: "Production Rollout & Change Enablement",
    artifacts: [
      "Controlled transition with Steering & Change Control oversight",
      "Operational observability & quality verification",
      "Hands-on enablement and adoption playbooks",
    ],
  },
  {
    code: "SCALE",
    title: "SCALE",
    description: "Iterate on outcomes, support adoption, and expand capability org-wide.",
    icon: TrendingUp,
    timeframe: "Ongoing",
    focus: "Continuous Support & Performance Evaluation",
    artifacts: [
      "Ongoing support and performance evaluation",
      "Continuous learning and capability expansion",
      "Long-term operational alignment across business units",
    ],
  },
];

export interface ImpactMetric {
  value: number;
  prefix: string;
  suffix: string;
  label: string;
  decimals?: number;
  detail: string;
}

export const impactMetrics: ImpactMetric[] = [
  {
    value: 85,
    prefix: "",
    suffix: "%",
    label: "Process Automation",
    detail:
      "Manual triage, document extraction, and repetitive pipeline handoffs automated in production.",
  },
  {
    value: 3.8,
    prefix: "",
    suffix: "×",
    label: "Return on AI Investment",
    decimals: 1,
    detail:
      "Net operational and conversion return realized within the first two quarters of rollout.",
  },
  {
    value: 60,
    prefix: "",
    suffix: "%",
    label: "Faster Time-to-Market",
    detail:
      "Accelerated from discovery to production deployment using structured delivery sprints.",
  },
  {
    value: 48,
    prefix: "₹",
    suffix: "L+",
    label: "Enterprise Value Created",
    detail: "Measured savings and new pipeline value captured across active enterprise systems.",
  },
];

export const caseHighlights = [
  {
    title: "Medora",
    subtitle: "Modern Healthcare & Instant AI Care Platform",
    industry: "DIGITAL HEALTH & TELEMEDICINE",
    number: "4.9/5",
    metric: "patient satisfaction rating across 12,400+ reviews",
    challenge:
      "Long clinic wait times and confusing triage processes for families needing trusted care",
    solution: "Instant booking, HIPAA-compliant 24/7 AI companion, and electronic health records",
    image: "/images/projects/medora.png",
    liveUrl: "https://medusa-vert-eight.vercel.app?_vercel_share=092q8N21NFWhJssMg3yuHe58MyTyDFuH",
    className: "case-blue",
  },
  {
    title: "SevaSetu AI",
    subtitle: "Healthcare Sanctuary for Bharat",
    industry: "HEALTHCARE & BHARAT",
    number: "+82%",
    metric: "faster patient triage & scheme access",
    challenge: "Language barriers and complex PM-JAY scheme access in rural districts",
    solution: "Multimodal AI assistant with 12+ regional Indian languages and report OCR",
    image: "/images/projects/sevasetu.png",
    liveUrl: "https://health-ai-chatbot-lead-sphere.vercel.app/",
    className: "case-violet",
  },
  {
    title: "EstateFlow",
    subtitle: "AI-Powered Brokerage CRM",
    industry: "REAL ESTATE & CRM",
    number: "3.2×",
    metric: "pipeline conversion velocity",
    challenge: "Scattered buyer communication and manual tour scheduling bottlenecks",
    solution: "Intelligent pipeline manager with automated follow-up triggers and analytics",
    image: "/images/projects/estateflow.png",
    liveUrl: "https://web-crm-production.vercel.app/",
    className: "case-teal",
  },
];

export const WHATSAPP_DISPLAY = "+91 9821751538";
export const WHATSAPP_URL =
  "https://wa.me/919821751538?text=Hi%20LeadSphere%20Solutions%2C%20I%27d%20like%20to%20discuss%20a%20consultation.";

export interface FaqItem {
  q: string;
  a: string;
}

export const faqs: FaqItem[] = [
  {
    q: "What core services does LeadSphere Solutions provide?",
    a: "We combine AI engineering and automation with four core practices: Information Technology (IT) Solutions, Human Resources (HR) Consulting, Learning & Development, and Business Consulting — helping organizations bridge operational gaps across IT, HR, marketing, and L&D.",
  },
  {
    q: "How does LeadSphere approach engagements from discovery to rollout?",
    a: "Every engagement follows our Discover → Design → Develop → Deploy → Scale framework, backed by strong Steering Committee oversight, scope control, change management, and ongoing post-launch support.",
  },
  {
    q: "Which industries and regions do you serve?",
    a: "We serve Technology & Startups, Banking, Manufacturing, Utilities & Supply Chain, Professional Services, Retail & Customer Experience, and Education & Training across India, the US, Europe, UK, Middle East, and SEA.",
  },
  {
    q: "Who owns the code, models, and project deliverables?",
    a: "You retain full ownership of custom code, architectures, models, and training artifacts. We build vendor-neutral solutions across AWS, Google Cloud, Azure, and on-premise environments with zero proprietary lock-in.",
  },
  {
    q: "How do your Learning & Development and HR Consulting programs work?",
    a: "We design adaptive learning pathways, blended and microlearning tracks, technical/agile/leadership training, and workforce planning and engagement programs tied directly to performance assessments and business goals.",
  },
  {
    q: "How quickly can we get started with a consultation?",
    a: "You can message us directly on WhatsApp (+91 9821751538), email ceo@lspheres.com, or book a strategy call through our contact form — our team responds within one business day.",
  },
];
