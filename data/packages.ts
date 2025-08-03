export interface DiagnosticPackage {
  slug: string;
  title: string;
  marathiTitle?: string;
  description: string;
  testsIncluded: number[];
  features: string[];
  recommendedFor: string[];
  preparationRequired?: string;
  reportDelivery?: string;
  popular?: boolean;
  image?: string;
}

export const packages: DiagnosticPackage[] = [
  {
    slug: "basic-health-checkup",
    title: "Basic Health Checkup",
    marathiTitle: "मूलभूत आरोग्य तपासणी",
    description: "Essential health screening package for routine monitoring",
    testsIncluded: [1, 2, 5, 11], // CBC, Fasting Sugar, Lipid Profile, ESR
    features: [
      "Complete Blood Count",
      "Fasting Blood Sugar",
      "Lipid Profile", 
      "ESR Test",
      "Doctor Consultation"
    ],
    recommendedFor: [
      "Annual health screening",
      "Adults above 25 years",
      "Preventive health check"
    ],
    preparationRequired: "12 hours fasting required",
    reportDelivery: "Same day digital report",
    popular: true,
    image: "/images/packages/basic-checkup.jpg"
  },
  {
    slug: "comprehensive-health-checkup",
    title: "Comprehensive Health Checkup",
    marathiTitle: "सर्वसमावेशक आरोग्य तपासणी",
    description: "Complete health assessment including all vital parameters",
    testsIncluded: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], // Multiple tests
    features: [
      "Complete Blood Count",
      "Diabetes Panel (Fasting, Random, HbA1c)",
      "Lipid Profile",
      "Liver Function Tests",
      "Kidney Function Tests", 
      "Thyroid Function Tests",
      "Vitamin D & B12",
      "Inflammation markers",
      "ECG",
      "Doctor Consultation"
    ],
    recommendedFor: [
      "Comprehensive health assessment",
      "Adults above 35 years",
      "Those with family history of chronic diseases",
      "Executive health checkup"
    ],
    preparationRequired: "12-14 hours fasting required",
    reportDelivery: "Digital report within 24 hours",
    popular: true,
    image: "/images/packages/comprehensive-checkup.jpg"
  },
  {
    slug: "diabetes-monitoring",
    title: "Diabetes Monitoring Package",
    marathiTitle: "मधुमेह निरीक्षण पॅकेज",
    description: "Specialized package for diabetes management and monitoring",
    testsIncluded: [2, 3, 4, 6, 7], // Sugar tests, HbA1c, LFT, KFT
    features: [
      "Fasting Blood Sugar",
      "Random Blood Sugar", 
      "HbA1c (3-month average)",
      "Liver Function Tests",
      "Kidney Function Tests",
      "Diabetic consultation"
    ],
    recommendedFor: [
      "Diabetic patients",
      "Pre-diabetic individuals",
      "Regular diabetes monitoring",
      "Diabetic complications screening"
    ],
    preparationRequired: "12 hours fasting required",
    reportDelivery: "Same day report",
    image: "/images/packages/diabetes-package.jpg"
  },
  {
    slug: "heart-health-package",
    title: "Heart Health Package",
    marathiTitle: "हृदय आरोग्य पॅकेज",
    description: "Complete cardiac health assessment package",
    testsIncluded: [1, 5, 12], // CBC, Lipid Profile, CRP
    features: [
      "Complete Blood Count",
      "Lipid Profile (Complete)",
      "C-Reactive Protein",
      "ECG (12 Lead)",
      "2D Echo",
      "Stress Test (if required)",
      "Cardiologist consultation"
    ],
    recommendedFor: [
      "Adults above 40 years",
      "Family history of heart disease",
      "High cholesterol patients",
      "Hypertension monitoring"
    ],
    preparationRequired: "12 hours fasting for lipid profile",
    reportDelivery: "Digital report within 24 hours",
    image: "/images/packages/heart-health.jpg"
  },
  {
    slug: "women-wellness",
    title: "Women's Wellness Package",
    marathiTitle: "महिला कल्याण पॅकेज",
    description: "Comprehensive health package designed specifically for women",
    testsIncluded: [1, 2, 5, 8, 9, 10], // CBC, Sugar, Lipid, Thyroid, Vitamins
    features: [
      "Complete Blood Count",
      "Blood Sugar", 
      "Lipid Profile",
      "Thyroid Function Tests",
      "Vitamin D & B12",
      "Hemoglobin",
      "Pap Smear (if applicable)",
      "Gynecologist consultation"
    ],
    recommendedFor: [
      "Women of all ages",
      "Reproductive health monitoring",
      "Menopause management",
      "Pregnancy planning"
    ],
    preparationRequired: "12 hours fasting recommended",
    reportDelivery: "Digital report within 24 hours",
    popular: true,
    image: "/images/packages/women-wellness.jpg"
  }
];

export const getPackageBySlug = (slug: string): DiagnosticPackage | undefined => {
  return packages.find(pkg => pkg.slug === slug);
};

export const getPopularPackages = (): DiagnosticPackage[] => {
  return packages.filter(pkg => pkg.popular === true);
};
