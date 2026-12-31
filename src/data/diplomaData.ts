export interface DiplomaCourse {
  title: string;
  description: string;
}

export interface DiplomaModule {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  courses: DiplomaCourse[];
}

export interface CareerPathway {
  title: string;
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
    courses: [
      {
        title: "Fundamentals of Nutrition 1",
        description: "Nutrients, hydration, digestion and inflammation.",
      },
      {
        title: "Fundamentals of Nutrition 2",
        description:
          "Whole foods across life stages, common conditions and detoxification.",
      },
      {
        title: "Anatomy and Physiology",
        description:
          "The twelve body systems, the five senses and the microbiome.",
      },
      {
        title: "Nutritional Symptomatology",
        description: "Assessing imbalances and writing client case reports.",
      },
    ],
  },
  {
    id: "module-2",
    number: "Module 2",
    title: "Understanding Wellness",
    subtitle: "Behaviour change, hormones, mind-spirit & private practice",
    courses: [
      {
        title: "Motivational Interview Skills",
        description: "Supporting clients through behaviour change.",
      },
      {
        title: "Hormone Health",
        description: "Hormones, energy, mood and weight.",
      },
      {
        title: "The Mind Connection",
        description: "Nutrition and mental health, including the gut-brain link.",
      },
      {
        title: "The Spirit Connection",
        description: "Emotional and spiritual themes in physical health.",
      },
      {
        title: "Fundamentals of Business",
        description: "Setting up and marketing a legal private practice.",
      },
    ],
  },
  {
    id: "module-3",
    number: "Module 3",
    title: "Exploring the Science",
    subtitle: "Biochemistry, pathology & lifecycle nutrition",
    courses: [
      {
        title: "Biochemistry and Epigenetics",
        description: "Body chemistry, metabolism and gene expression.",
      },
      {
        title: "Nutrition and Pathology",
        description:
          "Common disorders, case histories and nutritional recommendations.",
      },
      {
        title: "Lifecycle Nutrition: Pediatric",
        description: "Pre-conception through school age.",
      },
      {
        title: "Lifecycle Nutrition: Sports",
        description: "Fuelling, hydration, supplements and recovery.",
      },
      {
        title: "Lifecycle Nutrition: Aging",
        description: "Longevity and cognitive function.",
      },
    ],
  },
  {
    id: "module-4",
    number: "Module 4",
    title: "Integrating Health and Wellness",
    subtitle: "Sustainability, allergies, research & herbal medicine",
    courses: [
      {
        title: "Eco-Nutrition",
        description: "Food production, soil health and sustainability.",
      },
      {
        title: "Allergies",
        description: "Causes of rising allergies and ways to reduce risk.",
      },
      {
        title: "Nutritional Literature Research",
        description: "Finding, reading and explaining research.",
      },
      {
        title: "Practical Use of Herbs",
        description: "Culinary and medicinal herbs, teas and infusions.",
      },
    ],
  },
];

export const DIPLOMA_CAREER_PATHWAYS: CareerPathway[] = [
  { title: "Private, group and shared practices", iconName: "briefcase" },
  {
    title: "Naturopathic, chiropractic and massage clinics",
    iconName: "stethoscope",
  },
  { title: "Therapeutic spas", iconName: "sparkles" },
  { title: "Corporate wellness and speaking", iconName: "mic" },
  { title: "Fitness centres and sports teams", iconName: "dumbbell" },
  { title: "Teaching and workshops", iconName: "presentation" },
  { title: "Writing and journalism", iconName: "pen" },
  { title: "School lunch programs", iconName: "apple" },
  { title: "Menu formulation", iconName: "utensils" },
  {
    title: "Farmers' markets, organic farming and food co-ops",
    iconName: "sprout",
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
