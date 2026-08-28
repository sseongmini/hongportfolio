export interface SkillItem {
  name: string;
  level?: string;
}

export interface SkillCategory {
  title: "Domains" | "Tools" | "Compliance" | "Languages" | string;
  description: string;
  items: string[];
}

export interface ExperienceItem {
  period: string;
  company: string;
  role: string;
  description: string;
  details: string[];
  techs: string[];
  images?: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  period: string;
  category: "Incident Response" | "Digital Forensics" | "Security Assessment" | "Compliance" | string;
  githubUrl?: string;
  demoUrl?: string;
  techs: string[];
  description: string[];
  details?: string[];
  screenshots?: string[];
  documents?: { title: string; url: string }[];
}

export interface AwardItem {
  date: string;
  title: string;
  subtitle: string;
  description?: string;
  link?: string;
  prize?: string;
}

export interface EducationItem {
  period: string;
  school: string;
  major: string;
  details?: string;
}

export interface CertificateItem {
  date: string;
  name: string;
  issuer: string;
}
