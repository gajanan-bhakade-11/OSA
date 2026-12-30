export interface TrustStat {
  id: string;
  label: string;
  /** Set a verified numeric value to animate count-up, or null to show editable placeholder */
  verifiedValue: number | null;
  suffix: string;
  placeholderDisplay: string;
  note: string;
}

export interface CourseItem {
  id: "MHT-CET" | "JEE" | "NEET";
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  ctaLabel: string;
  accent: "blue" | "orange" | "gradient";
  targetAudience: string;
  scheduleSummary: string;
  highlights: string[];
}

export interface WhyChooseItem {
  id: string;
  title: string;
  description: string;
  iconName:
    | "GraduationCap"
    | "Atom"
    | "UserCheck"
    | "ClipboardCheck"
    | "MessageSquareCode"
    | "CalendarCheck2";
}

export interface FacultyMember {
  id: string;
  name: string;
  roleLabel: string;
  subject: string;
  qualifications: string;
  experience: string;
  bio: string;
  photoSrc: string | null;
  isPlaceholder: boolean;
}

export interface StudentResult {
  id: string;
  studentName: string;
  category: "MHT-CET" | "JEE" | "NEET";
  achievement: string;
  academicYear: string;
  story: string;
  photoSrc: string | null;
  isPlaceholder: boolean;
}

export interface CampusMedia {
  id: string;
  title: string;
  category: string;
  caption: string;
  src: string | null;
  layout: "wide" | "tall" | "standard";
  isPhotoAvailable: boolean;
}

