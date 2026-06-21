import {
  Award,
  BadgeCheck,
  BrainCircuit,
  BriefcaseBusiness,
  Building2,
  ChartNoAxesCombined,
  Code2,
  FileCode2,
  Globe,
  GraduationCap,
  HandHelping,
  Handshake,
  Lightbulb,
  LineChart,
  Medal,
  MessagesSquare,
  MonitorSmartphone,
  Network,
  Presentation,
  Rocket,
  ShieldCheck,
  Sparkles,
  Target,
  Trophy as TrophyIcon,
  UsersRound,
  BookOpen,
  ArrowUpRight,
  BarChart3,
  Star,
  ScrollText,
  CheckCircle2,
  Palette,
  Tent,
  Library,
  Dumbbell,
  UtensilsCrossed,
  Microscope,
  Laptop,
  Music,
  Code,
  Cpu,
  Puzzle,
  TreePine,
  HeartHandshake,
  Bike,
  Camera,
  Volume2,
  CalendarDays,
  UserCheck,
  Wallet,
  PiggyBank,
  BadgePercent,
  Landmark,
  CalendarRange,
  MicVocal,
  BookMarked
} from "lucide-react";
import type {
  Feature,
  PipelineStep,
  PlacementMetric,
  Program,
  SuccessStory,
  Testimonial,
  StudentTestimonial,
  ParentTestimonial,
  AlumniStory,
  TrustMetric,
  AccreditationItem,
  CampusStory,
  FacultyProfile,
  ScholarshipOption,
  StudentLifeItem,
  EventItem
} from "@/types/content";

export const navItems = [
  { label: "Home", href: "#" },
  { label: "Programs", href: "#programs" },
  { label: "Placements", href: "#placements" },
  { label: "Campus Life", href: "#campus" },
  { label: "Faculty", href: "#faculty" },
  { label: "Scholarships", href: "#scholarships" },
  { label: "Admissions", href: "#apply" },
  { label: "Contact", href: "#contact" }
];

export const programMenuItems = [
  {
    title: "Computer Science",
    description: "AI, cloud, full-stack engineering, and product-ready portfolios.",
    href: "#programs"
  },
  {
    title: "Digital Business",
    description: "Analytics, growth, finance basics, and startup operating skills.",
    href: "#programs"
  },
  {
    title: "Data Science",
    description: "Python, statistics, visualization, and applied machine learning.",
    href: "#programs"
  }
];

export const heroStats = [
  { value: "95%", label: "placement support", detail: "structured career readiness" },
  { value: "5,000+", label: "students mentored", detail: "across programs and clubs" },
  { value: "200+", label: "recruiter connects", detail: "internships and hiring drives" }
];

export const trustItems = [
  { label: "NAAC A+ Accredited", detail: "Quality benchmark" },
  { label: "Top 10 Regional Institute", detail: "Admissions Council 2026" },
  { label: "120+ Hiring Partners", detail: "Active recruiter network" },
  { label: "AICTE Aligned Programs", detail: "Future-ready curriculum" }
];

export const recruiters = ["TCS", "Infosys", "Wipro", "Zoho", "Accenture", "Cognizant", "HCL", "Freshworks", "Capgemini", "Deloitte", "Tech Mahindra", "KPMG"];

