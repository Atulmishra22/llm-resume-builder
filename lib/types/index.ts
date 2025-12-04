// Type definitions for the ATS Resume Builder application

export interface PersonalInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  location?: string;
  website?: string;
  linkedin?: string;
  github?: string;
}

export interface Experience {
  title: string;
  company: string;
  location?: string;
  startDate: string;
  endDate?: string;
  current: boolean;
  description: string;
  bullets: string[];
  skills?: string[];
}

export interface Education {
  school: string;
  degree: string;
  field: string;
  startDate: string;
  endDate?: string;
  grade?: string;
  activities?: string;
}

export interface Skills {
  technical: string[];
  tools: string[];
  languages: string[];
  soft?: string[];
}

export interface Project {
  name: string;
  description: string;
  technologies: string[];
  url?: string;
  stars?: number;
}

export interface Certification {
  name: string;
  issuer: string;
  date: string;
  url?: string;
}

export interface Language {
  name: string;
  proficiency: string;
}

export interface ResumeData {
  personalInfo: PersonalInfo;
  summary: string;
  experience: Experience[];
  education: Education[];
  skills: Skills;
  projects: Project[];
  certifications?: Certification[];
}

export interface LinkedInProfile {
  firstName: string;
  lastName: string;
  headline: string;
  summary: string;
  email: string;
  phone?: string;
  location?: string;
  website?: string;
  experience: Omit<Experience, 'bullets'>[];
  education: Education[];
  skills: string[];
  certifications?: Certification[];
  languages?: Language[];
}

export interface GitHubRepo {
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  topics: string[];
  stargazers_count: number;
  fork: boolean;
  created_at: string;
  updated_at: string;
}

export interface GitHubUser {
  login: string;
  name: string | null;
  bio: string | null;
  location: string | null;
  email: string | null;
  blog: string | null;
  company: string | null;
  public_repos: number;
  followers: number;
}

export interface GitHubAnalysis {
  user: GitHubUser;
  repositories: GitHubRepo[];
  technologies: string[];
  topProjects: Project[];
}

export interface FormData {
  aipipeApiKey: string;
  githubUsername: string;
  githubToken: string;
  linkedinData: string;
}

export interface APIError {
  error: string;
  details?: string;
}
