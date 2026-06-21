export const programs = [
  { value: "btech-cs", label: "B.Tech Computer Science" },
  { value: "bba-db", label: "BBA Digital Business" },
  { value: "bsc-ds", label: "B.Sc Data Science" },
  { value: "not-sure", label: "Not sure yet" },
];

export const callbackTimes = [
  { value: "morning", label: "9 AM - 12 PM" },
  { value: "afternoon", label: "12 PM - 3 PM" },
  { value: "evening", label: "3 PM - 6 PM" },
  { value: "anytime", label: "Anytime" },
];

export const faqItems = [
  {
    question: "How do I apply for admission?",
    answer: "Start with the short inquiry form on this page. Our admissions team verifies your eligibility, shares program guidance, and helps you complete the full application. The entire process takes about 10 minutes to initiate, and a counselor follows up within 24 hours.",
    category: "Admissions",
  },
  {
    question: "What scholarships are available?",
    answer: "We offer merit-based scholarships (up to 100% tuition waiver), need-based financial aid (up to 50% reduction), early admission benefits (5% concession + priority hostel), and special category support including sports quotas and women in STEM grants. Our counselors help identify the best options for your profile.",
    category: "Scholarships",
  },
  {
    question: "What placement support do students receive?",
    answer: "From semester one, students receive resume reviews, aptitude training, mock interviews, internship pipelines, recruiter drives, and individual career coaching. Our Career Success team works with 240+ recruiter partners to ensure every eligible student has meaningful placement opportunities.",
    category: "Placements",
  },
  {
    question: "Can parents visit the campus before applying?",
    answer: "Absolutely. Families can book a guided campus tour with lab walkthroughs, hostel visits, safety briefings, and finance counseling. We encourage parents to see the facilities, meet faculty, and ask every question. Visits are available weekdays and select Saturdays.",
    category: "Campus Visit",
  },
  {
    question: "Is hostel accommodation safe and comfortable?",
    answer: "Yes. Separate secure hostels for men and women with 24/7 warden support, biometric entry, high-speed WiFi, nutritious multi-cuisine meals, recreation rooms, and round-the-clock security. Parents are welcome to inspect facilities during campus visits.",
    category: "Hostel",
  },
  {
    question: "What is the quality of faculty?",
    answer: "Our faculty blend deep academic credentials with real industry experience — from IIT, ISB, and NIT backgrounds, with careers at McKinsey, Fortune 500 companies, and research institutions. The student-to-faculty ratio ensures personalized attention and mentorship.",
    category: "Faculty",
  },
  {
    question: "Are internships guaranteed?",
    answer: "Internship preparation starts in semester three with portfolio reviews, industry projects, and recruiter introductions. While not guaranteed, 240+ students secured internships in the last cycle through our placement cell and corporate partnerships.",
    category: "Internships",
  },
  {
    question: "What is the admission process timeline?",
    answer: "Admissions open in January for the August intake. The process includes form submission, document verification, and a short personal interaction. Early applicants receive priority consideration for scholarships and hostel allocation.",
    category: "Admissions",
  },
];

export const brochureFeatures = [
  "Complete program curriculum details",
  "Fee structure & scholarship guide",
  "Placement records & recruiter list",
  "Campus facilities & hostel info",
  "Faculty profiles & research areas",
  "Admissions timeline & process",
];

export const chatMessages = [
  { role: "bot", text: "Hi! I'm Astra, your admissions assistant. I can help with programs, scholarships, placements, and campus visits." },
  { role: "bot", text: "What would you like to know more about today?" },
];

export const visitSlots = [
  { day: "Monday - Friday", time: "9:00 AM - 5:00 PM" },
  { day: "Saturday", time: "9:00 AM - 1:00 PM" },
];
