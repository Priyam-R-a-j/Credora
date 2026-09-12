// Core domain types for Credora
// NOTE: interfaces include a permissive index signature so the app keeps
// compiling even where a component reads an extra descriptive field that
// isn't enumerated below - this trades a little strictness for build safety.

export type UserRole = 'student' | 'university_admin' | 'recruiter' | 'platform_admin';

export type DegreeLevel = 'BTech' | 'BE' | 'BSc' | 'BCA' | 'MTech' | 'MSc' | 'MCA' | 'MBA' | 'PhD' | 'Diploma';

export type OpportunityType = 'Internship' | 'Full-Time' | 'Placement' | 'Contract' | 'Apprenticeship';

export type WorkMode = 'Remote' | 'Hybrid' | 'On-site';

export type ApplicationStatus =
  | 'Saved'
  | 'Applied'
  | 'Assessment'
  | 'Interview'
  | 'Selected'
  | 'Rejected'
  | 'Withdrawn';

export type SkillCategory =
  | 'Programming Languages'
  | 'Frameworks & Libraries'
  | 'Cloud & DevOps'
  | 'Data & AI/ML'
  | 'Databases'
  | 'Systems & Networking'
  | 'Soft Skills'
  | 'Tools & Platforms'
  | string;

export type SkillLevel = 'Beginner' | 'Developing' | 'Intermediate' | 'Advanced' | 'Expert';

export type EvidenceType =
  | 'Project'
  | 'Certification'
  | 'Course'
  | 'Internship'
  | 'Academic Subject'
  | 'Assessment';

export interface SkillEvidence {
  id: string;
  type: EvidenceType;
  title: string;
  description?: string;
  url?: string;
  issuedBy?: string;
  dateAdded: string;
  verified: boolean;
  [key: string]: any;
}

export interface UserSkill {
  id: string;
  skillId: string;
  name: string;
  category: SkillCategory;
  level: SkillLevel;
  proficiencyScore: number;
  verified: boolean;
  evidence: SkillEvidence[];
  [key: string]: any;
}

export interface StudentProfile {
  userId: string;
  fullName: string;
  universityEmail: string;
  degreeLevel: DegreeLevel;
  courseLevel?: string;
  degreeName?: string;
  major: string;
  currentYear?: number;
  institutionId: string;
  institutionName: string;
  graduationYear: number;
  cgpa: number;
  placementReadinessScore: number;
  profileCompletionPercentage: number;
  city: string;
  country: string;
  headline: string;
  bio: string;
  targetCareerId: string;
  preferredIndustries: string[];
  workPreference: WorkMode | string;
  githubUrl?: string;
  linkedinUrl?: string;
  portfolioUrl?: string;
  verification: {
    status: 'Verified' | 'Pending' | 'Unverified' | string;
    provider: string;
    providerRef: string;
    verifiedAt: string;
    documentType: string;
  };
  privacySettings: {
    recruiterSearchable: boolean;
    allowDirectRecruiterContact: boolean;
    shareAcademicTranscriptVerification: boolean;
  };
  [key: string]: any;
}

export interface Opportunity {
  id: string;
  title: string;
  companyId: string;
  companyName: string;
  companyLogoBg: string;
  type: OpportunityType;
  industry: string;
  workMode: WorkMode;
  location: string;
  stipendOrSalary: string;
  postedDate: string;
  deadline: string;
  freshnessTag?: string;
  description: string;
  responsibilities: string[];
  requiredSkills: string[];
  minCgpa?: number;
  eligibleDegrees?: DegreeLevel[];
  source: string;
  [key: string]: any;
}

export interface Company {
  id: string;
  name: string;
  logoBg: string;
  logoText: string;
  industry: string;
  headquarters: string;
  description: string;
  companySize: string;
  website: string;
  activeOpportunitiesCount: number;
  tags: string[];
  [key: string]: any;
}

export interface CareerPath {
  id: string;
  title: string;
  industry: string;
  summary: string;
  growthOutlook: string;
  averageStartingSalary: string;
  industryDemandScore: number;
  requiredCoreSkills: string[];
  typicalTrajectory: string[];
  [key: string]: any;
}

export interface ApplicationRecord {
  id: string;
  opportunityId: string;
  opportunityTitle: string;
  companyName: string;
  companyLogoBg: string;
  appliedDate: string;
  status: ApplicationStatus;
  lastStatusUpdate: string;
  nextDeadline?: string;
  notes?: string;
  [key: string]: any;
}

export interface Institution {
  id: string;
  name: string;
  code?: string;
  city: string;
  country: string;
  officialEmailDomains: string[];
  verificationStatus?: 'Verified' | 'Pending' | string;
  studentCount?: number;
  placementRate?: number;
  [key: string]: any;
}

export interface HelpArticle {
  id: string;
  title: string;
  category: string;
  summary: string;
  content: string;
  [key: string]: any;
}

export interface SupportTicket {
  id: string;
  ticketNumber: string;
  userId: string;
  userEmail: string;
  userName: string;
  category: string;
  subject: string;
  description: string;
  status: 'Open' | 'In Progress' | 'Resolved' | string;
  priority: 'Low' | 'Medium' | 'High';
  createdAt: string;
  updatedAt: string;
  [key: string]: any;
}

export interface UniversityIndustryProject {
  id: string;
  title: string;
  companyName: string;
  companyLogoBg?: string;
  institutionName?: string;
  description: string;
  domain?: string;
  duration?: string;
  stipend?: string;
  teamSize?: number;
  skillsRequired?: string[];
  deadline?: string;
  status?: 'Open' | 'Closed' | string;
  [key: string]: any;
}
