import { UserSkill, SkillCategory } from '../types';

export interface CanonicalSkill {
  id: string;
  name: string;
  category: SkillCategory;
  demandScore: number;
}

export const CANONICAL_SKILLS: CanonicalSkill[] = [
  { id: 'skl-python', name: 'Python', category: 'Programming Languages', demandScore: 95 },
  { id: 'skl-java', name: 'Java', category: 'Programming Languages', demandScore: 88 },
  { id: 'skl-cpp', name: 'C++', category: 'Programming Languages', demandScore: 84 },
  { id: 'skl-js', name: 'JavaScript', category: 'Programming Languages', demandScore: 92 },
  { id: 'skl-ts', name: 'TypeScript', category: 'Programming Languages', demandScore: 89 },
  { id: 'skl-sql', name: 'SQL', category: 'Databases', demandScore: 90 },
  { id: 'skl-react', name: 'React', category: 'Frameworks & Libraries', demandScore: 91 },
  { id: 'skl-node', name: 'Node.js', category: 'Frameworks & Libraries', demandScore: 85 },
  { id: 'skl-ds', name: 'Data Structures', category: 'Programming Languages', demandScore: 93 },
  { id: 'skl-algo', name: 'Algorithms', category: 'Programming Languages', demandScore: 92 },
  { id: 'skl-aws', name: 'AWS', category: 'Cloud & DevOps', demandScore: 87 },
  { id: 'skl-docker', name: 'Docker', category: 'Cloud & DevOps', demandScore: 82 },
  { id: 'skl-k8s', name: 'Kubernetes', category: 'Cloud & DevOps', demandScore: 79 },
  { id: 'skl-ml', name: 'Machine Learning', category: 'Data & AI/ML', demandScore: 90 },
  { id: 'skl-dl', name: 'Deep Learning', category: 'Data & AI/ML', demandScore: 86 },
  { id: 'skl-redis', name: 'Redis', category: 'Databases', demandScore: 74 },
  { id: 'skl-mongo', name: 'MongoDB', category: 'Databases', demandScore: 77 },
  { id: 'skl-system-design', name: 'System Design', category: 'Systems & Networking', demandScore: 88 },
  { id: 'skl-communication', name: 'Communication', category: 'Soft Skills', demandScore: 80 },
  { id: 'skl-leadership', name: 'Leadership', category: 'Soft Skills', demandScore: 75 },
  { id: 'skl-git', name: 'Git', category: 'Tools & Platforms', demandScore: 89 },
];

export const INITIAL_STUDENT_SKILLS: UserSkill[] = [
  {
    id: 'uskl-1',
    skillId: 'skl-python',
    name: 'Python',
    category: 'Programming Languages',
    level: 'Advanced',
    proficiencyScore: 88,
    verified: true,
    evidence: [
      {
        id: 'ev-1',
        type: 'Project',
        title: 'Distributed Task Queue with Redis & Celery',
        description: 'Built an async job processing system handling 10k+ tasks/min.',
        dateAdded: '2026-01-10',
        verified: true,
      },
    ],
  },
  {
    id: 'uskl-2',
    skillId: 'skl-ds',
    name: 'Data Structures',
    category: 'Programming Languages',
    level: 'Advanced',
    proficiencyScore: 85,
    verified: true,
    evidence: [
      {
        id: 'ev-2',
        type: 'Assessment',
        title: 'Credora Proctored DSA Assessment',
        dateAdded: '2026-02-02',
        verified: true,
      },
    ],
  },
  {
    id: 'uskl-3',
    skillId: 'skl-sql',
    name: 'SQL',
    category: 'Databases',
    level: 'Intermediate',
    proficiencyScore: 72,
    verified: false,
    evidence: [
      {
        id: 'ev-3',
        type: 'Course',
        title: 'University Semester: Database Management Systems',
        dateAdded: '2025-11-20',
        verified: false,
      },
    ],
  },
  {
    id: 'uskl-4',
    skillId: 'skl-react',
    name: 'React',
    category: 'Frameworks & Libraries',
    level: 'Intermediate',
    proficiencyScore: 68,
    verified: false,
    evidence: [
      {
        id: 'ev-4',
        type: 'Project',
        title: 'Campus Marketplace App (React + Express)',
        dateAdded: '2025-12-05',
        verified: false,
      },
    ],
  },
  {
    id: 'uskl-5',
    skillId: 'skl-ml',
    name: 'Machine Learning',
    category: 'Data & AI/ML',
    level: 'Developing',
    proficiencyScore: 55,
    verified: false,
    evidence: [],
  },
];
