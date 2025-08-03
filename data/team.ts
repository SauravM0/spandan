export interface TeamMember {
  id: number;
  name: string;
  marathiName?: string;
  role: string;
  marathiRole?: string;
  specialization?: string[];
  qualification: string;
  experience: string;
  bio: string;
  marathiBio?: string;
  image: string;
  contact?: {
    phone?: string;
    email?: string;
    schedule?: string;
  };
  achievements?: string[];
  languages?: string[];
}

export const teamMembers: TeamMember[] = [
  {
    id: 1,
    name: "Dr. Pratibha Pawal",
    marathiName: "डॉ. प्रतिभा पावळ",
    role: "Chief Medical Officer & Founder",
    marathiRole: "मुख्य वैद्यकीय अधिकारी आणि संस्थापक",
    specialization: ["Internal Medicine", "Preventive Healthcare", "Chronic Disease Management"],
    qualification: "MBBS, MD (Internal Medicine)",
    experience: "15+ years",
    bio: "Dr. Pratibha Pawal is a highly experienced internal medicine specialist with over 15 years of clinical experience. She founded Spandan Super Speciality Clinic with a vision to provide comprehensive, affordable healthcare to the community. Her expertise lies in preventive healthcare, chronic disease management, and patient-centered care.",
    marathiBio: "डॉ. प्रतिभा पावळ हे १५+ वर्षांचा अनुभव असलेले अंतर्गत औषध तज्ञ आहेत. त्यांनी समुदायाला सर्वसमावेशक, परवडणारी आरोग्यसेवा प्रदान करण्याच्या दृष्टिकोनाने स्पंदन सुपर स्पेशलिटी क्लिनिकची स्थापना केली.",
    image: "/images/team/dr-pratibha-pawal.jpg",
    contact: {
      phone: "+91-9876543210",
      email: "dr.pratibha@spandanclinic.com",
      schedule: "Mon-Sat: 9:00 AM - 6:00 PM"
    },
    achievements: [
      "15+ years of clinical experience",
      "Founded Spandan Super Speciality Clinic",
      "Expert in chronic disease management",
      "Community healthcare advocate"
    ],
    languages: ["English", "Marathi", "Hindi"]
  },
  {
    id: 2,
    name: "Dr. Tukaram Aute",
    marathiName: "डॉ. तुकाराम आउटे",
    role: "Consultant Physician",
    marathiRole: "सल्लागार चिकित्सक",
    specialization: ["General Medicine", "Diabetes Care", "Hypertension Management"],
    qualification: "MBBS, MD (General Medicine)",
    experience: "12+ years",
    bio: "Dr. Tukaram Aute brings extensive experience in general medicine with special focus on diabetes and hypertension management. He is known for his compassionate approach to patient care and has helped thousands of patients manage their chronic conditions effectively.",
    marathiBio: "डॉ. तुकाराम आउटे हे सामान्य औषध क्षेत्रात विशेष अनुभव आणि मधुमेह व उच्च रक्तदाब व्यवस्थापनात तज्ञता असलेले डॉक्टर आहेत. त्यांच्या सहानुभूतिशील रुग्ण सेवेसाठी ते प्रसिद्ध आहेत.",
    image: "/images/team/dr-tukaram-aute.jpg",
    contact: {
      phone: "+91-9876543211",
      email: "dr.tukaram@spandanclinic.com",
      schedule: "Mon-Fri: 10:00 AM - 5:00 PM, Sat: 10:00 AM - 2:00 PM"
    },
    achievements: [
      "12+ years in general medicine",
      "Diabetes and hypertension specialist",
      "Community health programs organizer",
      "Patient-centered care advocate"
    ],
    languages: ["English", "Marathi", "Hindi"]
  },
  {
    id: 3,
    name: "Ms. Sunita Sharma",
    marathiName: "सुनिता शर्मा",
    role: "Chief Lab Technician",
    marathiRole: "मुख्य प्रयोगशाळा तंत्रज्ञ",
    specialization: ["Clinical Laboratory", "Quality Control", "Lab Management"],
    qualification: "B.Sc. (MLT), Diploma in Medical Laboratory Technology",
    experience: "8+ years",
    bio: "Ms. Sunita Sharma oversees all laboratory operations at Spandan Clinic. With her expertise in clinical laboratory procedures and quality control, she ensures accurate and timely test results. Her attention to detail and commitment to quality has made our lab services highly reliable.",
    marathiBio: "सुनिता शर्मा स्पंदन क्लिनिकच्या सर्व प्रयोगशाळा कामकाजाची देखरेख करतात. त्यांच्या क्लिनिकल लॅब प्रक्रिया आणि गुणवत्ता नियंत्रणातील कौशल्यामुळे अचूक आणि वेळेवर चाचणी परिणाम मिळतात.",
    image: "/images/team/sunita-sharma.jpg",
    contact: {
      phone: "+91-9876543212",
      email: "sunita@spandanclinic.com",
      schedule: "Mon-Sat: 8:00 AM - 6:00 PM"
    },
    achievements: [
      "8+ years lab experience",
      "Quality control specialist",
      "ISO certified lab management",
      "100+ successful lab setups"
    ],
    languages: ["English", "Marathi", "Hindi"]
  },
  {
    id: 4,
    name: "Mr. Rahul Patil",
    marathiName: "राहुल पाटील",
    role: "Reception & Patient Coordinator",
    marathiRole: "रिसेप्शन आणि रुग्ण समन्वयक",
    specialization: ["Patient Relations", "Appointment Management", "Insurance Processing"],
    qualification: "BBA (Healthcare Management)",
    experience: "5+ years",
    bio: "Mr. Rahul Patil is our friendly face at the reception who ensures smooth patient experience from the moment they enter our clinic. He efficiently manages appointments, handles insurance paperwork, and provides excellent customer service to all our patients.",
    marathiBio: "राहुल पाटील आमच्या रिसेप्शनवरील मैत्रीपूर्ण चेहरा आहेत जे रुग्ण क्लिनिकमध्ये प्रवेश करताच सुरळीत अनुभव सुनिश्चित करतात. ते कार्यक्षमतेने भेटी व्यवस्थापित करतात आणि उत्कृष्ट ग्राहक सेवा प्रदान करतात.",
    image: "/images/team/rahul-patil.jpg",
    contact: {
      phone: "+91-9876543213",
      email: "rahul@spandanclinic.com",
      schedule: "Mon-Sat: 8:00 AM - 7:00 PM"
    },
    achievements: [
      "5+ years patient relations",
      "Insurance processing expert",
      "Customer service excellence",
      "Multilingual communication"
    ],
    languages: ["English", "Marathi", "Hindi", "Gujarati"]
  }
];

export const getTeamMemberById = (id: number): TeamMember | undefined => {
  return teamMembers.find(member => member.id === id);
};

export const getDoctors = (): TeamMember[] => {
  return teamMembers.filter(member => 
    member.role.toLowerCase().includes('doctor') || 
    member.role.toLowerCase().includes('dr') ||
    member.qualification.includes('MBBS')
  );
};

export const getStaff = (): TeamMember[] => {
  return teamMembers.filter(member => 
    !member.role.toLowerCase().includes('doctor') && 
    !member.role.toLowerCase().includes('dr') &&
    !member.qualification.includes('MBBS')
  );
};
