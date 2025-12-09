export interface ContactInfo {
  phone: string;
  email: string;
  linkedin: string;
  github: string;
  location: string;
}

export interface EducationItem {
  institution: string;
  degree: string;
  location: string;
  date: string;
  details: string[];
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  date: string;
  location: string;
  type?: string;
  description: string[];
}

export interface ProjectItem {
  title: string;
  tech: string[];
  description: string[];
}

export interface CertificationItem {
  issuer: string;
  name: string;
  description: string;
}

export interface ResumeData {
  name: string;
  title: string;
  contact: ContactInfo;
  education: EducationItem[];
  skills: SkillCategory[];
  experience: ExperienceItem[];
  projects: ProjectItem[];
  certifications: CertificationItem[];
}