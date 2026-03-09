export interface PersonalInfo {
  fullName: string;
  professionalTitle: string;
  photo: File | null;
  phone: string;
  email: string;
  address: string;
  linkedin?: string;
}

export interface Experience {
  id: string;
  position: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  responsibilities: string[];
}

export interface Education {
  id: string;
  degree: string;
  university: string;
  startDate: string;
  endDate: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  file: File | null;
  projectType: 'SPC' | 'DOE' | 'PFMEA' | 'CAPA' | 'MSA' | 'Root Cause Analysis' | 'GMP' | 'Data Analysis' | 'Other';
}

export interface PortfolioData {
  personalInfo: PersonalInfo;
  professionalSummary: string;
  experience: Experience[];
  education: Education[];
  skills: string[];
  projects: Project[];
}