export const programs: Program[] = [
  {
    id: "cs",
    category: "Technology",
    eyebrow: "Engineering & Computing",
    title: "B.Tech Computer Science",
    outcome: "Become a software engineer who can build, ship, and explain real systems.",
    demand: "High demand across product and service companies",
    skills: ["AI foundations", "Cloud systems", "Full-stack apps", "Data structures"],
    roles: ["Software Engineer", "AI Developer", "Cloud Associate"],
    projects: ["SaaS dashboard", "AI assistant prototype", "Cloud deployment sprint"],
    internship: "Internship preparation starts in semester three with portfolio reviews.",
    proof: "16 portfolio projects + internship track",
    readiness: 92,
    icon: Code2,
    accent: "blue"
  },
  {
    id: "business",
    category: "Business",
    eyebrow: "Business & Strategy",
    title: "BBA Digital Business",
    outcome: "Become a business operator who understands strategy, growth, and execution.",
    demand: "Built for modern startups and digital-first enterprises",
    skills: ["Analytics", "Brand strategy", "Finance basics", "No-code ops"],
    roles: ["Growth Analyst", "Product Marketer", "Founder Track"],
    projects: ["Go-to-market plan", "Brand launch sprint", "Investor pitch deck"],
    internship: "Field projects and startup studio reviews build business confidence.",
    proof: "Live venture studio + pitch demo day",
    readiness: 88,
    icon: Presentation,
    accent: "gold"
  },
  {
    id: "data",
    category: "Data",
    eyebrow: "Data & Intelligence",
    title: "B.Sc Data Science",
    outcome: "Become a data professional who turns messy information into decisions.",
    demand: "Every sector needs decision-ready data talent",
    skills: ["Python", "Visualization", "Machine learning", "Statistics"],
    roles: ["Data Analyst", "ML Associate", "BI Specialist"],
    projects: ["Hiring analytics model", "Retail forecasting", "Executive BI report"],
    internship: "Students practice with industry datasets before recruiter showcases.",
    proof: "Industry datasets + capstone with mentors",
    readiness: 90,
    icon: ChartNoAxesCombined,
    accent: "teal"
  }
];

export const programCategories = ["All", "Technology", "Business", "Data"] as const;

export const placementMetrics: PlacementMetric[] = [
  { label: "Highest package", value: 18, prefix: "Rs ", suffix: " LPA", detail: "top offer across recent placement cycle" },
  { label: "Average package", value: 6.8, prefix: "Rs ", suffix: " LPA", decimals: 1, detail: "credible average for eligible placed students" },
  { label: "Placement support", value: 95, suffix: "%", detail: "students completing career readiness track" },
  { label: "Internships enabled", value: 240, suffix: "+", detail: "live projects, summer roles, and industry exposure" }
];

export const hiringDomains = ["Software", "Analytics", "Cloud", "Consulting", "Marketing", "Finance Ops", "Product", "Support Engineering"];

export const successStories: SuccessStory[] = [
  {
    name: "Ananya Rao",
    program: "B.Tech CSE",
    role: "Associate Software Engineer",
    company: "Zoho",
    quote: "My portfolio became the strongest part of my interview. I could show what I had built, not just what I had studied.",
    initials: "AR"
  },
  {
    name: "Rahul Menon",
    program: "B.Sc Data Science",
    role: "Data Analyst",
    company: "Accenture",
    quote: "The capstone reviews helped me explain business impact clearly. That changed how recruiters responded to me.",
    initials: "RM"
  },
  {
    name: "Diya Shah",
    program: "BBA Digital Business",
    role: "Growth Associate",
    company: "Freshworks",
    quote: "The live venture sprint gave me real examples for every interview question about ownership and problem solving.",
    initials: "DS"
  }
];

export const pipelineSteps: PipelineStep[] = [
  { label: "Learning", description: "Concept clarity through labs, cases, and guided practice.", icon: GraduationCap },
  { label: "Projects", description: "Portfolio-grade work reviewed by mentors and faculty.", icon: FileCode2 },
  { label: "Mentorship", description: "Resume, interview, and career direction support.", icon: Handshake },
  { label: "Internship", description: "Industry exposure through sprints and partner connects.", icon: Network },
  { label: "Placement", description: "Recruiter showcases, drives, and final offer support.", icon: TrophyIcon }
];

export const features: Feature[] = [
  {
    title: "Industry mentorship",
    description: "Weekly mentor rooms with practitioners who review projects, resumes, and career direction.",
    icon: Handshake
  },
  {
    title: "Live projects",
    description: "Students ship portfolio-grade projects tied to business, technology, and community outcomes.",
    icon: Rocket
  },
  {
    title: "Smart classrooms",
    description: "Hybrid-ready learning spaces, collaborative screens, recorded sessions, and lab-first delivery.",
    icon: MonitorSmartphone
  },
  {
    title: "Placement support",
    description: "A structured employability journey with aptitude, interviews, internships, and recruiter connects.",
    icon: BriefcaseBusiness
  },
  {
    title: "Startup ecosystem",
    description: "Founder circles, prototype grants, demo days, and expert office hours for student ventures.",
    icon: Lightbulb
  },
  {
    title: "Experienced faculty",
    description: "Faculty blend academic depth with consulting, research, and hands-on industry experience.",
    icon: GraduationCap
  },
  {
    title: "AI-powered learning",
    description: "Personalized practice, progress nudges, and counselor insights help students stay on track.",
    icon: BrainCircuit
  },
  {
    title: "Career guidance",
    description: "Dedicated counselors map strengths to pathways, review progress, and adjust plans each semester.",
    icon: Target
  },
  {
    title: "Soft skills mastery",
    description: "Communication, leadership, and presentation skills built through workshops and peer critiques.",
    icon: MessagesSquare
  },
  {
    title: "Internship support",
    description: "End-to-end placement prep with resume clinics, mock interviews, and recruiter introductions.",
    icon: HandHelping
  }
];

