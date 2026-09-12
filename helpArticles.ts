import { HelpArticle } from '../types';

export const HELP_ARTICLES_DATA: HelpArticle[] = [
  {
    id: 'help-1',
    title: 'How does institutional domain verification work?',
    category: 'Getting Started',
    summary: 'Understand how Credora confirms you\'re a genuine student at your university.',
    content: 'Credora verifies your student status by matching your university email domain against our registry of accredited institutions. Once matched, you can optionally strengthen verification with a Digilocker or Student ID upload for full "Verified" status, which unlocks recruiter visibility and priority in campus drives.',
  },
  {
    id: 'help-2',
    title: 'What is the 5-Pillar Opportunity Match Score?',
    category: 'Account',
    summary: 'A breakdown of how Credora calculates your fit for a given opportunity.',
    content: 'Every opportunity match is scored across five weighted pillars: Skills Alignment (40%), Degree & Academic Level (20%), Verified Project Evidence (20%), Work Mode & Location (10%), and Eligibility & Deadlines (10%). This gives you a transparent, explainable score instead of a black-box percentage.',
  },
  {
    id: 'help-3',
    title: 'I forgot my password, how do I reset it?',
    category: 'Login',
    summary: 'Steps to regain access to your account.',
    content: 'From the login screen, select "Forgot password" and enter your university email. You\'ll receive a reset link valid for 30 minutes. If you signed up using Google, LinkedIn, or GitHub SSO, use that provider\'s login button instead — Credora does not store a separate password for SSO accounts.',
  },
  {
    id: 'help-4',
    title: 'How do I add verified evidence to a skill?',
    category: 'Account',
    summary: 'Turn a claimed skill into a credible, evidence-backed one.',
    content: 'Open Skill Map, select a skill, and choose "Add Evidence." You can attach a project, certification, completed course, prior internship, an academic subject, or a Credora Proctored Assessment. Each piece of evidence you add raises your proficiency score and strengthens your placement readiness.',
  },
  {
    id: 'help-5',
    title: 'Can recruiters see my profile without my consent?',
    category: 'Account',
    summary: 'How Credora\'s privacy and visibility controls work.',
    content: 'No. Recruiter visibility is controlled entirely by you in the Verification & Privacy Center. You can toggle whether recruiters can find your profile in search, whether they can contact you directly, and whether your academic transcript verification is shared — all independently.',
  },
];