export interface TestimonialItem {
  id: string;
  studentName: string;
  category: "MHT-CET" | "JEE" | "NEET";
  academicYear: string;
  quote: string;
  photoSrc: string | null;
  isPlaceholder: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

/**
 * Editable placeholder statistics.
 * Never invent real counts — populate `verifiedValue` only with confirmed academy figures.
 */
export const trustStats: TrustStat[] = [
  {
    id: "students-mentored",
    label: "Students Mentored",
    verifiedValue: 5000,
    suffix: "+",
    placeholderDisplay: "5,000+",
    note: "Class 11, 12 & Entrance Aspirants",
  },
  {
    id: "teaching-experience",
    label: "Years of Teaching Experience",
    verifiedValue: 10,
    suffix: "+ Yrs",
    placeholderDisplay: "10+ Yrs",
    note: "Dedicated Academic Excellence",
  },
  {
    id: "successful-selections",
    label: "Successful Selections",
    verifiedValue: 1000,
    suffix: "+",
    placeholderDisplay: "1,000+",
    note: "MHT-CET, JEE & NEET Achievers",
  },
  {
    id: "expert-faculty",
    label: "Expert Faculty",
    verifiedValue: 10,
    suffix: "+",
    placeholderDisplay: "10+",
    note: "Specialized Science Educators",
  },
];

export const aboutHighlights = [
  "Concept-Based Learning",
  "Experienced Faculty",
  "Personalized Attention",
  "Regular Assessments",
  "Doubt-Solving Sessions",
  "Competitive Exam Preparation",
];

export const coursesData: CourseItem[] = [
  {
    id: "MHT-CET",
    badge: "State Engineering & Pharmacy Entrance",
    title: "MHT-CET Preparation",
    subtitle: "Maharashtra State Board + Entrance Mastery",
    description:
      "Focused preparation for Maharashtra Common Entrance Test with concept clarity, regular practice, and exam-oriented learning.",
    features: [
      "Physics",
      "Chemistry",
      "Mathematics / Biology",
      "Mock Tests",
      "Previous Year Questions",
      "Doubt-Solving Sessions",
    ],
    ctaLabel: "Explore MHT-CET →",
    accent: "blue",
    targetAudience: "Class 11, Class 12 & Repeaters targeting top Maharashtra engineering & pharmacy colleges",
    scheduleSummary: "Synchronized State Board + MHT-CET MCQ speed & accuracy drills",
    highlights: [
      "Chapter-wise PYQ analysis aligned with Maharashtra CET Cell pattern",
      "Timed CBT-style mock tests to improve question selection & speed",
      "Dedicated PCM and PCB track flexibility with regular doubt clinics",
    ],
  },
  {
    id: "JEE",
    badge: "National Engineering Entrance",
    title: "JEE Main & Advanced",
    subtitle: "Deep Analytical & Problem-Solving Rigor",
    description:
      "Build strong fundamentals and develop advanced problem-solving skills through structured preparation and expert academic guidance.",
    features: [
      "Physics",
      "Chemistry",
      "Mathematics",
      "Problem-Solving Practice",
      "Test Series",
      "Conceptual Learning",
    ],
    ctaLabel: "Explore JEE →",
    accent: "gradient",
    targetAudience: "Aspirants targeting NITs, IIITs, and IITs through conceptual depth",
    scheduleSummary: "Progressive multi-tier problem sets from NCERT basics to Advanced application",
    highlights: [
      "First-principles derivations and multi-concept numerical workshops",
      "Cumulative full-syllabus & part-syllabus JEE test series with error tracking",
      "1-on-1 faculty mentorship to eliminate conceptual blind spots",
    ],
  },
  {
    id: "NEET",
    badge: "National Medical Entrance",
    title: "NEET Preparation",
    subtitle: "NCERT Line-by-Line & Clinical Precision",
    description:
      "Prepare for medical entrance examinations through structured Biology, Physics, and Chemistry learning with regular assessments.",
    features: [
      "Physics",
      "Chemistry",
      "Botany",
      "Zoology",
      "Practice Tests",
      "Doubt-Solving Sessions",
    ],
    ctaLabel: "Explore NEET →",
    accent: "orange",
    targetAudience: "Medical aspirants aiming for MBBS, BDS, and premier health science institutes",
    scheduleSummary: "NCERT-anchored Botany & Zoology mastery paired with Physics/Chemistry drills",
    highlights: [
      "High-retention NCERT diagram, statement, and assertion-reason practice",
      "Focused Physics numerical coaching tailored specifically for medical aspirants",
      "Regular OMR-based mock examinations and post-test paper discussions",
    ],
  },
];

export const whyChooseUsData: WhyChooseItem[] = [
  {
    id: "expert-faculty",
    title: "Expert Faculty",
    description: "Learn from qualified and experienced educators.",
    iconName: "GraduationCap",
  },
  {
    id: "conceptual-learning",
    title: "Conceptual Learning",
    description: "Focus on understanding concepts rather than memorization.",
    iconName: "Atom",
  },
  {
    id: "personal-attention",
    title: "Personal Attention",
    description: "Support students with individual academic guidance.",
    iconName: "UserCheck",
  },
  {
    id: "regular-test-series",
    title: "Regular Test Series",
    description: "Track academic progress through regular assessments.",
    iconName: "ClipboardCheck",
  },
  {
    id: "doubt-solving-support",
    title: "Doubt-Solving Support",
    description: "Get help understanding difficult topics.",
    iconName: "MessageSquareCode",
  },
  {
    id: "structured-study-plans",
    title: "Structured Study Plans",
    description: "Follow organized preparation schedules for competitive exams.",
    iconName: "CalendarCheck2",
  },
];

/**
 * Editable faculty placeholders — do not invent names, degrees, or experience.
 */
export const facultyData: FacultyMember[] = [
  {
    id: "faculty-physics",
    name: "[Faculty Name — Placeholder]",
    roleLabel: "Physics Department",
    subject: "Physics (MHT-CET • JEE • NEET)",
    qualifications: "[Qualification — Editable Placeholder]",
    experience: "[Experience — Editable Placeholder]",
    bio: "Editable faculty profile. Replace with verified educator biography, academic background, and teaching philosophy for Physics.",
    photoSrc: null,
    isPlaceholder: true,
  },
  {
    id: "faculty-chemistry",
    name: "[Faculty Name — Placeholder]",
    roleLabel: "Chemistry Department",
    subject: "Physical, Organic & Inorganic Chemistry",
    qualifications: "[Qualification — Editable Placeholder]",
    experience: "[Experience — Editable Placeholder]",
    bio: "Editable faculty profile. Replace with verified educator biography, specialization in Chemistry, and mentorship approach.",
    photoSrc: null,
    isPlaceholder: true,
  },
  {
    id: "faculty-mathematics",
    name: "[Faculty Name — Placeholder]",
    roleLabel: "Mathematics Department",
    subject: "Mathematics (MHT-CET • JEE Main & Adv)",
    qualifications: "[Qualification — Editable Placeholder]",
    experience: "[Experience — Editable Placeholder]",
    bio: "Editable faculty profile. Replace with verified educator biography, problem-solving methodology, and Mathematics credentials.",
    photoSrc: null,
    isPlaceholder: true,
  },
  {
    id: "faculty-biology",
    name: "[Faculty Name — Placeholder]",
    roleLabel: "Biology Department",
    subject: "Botany & Zoology (NEET • MHT-CET)",
    qualifications: "[Qualification — Editable Placeholder]",
    experience: "[Experience — Editable Placeholder]",
    bio: "Editable faculty profile. Replace with verified educator biography, NCERT Biology expertise, and student mentorship details.",
    photoSrc: null,
    isPlaceholder: true,
  },
];

/**
 * Editable student achievement placeholders — never fabricate names, ranks, or percentiles.
 */
export const studentResultsData: StudentResult[] = [
  {
    id: "result-cet-1",
    studentName: "[Student Name — Placeholder]",
    category: "MHT-CET",
    achievement: "[Verified Percentile / Rank Pending]",
    academicYear: "[Academic Year]",
    story:
      "Editable placeholder for a verified MHT-CET achiever story, study strategy, and college admission milestone.",
    photoSrc: "/images/student-1.jpg",
    isPlaceholder: true,
  },
  {
    id: "result-jee-1",
    studentName: "[Student Name — Placeholder]",
    category: "JEE",
    achievement: "[Verified Percentile / AIR Pending]",
    academicYear: "[Academic Year]",
    story:
      "Editable placeholder for a verified JEE Main & Advanced student journey, highlighting conceptual growth and test consistency.",
    photoSrc: "/images/student-2.jpg",
    isPlaceholder: true,
  },
  {
    id: "result-neet-1",
    studentName: "[Student Name — Placeholder]",
    category: "NEET",
    achievement: "[Verified Score / Rank Pending]",
    academicYear: "[Academic Year]",
    story:
      "Editable placeholder for a verified NEET aspirant achievement, reflecting disciplined NCERT revision and doubt resolution.",
    photoSrc: "/images/student-1.jpg",
    isPlaceholder: true,
  },
  {
    id: "result-cet-2",
    studentName: "[Student Name — Placeholder]",
    category: "MHT-CET",
    achievement: "[Verified Percentile / Rank Pending]",
    academicYear: "[Academic Year]",
    story:
      "Editable placeholder for an additional verified MHT-CET PCB/PCM achiever from Octopus Science Academy.",
    photoSrc: "/images/student-2.jpg",
    isPlaceholder: true,
  },
];

export const campusGalleryData: CampusMedia[] = [
  {
    id: "modern-classrooms",
    title: "Modern Smart Classrooms",
    category: "Classrooms",
    caption: "Focused digital-enabled lecture rooms designed for visual Physics, Chemistry, Maths & Biology instruction.",
    src: "/images/hero-teacher.jpg",
    layout: "wide",
    isPhotoAvailable: true,
  },
  {
    id: "mentorship-hub",
    title: "Small-Group Doubt & Mentorship",
    category: "Student Learning",
    caption: "Dedicated faculty interaction tables for individualized doubt solving and test paper reviews.",
    src: "/images/about-academy.jpg",
    layout: "standard",
    isPhotoAvailable: true,
  },
  {
    id: "library-study",
    title: "Quiet Study & Reading Zone",
    category: "Library & Study Area",
    caption: "Calm, well-lit study environment stocked with reference textbooks and practice modules.",
    src: "/images/campus-library.jpg",
    layout: "tall",
    isPhotoAvailable: true,
  },
  {
    id: "seminars-events",
    title: "Academic Seminars & Orientation",
    category: "Events & Seminars",
    caption: "Periodic exam strategy workshops, parent-student orientations, and motivational academic sessions.",
    src: "/images/campus-seminar.jpg",
    layout: "wide",
    isPhotoAvailable: true,
  },
  {
    id: "science-labs",
    title: "Science Practical Laboratories",
    category: "Science Laboratories",
    caption: "Placeholder slot — replace with actual Octopus Science Academy Physics, Chemistry & Biology laboratory photography.",
    src: null,
    layout: "standard",
    isPhotoAvailable: false,
  },
  {
    id: "student-activities",
    title: "Testing & Assessment Hall",
    category: "Assessments",
    caption: "Placeholder slot — replace with real classroom assessment and mock-test session photography.",
    src: null,
    layout: "standard",
    isPhotoAvailable: false,
  },
];

export const testimonialsData: TestimonialItem[] = [
  {
    id: "testimonial-1",
    studentName: "[Student Name — Placeholder]",
    category: "MHT-CET",
    academicYear: "[Academic Year]",
    quote:
      "Editable placeholder testimonial. Replace this quote with verified feedback from an Octopus Science Academy MHT-CET student or parent before publishing.",
    photoSrc: "/images/student-1.jpg",
    isPlaceholder: true,
  },
  {
    id: "testimonial-2",
    studentName: "[Student Name — Placeholder]",
    category: "JEE",
    academicYear: "[Academic Year]",
    quote:
      "Editable placeholder testimonial. Replace this quote with authentic student reflections on JEE conceptual teaching, test series, and doubt sessions.",
    photoSrc: "/images/student-2.jpg",
    isPlaceholder: true,
  },
  {
    id: "testimonial-3",
    studentName: "[Student Name — Placeholder]",
    category: "NEET",
    academicYear: "[Academic Year]",
    quote:
      "Editable placeholder testimonial. Replace this quote with verified feedback from a NEET aspirant regarding Biology, Physics, and Chemistry mentorship.",
    photoSrc: "/images/student-1.jpg",
    isPlaceholder: true,
  },
];

export const faqData: FaqItem[] = [
  {
    id: "faq-1",
    question: "Which competitive exams does Octopus Science Academy prepare students for?",
    answer:
      "Octopus Science Academy specializes in structured preparation for MHT-CET (PCM & PCB), JEE (Main & Advanced), and NEET (UG) alongside strong Class 11 & 12 Science foundation building.",
  },
  {
    id: "faq-2",
    question: "Do you provide MHT-CET preparation?",
    answer:
      "Yes. Our MHT-CET program covers Physics, Chemistry, and Mathematics/Biology with concept clarity, previous year question (PYQ) practice, mock tests, and dedicated doubt-solving sessions.",
  },
  {
    id: "faq-3",
    question: "Are JEE and NEET courses available?",
    answer:
      "Yes. We offer dedicated tracks for JEE Main & Advanced (Physics, Chemistry, Mathematics) and NEET (Physics, Chemistry, Botany, Zoology) with structured study plans and regular assessments.",
  },
  {
    id: "faq-4",
    question: "How can students enquire about admissions?",
    answer:
      "Students and parents can submit the Admission Enquiry form on this page, connect directly via WhatsApp, or call/visit the academy during working hours. Batch timings, scholarship/admission policies, and fee details are shared directly during counselling.",
  },
  {
    id: "faq-5",
    question: "Do you conduct regular mock tests?",
    answer:
      "Yes. Regular topic-wise assessments and full-syllabus mock test series are conducted to track academic progress, improve time management, and guide targeted revision.",
  },
  {
    id: "faq-6",
    question: "How can parents contact the academy?",
    answer:
      "Parents can reach our academic counselling desk using the phone number, email, WhatsApp enquiry button, or in-person campus address listed in the Contact section below.",
  },
  {
    id: "faq-7",
    question: "Where is the institute located?",
    answer:
      "Octopus Science Academy is located near Bank of Baroda, Mauli Nagar, Washim, Maharashtra – 444505. You can call +91 77092 04476 or use the embedded map in the Contact section for directions.",
  },
];