export const testimonials: Testimonial[] = [
  {
    quote:
      "I came in unsure about engineering. The mentor system helped me build real apps, win a hackathon, and earn my first internship.",
    name: "Ananya Rao",
    role: "CSE student, placed at Zoho",
    type: "Student"
  },
  {
    quote:
      "The admissions team was transparent about fees, safety, hostel life, and career support. That gave our family real confidence.",
    name: "Meera Nair",
    role: "Parent of first-year student",
    type: "Parent"
  },
  {
    quote:
      "My capstone became the story I told in interviews. The placement cell knew exactly how to help me position it.",
    name: "Rahul Menon",
    role: "Alumni, data analyst at Accenture",
    type: "Alumni"
  }
];

export const studentTestimonials: StudentTestimonial[] = [
  {
    name: "Ananya Rao",
    program: "B.Tech Computer Science",
    quote: "I came in unsure about engineering. Within two semesters, I had built real apps, won a hackathon, and earned my first internship. The mentor system didn't just teach me code\u2014it showed me I belonged.",
    achievement: "Won inter-college hackathon \u2022 Placed at Zoho",
    role: "Associate Software Engineer, Zoho",
    initials: "AR",
    imageIndex: 0
  },
  {
    name: "Rohan Desai",
    program: "B.Sc Data Science",
    quote: "I chose this institute because they promised industry datasets and real projects. They delivered. By my third year, I had a portfolio that got me noticed by top recruiters before I even graduated.",
    achievement: "Published research paper \u2022 Placed at Deloitte",
    role: "Data Analyst, Deloitte",
    initials: "RD",
    imageIndex: 1
  },
  {
    name: "Priya Iyer",
    program: "BBA Digital Business",
    quote: "The startup studio changed everything. I built a venture from scratch, pitched to real investors, and landed a growth role before my final exams. This place doesn't just teach\u2014it launches.",
    achievement: "Won pitch competition \u2022 Placed at Freshworks",
    role: "Growth Associate, Freshworks",
    initials: "PI",
    imageIndex: 2
  }
];

export const parentTestimonials: ParentTestimonial[] = [
  {
    name: "Meera Nair",
    childInfo: "Parent of Ananya, B.Tech CSE \u2022 Placed at Zoho",
    quote: "What gave our family confidence was the complete transparency. From fee structure to hostel safety to placement data\u2014every question was answered clearly. We never felt like we were making a blind decision.",
    emphasis: "Complete transparency gave our family real peace of mind.",
    initials: "MN"
  },
  {
    name: "Suresh Krishnan",
    childInfo: "Parent of Arjun, B.Sc Data Science \u2022 Placed at Accenture",
    quote: "We were nervous about sending our son to a big city for college. The faculty personally called us after the first month to share his progress. That level of care is rare. We knew he was in safe hands.",
    emphasis: "The faculty called us personally. That care is rare.",
    initials: "SK"
  },
  {
    name: "Latha Venkatesh",
    childInfo: "Parent of Kavya, BBA Digital Business",
    quote: "What impressed us most was the career preparation. The placement team worked with our daughter from year one\u2014building her resume, practicing interviews, connecting her with mentors. We didn't just enroll her in a college; we invested in her future.",
    emphasis: "They prepared her for a career from day one, not just exams.",
    initials: "LV"
  }
];

