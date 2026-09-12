export type VerifiedSkillStatus = 'Self-Declared' | 'Scheduled' | 'Professionally-Verified';

export interface UserVerifiedSkill {
  id: string;
  skillName: string;
  category?: string;
  status: VerifiedSkillStatus;
  iconEmoji?: string;
  credentialId?: string;
  score?: number;
  maxScore?: number;
  proficiencyLevel?: string;
  assessmentDate?: string;
  scheduledDate?: string;
  scheduledTime?: string;
  venue?: string;
  addedAt?: string;
  [key: string]: any;
}

export interface VerificationAdmitCard {
  id: string;
  candidateName: string;
  candidateEmail?: string;
  institutionName: string;
  skillName: string;
  iconEmoji?: string;
  rollNumber: string;
  verificationId: string;
  qrCodeToken: string;
  assessmentDate: string;
  reportingTime: string;
  duration: string;
  assignedTestCenter: string;
  centerAddress: string;
  roomNumber: string;
  seatNumber: string;
  instructions: string[];
  [key: string]: any;
}
