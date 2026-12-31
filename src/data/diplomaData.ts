export type CourseIconName =
  | "apple"
  | "utensils"
  | "heartPulse"
  | "clipboardList"
  | "messageHeart"
  | "activity"
  | "brain"
  | "sun"
  | "briefcase"
  | "dna"
  | "stethoscope"
  | "baby"
  | "dumbbell"
  | "hourglass"
  | "sprout"
  | "shieldAlert"
  | "fileSearch"
  | "leaf";

export interface DiplomaCourse {
  title: string;
  description: string;
  iconName: CourseIconName;
}

export interface DiplomaModule {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  bgImage: string;
  bgPosition?: string;
  courses: DiplomaCourse[];
}

export interface CareerPathway {
  title: string;
  image: string;
  iconName:
    | "briefcase"
    | "stethoscope"
    | "sparkles"
    | "mic"
    | "dumbbell"
    | "presentation"
    | "pen"
    | "apple"
    | "utensils"
    | "sprout";
}

export interface WhyCSNNItem {
  title: string;
  description: string;
  iconName: "video" | "users" | "clock" | "book" | "heart" | "award";
}

export interface FacultyMember {
  name: string;
  designation: string;
  specialty: string;
  image?: string;
  initials: string;
}

export const DIPLOMA_INFO = {
  institution: "CSNN Toronto — Canadian School of Natural Nutrition",
  campusName: "CSNN Toronto Campus",
  programName: "Natural Nutrition Diploma Program",
  designation: "Registered Holistic Nutritionist (R.H.N.)",
  tagline: "Beyond Nutrition. Embrace a Whole-Body Approach.",
  subTagline:
    "Health is more than what is on your plate. Understand how nutrition, body systems and lifestyle together shape overall well-being.",
  totalCourses: 18,
  clinicalHours: 250,
  practicalMandatoryHours: 50,
  practicalOfferedHours: 100,
  caseStudiesCount: 10,
  teachingSince: 1994,
  phone: "647-224-3772",
  phoneFormatted: "(647) 224-3772",
  phoneRaw: "6472243772",
  email: "torontoinfo@csnn.ca",
  address: "100 Westmore Drive, Unit 12D, Etobicoke, Ontario M9V 5C3",
  accreditationNote:
    "Approved by CAHN-Pro, CANNP and NANP. Registered as a private career college under the Ontario Career Colleges Act, 2005.",
};

export const DIPLOMA_DISCOVER_POINTS: string[] = [
  "How body systems depend on each other and work together",
  "How lifestyle and nutrition influence well-being",
  "How to look beyond single symptoms to the bigger picture",
];

export const DIPLOMA_MODULES: DiplomaModule[] = [
  {
    id: "module-1",
    number: "Module 1",
    title: "Foundations",
    subtitle: "Core nutrition, whole foods, body systems & assessment",
    bgImage:
      "https://images.unsplash.com/photo-1644704170910-a0cdf183649b?auto=format&fit=crop&w=1000&q=80",
    bgPosition: "object-[center_45%]",
    courses: [
      {
        title: "Fundamentals of Nutrition 1",
        description: "Nutrients, hydration, digestion and inflammation.",
        iconName: "apple",
      },
      {
        title: "Fundamentals of Nutrition 2",
        description:
          "Whole foods across life stages, common conditions and detoxification.",
        iconName: "utensils",
      },
      {
        title: "Anatomy and Physiology",
        description:
          "The twelve body systems, the five senses and the microbiome.",
        iconName: "heartPulse",
      },
      {
        title: "Nutritional Symptomatology",
        description: "Assessing imbalances and writing client case reports.",
        iconName: "clipboardList",
      },
    ],
  },
  {
    id: "module-2",
    number: "Module 2",
    title: "Understanding Wellness",
    subtitle: "Behaviour change, hormones, mind-spirit & private practice",
    bgImage:
      "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1000&q=80",
    bgPosition: "object-[center_32%]",
    courses: [
      {
        title: "Motivational Interview Skills",
        description: "Supporting clients through behaviour change.",
        iconName: "messageHeart",
      },
      {
        title: "Hormone Health",
        description: "Hormones, energy, mood and weight.",
        iconName: "activity",
      },
      {
        title: "The Mind Connection",
        description: "Nutrition and mental health, including the gut-brain link.",
        iconName: "brain",
      },
      {
        title: "The Spirit Connection",
        description: "Emotional and spiritual themes in physical health.",
        iconName: "sun",
      },
      {
        title: "Fundamentals of Business",
        description: "Setting up and marketing a legal private practice.",
        iconName: "briefcase",
      },
    ],
  },
  {
    id: "module-3",
    number: "Module 3",
    title: "Exploring the Science",
    subtitle: "Biochemistry, pathology & lifecycle nutrition",
    bgImage:
      "https://images.unsplash.com/photo-1630959305606-3123a081dada?auto=format&fit=crop&w=1000&q=80",
    bgPosition: "object-[center_38%]",
    courses: [
      {
        title: "Biochemistry and Epigenetics",
        description: "Body chemistry, metabolism and gene expression.",
        iconName: "dna",
      },
      {
        title: "Nutrition and Pathology",
        description:
          "Common disorders, case histories and nutritional recommendations.",
        iconName: "stethoscope",
      },
      {
        title: "Lifecycle Nutrition: Pediatric",
        description: "Pre-conception through school age.",
        iconName: "baby",
      },
      {
        title: "Lifecycle Nutrition: Sports",
        description: "Fuelling, hydration, supplements and recovery.",
        iconName: "dumbbell",
      },
      {
        title: "Lifecycle Nutrition: Aging",
        description: "Longevity and cognitive function.",
        iconName: "hourglass",
      },
    ],
  },
  {
    id: "module-4",
    number: "Module 4",
    title: "Integrating Health and Wellness",
    subtitle: "Sustainability, allergies, research & herbal medicine",
    bgImage:
      "https://images.unsplash.com/photo-1542738415-8f61c88d4f5c?auto=format&fit=crop&w=1000&q=80",
    bgPosition: "object-[center_45%]",
    courses: [
      {
        title: "Eco-Nutrition",
        description: "Food production, soil health and sustainability.",
        iconName: "sprout",
      },
      {
        title: "Allergies",
        description: "Causes of rising allergies and ways to reduce risk.",
        iconName: "shieldAlert",
      },
      {
        title: "Nutritional Literature Research",
        description: "Finding, reading and explaining research.",
        iconName: "fileSearch",
      },
      {
        title: "Practical Use of Herbs",
        description: "Culinary and medicinal herbs, teas and infusions.",
        iconName: "leaf",
      },
    ],
  },
];