export const alumniStories: AlumniStory[] = [
  {
    name: "Rahul Menon",
    role: "Data Analyst",
    company: "Accenture",
    program: "B.Sc Data Science",
    summary: "Rahul transformed from a shy first-year student into a confident data professional who presents insights to client leadership teams.",
    milestone: "Promoted to Senior Analyst within 18 months",
    initials: "RM",
    year: 2022
  },
  {
    name: "Diya Shah",
    role: "Growth Associate",
    company: "Freshworks",
    program: "BBA Digital Business",
    summary: "Diya launched a student venture during her second year that won the institute's pitch competition. She now leads growth campaigns for a SaaS product used globally.",
    milestone: "Featured in Freshworks' emerging talent spotlight",
    initials: "DS",
    year: 2023
  },
  {
    name: "Arvind Nair",
    role: "Software Engineer",
    company: "Microsoft",
    program: "B.Tech Computer Science",
    summary: "Arvind's capstone project on cloud infrastructure was selected by Microsoft's university hiring team. He now builds distributed systems used by millions.",
    milestone: "Selected for Microsoft's Aspire Leadership Program",
    initials: "AN",
    year: 2021
  }
];

export const trustMetrics: TrustMetric[] = [
  { label: "Students enrolled", value: 5200, prefix: "", suffix: "+", detail: "Across all programs and years", icon: UsersRound },
  { label: "Recruiter partners", value: 240, prefix: "", suffix: "+", detail: "Active hiring relationships", icon: Building2 },
  { label: "Faculty experts", value: 150, prefix: "", suffix: "+", detail: "Industry experience and PhDs", icon: GraduationCap },
  { label: "Placement rate", value: 95, prefix: "", suffix: "%", decimals: 0, detail: "Eligible students placed", icon: Target },
  { label: "Years of excellence", value: 22, prefix: "", suffix: "+", detail: "Serving the education community", icon: Award },
  { label: "Industry partners", value: 100, prefix: "", suffix: "+", detail: "Collaborations and MoUs", icon: Handshake }
];

export const accreditationItems: AccreditationItem[] = [
  { name: "NAAC A+ Grade", issuer: "National Assessment and Accreditation Council", description: "Highest quality benchmark for higher education institutions", icon: BadgeCheck, type: "accreditation", year: "2025" },
  { name: "AICTE Approved", issuer: "All India Council for Technical Education", description: "All technical programs comply with national curriculum standards", icon: ScrollText, type: "compliance", year: "2026" },
  { name: "Top 10 Regional Institute", issuer: "Education World Rankings", description: "Ranked among the top institutions in the region for academic excellence", icon: TrophyIcon, type: "recognition", year: "2025" },
  { name: "Best Placement Support", issuer: "India Education Awards", description: "Recognized for outstanding career readiness and placement outcomes", icon: Medal, type: "award", year: "2024" },
  { name: "Innovation in Education", issuer: "EdTech Council of India", description: "Awarded for AI-powered learning platforms and curriculum innovation", icon: Star, type: "award", year: "2025" },
  { name: "ISO 9001:2015 Certified", issuer: "International Organization for Standardization", description: "Quality management systems for academic and administrative processes", icon: CheckCircle2, type: "compliance", year: "2025" }
];

export const campusStories: CampusStory[] = [
  { title: "Innovation labs", description: "AI, robotics, cloud, and IoT labs where theory becomes working prototypes. Every student gets hands-on access.", icon: Microscope, color: "blue", size: "xl" },
  { title: "Smart classrooms", description: "Hybrid-ready rooms with collaborative screens, lecture capture, and real-time polling for active learning.", icon: MonitorSmartphone, color: "teal", size: "md" },
  { title: "Library & resource center", description: "Digital archives, research journals, quiet study pods, and group collaboration zones open late.", icon: Library, color: "purple", size: "md" },
  { title: "Sports arena", description: "Indoor and outdoor facilities for cricket, basketball, tennis, athletics, and fitness training.", icon: Dumbbell, color: "amber", size: "lg" },
  { title: "Hostel life", description: "Separate secure hostels with 24/7 warden support, high-speed WiFi, nutritious meals, and recreation rooms.", icon: Tent, color: "rose", size: "md" },
  { title: "Cafeteria & food court", description: "Multi-cuisine dining with hygienic kitchens, student hangout spaces, and dietary preference options.", icon: UtensilsCrossed, color: "emerald", size: "md" },
  { title: "Campus events", description: "Annual fests, tech summits, cultural nights, and industry conclaves that bring the campus community together.", icon: Music, color: "indigo", size: "lg" },
  { title: "Collaborative spaces", description: "Open areas, startup pods, design studios, and breakout zones designed for teamwork and spontaneous ideation.", icon: Laptop, color: "blue", size: "sm" }
];

