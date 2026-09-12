import { UserVerifiedSkill } from '../types/verifiedSkills';

export interface VerifiedSkillCatalogueItem {
  id: string;
  name: string;
  category: string;
  description: string;
  durationMinutes: number;
  format: string;
}

export const SKILL_VERIFICATION_CATALOGUE: VerifiedSkillCatalogueItem[] = [
  {
    id: 'vsc-1',
    name: 'Python (Professional)',
    category: 'Programming Languages',
    description: 'Proctored assessment covering core syntax, data structures, and applied problem solving in Python.',
    durationMinutes: 90,
    format: 'Proctored Online Exam',
  },
  {
    id: 'vsc-2',
    name: 'Data Structures & Algorithms',
    category: 'Programming Languages',
    description: 'Timed coding assessment across arrays, trees, graphs, and dynamic programming.',
    durationMinutes: 120,
    format: 'Proctored Online Exam',
  },
  {
    id: 'vsc-3',
    name: 'SQL & Relational Databases',
    category: 'Databases',
    description: 'Hands-on query writing and schema design assessment.',
    durationMinutes: 60,
    format: 'Proctored Online Exam',
  },
  {
    id: 'vsc-4',
    name: 'System Design Fundamentals',
    category: 'Systems & Networking',
    description: 'Scenario-based assessment of scalability, reliability, and trade-off reasoning.',
    durationMinutes: 90,
    format: 'Proctored Online Exam',
  },
  {
    id: 'vsc-5',
    name: 'Machine Learning Foundations',
    category: 'Data & AI/ML',
    description: 'Applied assessment covering supervised learning, evaluation metrics, and model selection.',
    durationMinutes: 90,
    format: 'Proctored Online Exam',
  },
];

export const INITIAL_USER_VERIFIED_SKILLS: UserVerifiedSkill[] = [
  {
    id: 'uvs-1',
    skillName: 'Python (Professional)',
    category: 'Programming Languages',
    status: 'Professionally-Verified',
    credentialId: 'VS-PYT-2026-48213',
    score: 892,
    maxScore: 1000,
    proficiencyLevel: 'Advanced',
    assessmentDate: 'January 20, 2026',
    addedAt: '2026-01-20',
  },
  {
    id: 'uvs-2',
    skillName: 'Data Structures & Algorithms',
    category: 'Programming Languages',
    status: 'Self-Declared',
    addedAt: '2026-02-01',
  },
];