export const DIPLOMA_CAREER_PATHWAYS: CareerPathway[] = [
  {
    title: "Private, group and shared practices",
    iconName: "briefcase",
    image:
      "https://images.unsplash.com/photo-1585358682246-23acb1561f6b?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Naturopathic, chiropractic and massage clinics",
    iconName: "stethoscope",
    image:
      "https://images.unsplash.com/photo-1741522509438-a120c0bb5e88?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Therapeutic spas",
    iconName: "sparkles",
    image:
      "https://images.unsplash.com/photo-1542738415-8f61c88d4f5c?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Corporate wellness and speaking",
    iconName: "mic",
    image:
      "https://images.unsplash.com/photo-1558008258-3256797b43f3?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Fitness centres and sports teams",
    iconName: "dumbbell",
    image:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Teaching and workshops",
    iconName: "presentation",
    image:
      "https://images.unsplash.com/photo-1683624328172-88fb24625ec1?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Writing and journalism",
    iconName: "pen",
    image:
      "https://images.unsplash.com/photo-1615785769556-3343e75b3968?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "School lunch programs",
    iconName: "apple",
    image:
      "https://images.unsplash.com/photo-1569420067112-b57b4f024595?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Menu formulation",
    iconName: "utensils",
    image:
      "https://images.unsplash.com/photo-1572715376701-98568319fd0b?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Farmers' markets, organic farming and food co-ops",
    iconName: "sprout",
    image:
      "https://images.unsplash.com/photo-1485637701894-09ad422f6de6?auto=format&fit=crop&w=800&q=80",
  },
];

export const DIPLOMA_WHY_CSNN: WhyCSNNItem[] = [
  {
    title: "Live learning",
    description:
      "Virtual classroom with the same cohort and personal instructor support.",
    iconName: "video",
  },
  {
    title: "Small classes",
    description: "Greater personal attention.",
    iconName: "users",
  },
  {
    title: "Full-time or part-time",
    description: "Daytime and evening options, Eastern Time.",
    iconName: "clock",
  },
  {
    title: "No science background needed",
    description: "Science is taught from the beginning.",
    iconName: "book",
  },
  {
    title: "Whole-person approach",
    description: "Body, mind and spirit, not food alone.",
    iconName: "heart",
  },
  {
    title: "Alumni network",
    description: "Monthly meetings, an annual R.H.N. conference and a job board.",
    iconName: "award",
  },
];

export const DIPLOMA_FACULTY: FacultyMember[] = [
  {
    name: "Rasha Abu Rabi",
    designation: "BSc., MSc., R.H.N.",
    specialty: "Lead Holistic Nutrition Instructor & Public Health Specialist",
    image: "/graphics/Meet Your Instructor.jpg",
    initials: "RA",
  },
  {
    name: "Clinical Nutrition Faculty",
    designation: "R.H.N., Clinical Supervisors",
    specialty: "250-Hour Case Studies & Nutritional Symptomatology",
    initials: "CN",
  },
  {
    name: "Nutritional Science Faculty",
    designation: "BSc., MSc., R.H.N.",
    specialty: "Anatomy, Biochemistry, Epigenetics & Pathology",
    initials: "NS",
  },
  {
    name: "Practice & Wellness Mentors",
    designation: "R.H.N., Holistic Educators",
    specialty: "Motivational Interviewing, Herbs & Private Practice",
    initials: "PW",
  },
];

export const DIPLOMA_STUDY_OPTIONS = [
  {
    id: "full-time",
    title: "Full-Time (Daytime, EST)",
    subtitle: "Accelerated cohort schedule with live virtual classes.",
  },
  {
    id: "part-time",
    title: "Part-Time (Evening, EST)",
    subtitle: "Flexible evening classes designed around work and family.",
  },
  {
    id: "exploring",
    title: "Exploring Options / Need Guidance",
    subtitle: "Speak with an advisor about schedules & payment plans.",
  },
];