export const facultyProfiles: FacultyProfile[] = [
  {
    name: "Dr. Kavya Srinivasan",
    title: "Dean, School of Computing",
    qualifications: "Ph.D, AI & Machine Learning \u2022 IIT Madras",
    experience: "18 years teaching and AI research with 40+ publications",
    achievements: ["Published 40+ research papers in top-tier journals", "Guided 12 Ph.D scholars", "Built 3 industry research partnerships"],
    focus: "AI, deep learning, and computational thinking",
    initials: "KS",
    icon: Sparkles
  },
  {
    name: "Prof. Arvind Shah",
    title: "Director, Career Success",
    qualifications: "MBA \u2022 XLRI Jamshedpur",
    experience: "20+ years in campus hiring, talent strategy, and corporate partnerships",
    achievements: ["Built hiring programs with 90+ recruiters", "Placed 1,200+ students in top companies", "Designed employability curriculum across 8 programs"],
    focus: "Career readiness, industry engagement, and mentorship",
    initials: "AS",
    icon: LineChart
  },
  {
    name: "Dr. Nisha Varma",
    title: "Head, School of Business",
    qualifications: "Ph.D, Strategy & Innovation \u2022 ISB Hyderabad",
    experience: "Ex-consultant at McKinsey, startup advisor, curriculum architect",
    achievements: ["Advised 6 early-stage startups through growth phases", "Designed India's first BBA in Digital Business", "Keynote speaker at 14 education summits"],
    focus: "Business strategy, entrepreneurship, and digital transformation",
    initials: "NV",
    icon: Building2
  },
  {
    name: "Prof. Ravi Krishnan",
    title: "Lead, Data Science Program",
    qualifications: "M.Tech, Data Engineering \u2022 NIT Trichy",
    experience: "12 years in data science, analytics consulting, and academics",
    achievements: ["Built analytics solutions for Fortune 500 clients", "Developed 8 industry-grade capstone datasets", "Awarded Best Faculty in Data Science 2024"],
    focus: "Statistical modeling, ML ops, and data storytelling",
    initials: "RK",
    icon: BarChart3
  }
];

export const scholarshipOptions: ScholarshipOption[] = [
  {
    title: "Merit scholarships",
    description: "For students with outstanding academic records or entrance exam performance.",
    benefits: ["Up to 100% tuition fee waiver", "Merit renewal each semester", "Based on 12th grade or entrance score"],
    icon: Medal,
    highlight: true
  },
  {
    title: "Financial aid",
    description: "Need-based assistance for eligible students from families requiring structured support.",
    benefits: ["Tuition reduction up to 50%", "Simple application process", "Counselor-guided documentation"],
    icon: HeartHandshake
  },
  {
    title: "EMI & fee planning",
    description: "Flexible payment options that make quality education accessible without financial strain.",
    benefits: ["No-cost EMI up to 24 months", "Zero down payment options", "Personalized finance counseling"],
    icon: Wallet
  },
  {
    title: "Early admission benefit",
    description: "Special benefits for students who apply and confirm admission before the deadline.",
    benefits: ["5% fee concession", "Priority hostel allocation", "Free career assessment session"],
    icon: CalendarRange
  },
  {
    title: "Special category support",
    description: "Additional assistance for sports achievers, women in STEM, and economically weaker sections.",
    benefits: ["Sports quota scholarships", "STEM women's grant", "EWS fee reduction program"],
    icon: BadgePercent
  }
];

