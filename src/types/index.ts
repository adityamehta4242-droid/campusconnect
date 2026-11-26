export interface Message {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
  isError?: boolean;
}

export interface QuickQuestion {
  id: string;
  text: string;
  category?: string;
  iconName?: string;
}

export interface FeeBifurcation {
  tuitionFee: number;
  otherFee: number;
  totalAnnualAcademicFee: number;
  admissionAlumniFee: number; // One-time non-refundable
  firstInstallment: number;   // includes admissionAlumniFee
  subsequentInstallment: number;
}

export interface CourseProgramme {
  id: string;
  name: string;
  degreeType: 'UG' | 'PG' | 'Doctoral' | 'Diploma';
  school: string;
  specialisation?: string;
  durationYears: number;
  durationText: string;
  eligibility: string;
  fees: FeeBifurcation;
  industryPartners?: string[];
  keyHighlights?: string[];
}

export interface HostelFeeOption {
  roomType: string;
  occupancy: string;
  totalAnnualFee: number;
  registrationFee: number;
  firstInstallment: number;
  secondInstallment: number;
  durationMonths: number;
}

export interface UniversityDetails {
  institution: string;
  location: string;
  academicSession: string;
  tollFreeNumber: string;
  admissionsEmail: string;
  officialWebsite: string;
  campusAddress: string;
  sources: {
    title: string;
    url: string;
  }[];
  schools: string[];
  programmes: CourseProgramme[];
  hostelInfo: {
    tiers: HostelFeeOption[];
    gymnasiumFeePerSem: number;
    notes: string[];
  };
  transportationFee: number;
  applicationFeeUG: number;
  applicationFeePhD: number;
  mandatoryDocuments: string[];
  scholarships: {
    merit12th: { range: string; waiver: string }[];
    jeeMain: { percentile: string; waiver: string }[];
    cat: { percentile: string; waiver: string }[];
    specialCategories: string[];
    retentionCriteria: string[];
  };
  campusFacilities: {
    category: string;
    description: string;
  }[];
  disclaimer: string;
}

export interface ChatResponse {
  message: string;
  provider?: string;
  model?: string;
  error?: string;
}

// Multi-University Portal Types
export interface CollegeCourse {
  name: string;
  degree: string;
  duration: string;
  annualFee: number; // in ₹
  eligibility: string;
}

export interface CollegePlacement {
  averageLPA: number; // in Lakhs Per Annum
  highestLPA: number;
  topRecruiters: string[];
  keyHighlights?: string;
}

export interface CollegeOpportunity {
  placements: CollegePlacement;
  researchAndIncubation: string;
  globalExchange: string;
  scholarshipsSummary: string;
}

export interface CollegeClub {
  name: string;
  category: 'Technical' | 'Cultural' | 'Sports' | 'Entrepreneurship' | 'Social / NGO' | 'Arts & Media';
  description: string;
}

export type InstitutionType = 
  | 'Institute of National Importance'
  | 'Central University'
  | 'State University'
  | 'Deemed University'
  | 'Private University'
  | 'Autonomous College / State Affiliated'
  | 'Autonomous College'
  | 'Private College'
  | 'Private / Deemed'
  | 'Central University Department'
  | 'Private / Autonomous'
  | 'State University / Institute of Excellence';

export interface UniversityRecord {
  id: string;
  name: string;
  shortName: string;
  aliases: string[];
  location: string;
  state: string;
  type: InstitutionType | string;
  category: 'Engineering & Tech' | 'Management & Business' | 'Comprehensive' | 'Law' | 'Liberal Arts & Sciences' | 'Medical & Allied' | string;
  established: number;
  campusSize: string;
  website: string;
  admissionsHelpline?: string;
  popularCourses: CollegeCourse[];
  feeSummary: string;
  hostelInfo: string;
  clubs: CollegeClub[];
  opportunities: CollegeOpportunity;
  admissionMode: string;
}
