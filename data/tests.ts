export interface Test {
  id: number;
  name: string;
  marathiLabel?: string;
  description?: string;
  category?: string;
  normalRange?: string;
}

export const tests: Test[] = [
  {
    id: 1,
    name: "Complete Blood Count (CBC)",
    marathiLabel: "संपूर्ण रक्त तपासणी",
    description: "Comprehensive blood test including hemoglobin, white blood cells, platelets",
    category: "Hematology",
    normalRange: "Varies by component"
  },
  {
    id: 2,
    name: "Blood Sugar (Fasting)",
    marathiLabel: "उपवासी साखर",
    description: "Fasting blood glucose test",
    category: "Biochemistry",
    normalRange: "70-100 mg/dL"
  },
  {
    id: 3,
    name: "Blood Sugar (Random)",
    marathiLabel: "यादृच्छिक साखर",
    description: "Random blood glucose test",
    category: "Biochemistry",
    normalRange: "<200 mg/dL"
  },
  {
    id: 4,
    name: "HbA1c (Glycated Hemoglobin)",
    marathiLabel: "ग्लायकेटेड हीमोग्लोबिन",
    description: "Average blood sugar over 2-3 months",
    category: "Biochemistry",
    normalRange: "<5.7%"
  },
  {
    id: 5,
    name: "Lipid Profile",
    marathiLabel: "लिपिड प्रोफाइल",
    description: "Cholesterol and triglycerides test",
    category: "Biochemistry",
    normalRange: "Varies by component"
  },
  {
    id: 6,
    name: "Liver Function Test (LFT)",
    marathiLabel: "यकृत कार्य चाचणी",
    description: "Tests for liver enzymes and function",
    category: "Biochemistry",
    normalRange: "Varies by component"
  },
  {
    id: 7,
    name: "Kidney Function Test (KFT)",
    marathiLabel: "मूत्रपिंड कार्य चाचणी",
    description: "Tests for kidney function including creatinine, urea",
    category: "Biochemistry",
    normalRange: "Varies by component"
  },
  {
    id: 8,
    name: "Thyroid Function Test (TSH, T3, T4)",
    marathiLabel: "थायरॉईड कार्य चाचणी",
    description: "Complete thyroid hormone panel",
    category: "Endocrinology",
    normalRange: "TSH: 0.4-4.0 mIU/L"
  },
  {
    id: 9,
    name: "Vitamin D",
    marathiLabel: "व्हिटामिन डी",
    description: "25-hydroxyvitamin D test",
    category: "Endocrinology",
    normalRange: "30-100 ng/mL"
  },
  {
    id: 10,
    name: "Vitamin B12",
    marathiLabel: "व्हिटामिन बी१२",
    description: "Vitamin B12 deficiency test",
    category: "Endocrinology",
    normalRange: "200-900 pg/mL"
  },
  // Add more tests as needed...
  {
    id: 11,
    name: "ESR (Erythrocyte Sedimentation Rate)",
    marathiLabel: "ईएसआर",
    description: "Inflammation marker test",
    category: "Hematology",
    normalRange: "Men: <15 mm/hr, Women: <20 mm/hr"
  },
  {
    id: 12,
    name: "CRP (C-Reactive Protein)",
    marathiLabel: "सी-रिअॅक्टिव्ह प्रोटीन",
    description: "Inflammation and infection marker",
    category: "Biochemistry",
    normalRange: "<3.0 mg/L"
  },
  // Continue adding tests up to 110+ as mentioned in README
];

export const getTestById = (id: number): Test | undefined => {
  return tests.find(test => test.id === id);
};

export const searchTests = (query: string): Test[] => {
  const lowercaseQuery = query.toLowerCase();
  return tests.filter(test => 
    test.name.toLowerCase().includes(lowercaseQuery) ||
    test.marathiLabel?.toLowerCase().includes(lowercaseQuery) ||
    test.category?.toLowerCase().includes(lowercaseQuery)
  );
};

export const getTestsByCategory = (category: string): Test[] => {
  return tests.filter(test => test.category === category);
};

export const testCategories = [
  "Hematology",
  "Biochemistry", 
  "Endocrinology",
  "Cardiology",
  "Microbiology",
  "Pathology"
];