export const studentLifeItems: StudentLifeItem[] = [
  { title: "Tech clubs", description: "Code nights, AI study groups, open-source sprints, and hackathon prep squads.", icon: Code, tags: ["Coding", "AI", "Open Source"] },
  { title: "Hackathons", description: "48-hour build sprints where students create real products, win prizes, and get recruiter attention.", icon: Cpu, tags: ["Build", "Compete", "Win"] },
  { title: "Cultural festivals", description: "Annual campus fest with music, dance, drama, art exhibitions, and inter-college competitions.", icon: Palette, tags: ["Music", "Drama", "Art"] },
  { title: "Sports & fitness", description: "Intra-college leagues, fitness challenges, yoga sessions, and annual sports day.", icon: Bike, tags: ["Cricket", "Basketball", "Fitness"] },
  { title: "Leadership programs", description: "Student council, club heads, event organizers\u2014real leadership roles with real responsibilities.", icon: UserCheck, tags: ["Council", "Mentoring", "Management"] },
  { title: "Innovation studio", description: "A dedicated space and grant pool for student startups, prototypes, and social impact projects.", icon: Lightbulb, tags: ["Startup", "Grants", "Mentorship"] },
  { title: "Photography & media", description: "Campus media team covering events, creating content, and running the institute\u2019s digital presence.", icon: Camera, tags: ["Content", "Design", "Media"] },
  { title: "Community outreach", description: "Student-led initiatives for social impact including teaching, sustainability, and rural tech access.", icon: TreePine, tags: ["NGO", "Sustainability", "Teaching"] }
];

export const eventItems: EventItem[] = [
  { title: "AI & Cloud Workshop", description: "Hands-on workshop on deploying machine learning models on cloud infrastructure.", date: "Jun 12, 2026", category: "workshop", icon: BrainCircuit },
  { title: "Startup Founder Talk", description: "Guest session with a YC-backed founder on building products and raising capital.", date: "Jun 20, 2026", category: "guest-session", icon: MicVocal },
  { title: "CodeStorm Hackathon", description: "48-hour coding sprint to build solutions for real-world industry challenges.", date: "Jul 5-6, 2026", category: "hackathon", icon: Cpu },
  { title: "Business Case Challenge", description: "Inter-college competition where teams solve live business problems for real companies.", date: "Jul 18, 2026", category: "competition", icon: Puzzle },
  { title: "Annual Cultural Fest", description: "Three days of music, dance, drama, art, and inter-college competitions celebrating creativity.", date: "Aug 8-10, 2026", category: "cultural", icon: Music },
  { title: "Data Science Summit", description: "Industry experts share trends in AI, analytics, and data engineering with live demonstrations.", date: "Aug 22, 2026", category: "workshop", icon: BarChart3 }
];

export const faculty = [
  {
    name: "Dr. Kavya Srinivasan",
    title: "Dean, Computing",
    proof: "18 years teaching and AI research",
    icon: Sparkles
  },
  {
    name: "Prof. Arvind Shah",
    title: "Director, Career Success",
    proof: "Built hiring programs with 90+ recruiters",
    icon: LineChart
  },
  {
    name: "Dr. Nisha Varma",
    title: "Head, Business School",
    proof: "Ex-consultant, startup advisor, curriculum architect",
    icon: Building2
  }
];

export const faqs = [
  { question: "How do I apply for admission?", answer: "Start with the short inquiry form. Our admissions team verifies eligibility, shares program guidance, and helps you complete the application." },
  { question: "Are scholarships available?", answer: "Yes. Merit, need-based, sports, and early applicant scholarships are available subject to eligibility and seat availability." },
  { question: "What placement support do students receive?", answer: "Students receive resume reviews, aptitude training, mock interviews, internship pipelines, recruiter drives, and individual career coaching." },
  { question: "Can parents visit the campus?", answer: "Yes. Families can book a guided campus visit with lab walkthroughs, hostel consultation, safety briefing, and finance counseling." }
];

export const stats = [
  { label: "Highest package", value: 18, prefix: "\u20B9", suffix: " LPA" },
  { label: "Average package", value: 6.8, prefix: "\u20B9", suffix: " LPA", decimals: 1 },
  { label: "Placement assistance", value: 100, suffix: "%" },
  { label: "Internships enabled", value: 240, suffix: "+" }
];

export const credibility = [
  { icon: ShieldCheck, label: "Safe campus" },
  { icon: BadgeCheck, label: "Transparent admissions" },
  { icon: UsersRound, label: "Parent counseling" }
];
