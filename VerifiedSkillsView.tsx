import React, { useState } from 'react';
import {
  ShieldCheck,
  Award,
  Clock,
  Plus,
  CheckCircle2,
  Circle,
  X,
  Sparkles,
  FileCheck2,
} from 'lucide-react';
import { StudentProfile } from '../../types';
import { UserVerifiedSkill, VerificationAdmitCard } from '../../types/verifiedSkills';
import { SKILL_VERIFICATION_CATALOGUE } from '../../data/verifiedSkillsCatalogue';
import { CredentialModal } from './CredentialModal';
import { AdmitCardModal } from './AdmitCardModal';

interface VerifiedSkillsViewProps {
  profile: StudentProfile;
  userVerifiedSkills: UserVerifiedSkill[];
  onAddUserSkill: (skill: UserVerifiedSkill) => void;
  onUpdateUserSkill: (skill: UserVerifiedSkill) => void;
  onNavigateToView: (view: string) => void;
}

const STATUS_STYLES: Record<string, string> = {
  'Self-Declared': 'bg-slate-100 text-slate-600 border-slate-200',
  Scheduled: 'bg-amber-50 text-amber-700 border-amber-200',
  'Professionally-Verified': 'bg-emerald-50 text-emerald-700 border-emerald-200',
};

export const VerifiedSkillsView: React.FC<VerifiedSkillsViewProps> = ({
  profile,
  userVerifiedSkills,
  onAddUserSkill,
  onUpdateUserSkill,
}) => {
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [selectedCatalogueId, setSelectedCatalogueId] = useState<string>('');
  const [credentialModalSkill, setCredentialModalSkill] = useState<UserVerifiedSkill | null>(null);
  const [admitCard, setAdmitCard] = useState<VerificationAdmitCard | null>(null);

  const handleAddSkill = () => {
    const catalogueItem = SKILL_VERIFICATION_CATALOGUE.find((c) => c.id === selectedCatalogueId);
    if (!catalogueItem) return;

    const newSkill: UserVerifiedSkill = {
      id: `uvs-${Date.now()}`,
      skillName: catalogueItem.name,
      category: catalogueItem.category,
      status: 'Self-Declared',
      iconEmoji: '🏅',
      addedAt: new Date().toISOString().split('T')[0],
    };

    onAddUserSkill(newSkill);
    setSelectedCatalogueId('');
    setAddModalOpen(false);
  };

  const handleScheduleAssessment = (skill: UserVerifiedSkill) => {
    const scheduledDate = new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0];
    const updated: UserVerifiedSkill = {
      ...skill,
      status: 'Scheduled',
      scheduledDate,
      scheduledTime: '10:00 AM',
      venue: `${profile.institutionName} — Central Examination Hall`,
    };
    onUpdateUserSkill(updated);

    setAdmitCard({
      id: `admit-${skill.id}`,
      candidateName: profile.fullName,
      candidateEmail: profile.universityEmail,
      institutionName: profile.institutionName,
      skillName: skill.skillName,
      iconEmoji: skill.iconEmoji || '🏅',
      rollNumber: `CR-${profile.userId.slice(-4).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`,
      verificationId: `VS-${Date.now()}`,
      qrCodeToken: `${skill.id}-${Date.now()}`,
      assessmentDate: scheduledDate,
      reportingTime: '9:30 AM',
      duration: '90 minutes',
      assignedTestCenter: `${profile.institutionName} Examination Center`,
      centerAddress: `${profile.city}, ${profile.country}`,
      roomNumber: `Room ${Math.floor(100 + Math.random() * 20)}`,
      seatNumber: `S-${Math.floor(1 + Math.random() * 60)}`,
      instructions: [
        'Arrive at least 30 minutes before the reporting time with a valid photo ID.',
        'No electronic devices are permitted inside the examination hall.',
        'The assessment is proctored and time-bound — plan accordingly.',
      ],
    });
  };

  const handleSimulateVerification = (skill: UserVerifiedSkill) => {
    const updated: UserVerifiedSkill = {
      ...skill,
      status: 'Professionally-Verified',
      credentialId: `VS-${skill.skillName.slice(0, 3).toUpperCase()}-2026-${Math.floor(10000 + Math.random() * 90000)}`,
      score: Math.floor(700 + Math.random() * 280),
      maxScore: 1000,
      proficiencyLevel: 'Advanced',
      assessmentDate: skill.scheduledDate || new Date().toISOString().split('T')[0],
    };
    onUpdateUserSkill(updated);
  };

  const availableCatalogueItems = SKILL_VERIFICATION_CATALOGUE.filter(
    (c) => !userVerifiedSkills.some((s) => s.skillName === c.name)
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 border border-indigo-200 px-2 py-0.5 rounded">
              Flagship Feature
            </span>
          </div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight mt-1 flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-emerald-600" />
            Verified Skills
          </h1>
          <p className="text-sm text-slate-500 mt-1 max-w-2xl">
            Move beyond self-declared tags. Schedule a proctored assessment and earn a tamper-evident,
            recruiter-trusted credential for each skill.
          </p>
        </div>
        <button
          onClick={() => setAddModalOpen(true)}
          className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition shrink-0"
        >
          <Plus className="w-4 h-4" />
          Add Skill to Verify
        </button>
      </div>

      {/* Skills Grid */}
      {userVerifiedSkills.length === 0 ? (
        <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-12 text-center">
          <Award className="w-10 h-10 text-slate-300 mx-auto mb-3" />
          <p className="text-sm font-bold text-slate-700">No skills added yet</p>
          <p className="text-xs text-slate-500 mt-1">Add a skill above to begin your verification journey.</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {userVerifiedSkills.map((skill) => (
            <div key={skill.id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col gap-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{skill.iconEmoji || '🏅'}</span>
                  <div>
                    <div className="text-sm font-bold text-slate-900">{skill.skillName}</div>
                    <div className="text-[11px] text-slate-400">{skill.category}</div>
                  </div>
                </div>
              </div>

              <span
                className={`inline-flex items-center gap-1.5 self-start text-[10px] font-bold uppercase tracking-wide px-2 py-1 rounded-full border ${STATUS_STYLES[skill.status]}`}
              >
                {skill.status === 'Professionally-Verified' ? (
                  <CheckCircle2 className="w-3 h-3" />
                ) : skill.status === 'Scheduled' ? (
                  <Clock className="w-3 h-3" />
                ) : (
                  <Circle className="w-3 h-3" />
                )}
                {skill.status}
              </span>

              {skill.status === 'Self-Declared' && (
                <button
                  onClick={() => handleScheduleAssessment(skill)}
                  className="mt-1 flex items-center justify-center gap-1.5 text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-2 rounded-xl transition"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Schedule Proctored Assessment
                </button>
              )}

              {skill.status === 'Scheduled' && (
                <div className="flex flex-col gap-2 mt-1">
                  <div className="text-[11px] text-amber-700 bg-amber-50 border border-amber-200 rounded-lg px-2.5 py-1.5">
                    Scheduled for {skill.scheduledDate} at {skill.scheduledTime}
                  </div>
                  <button
                    onClick={() => handleSimulateVerification(skill)}
                    className="flex items-center justify-center gap-1.5 text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-2 rounded-xl transition"
                  >
                    <FileCheck2 className="w-3.5 h-3.5" />
                    Simulate Assessment Completion
                  </button>
                </div>
              )}

              {skill.status === 'Professionally-Verified' && (
                <button
                  onClick={() => setCredentialModalSkill(skill)}
                  className="mt-1 flex items-center justify-center gap-1.5 text-xs font-bold bg-slate-900 hover:bg-slate-800 text-white px-3 py-2 rounded-xl transition"
                >
                  <Award className="w-3.5 h-3.5" />
                  View Credential
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Add Skill Modal */}
      {addModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 w-full max-w-md overflow-hidden">
            <div className="p-5 border-b border-slate-200 flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900">Add a Skill to Verify</h3>
              <button onClick={() => setAddModalOpen(false)} className="p-1 text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 space-y-4">
              <select
                value={selectedCatalogueId}
                onChange={(e) => setSelectedCatalogueId(e.target.value)}
                className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm"
              >
                <option value="">-- Choose from Credora Verification Catalogue --</option>
                {availableCatalogueItems.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name} ({item.durationMinutes} min)
                  </option>
                ))}
              </select>
              <button
                onClick={handleAddSkill}
                disabled={!selectedCatalogueId}
                className="w-full bg-slate-900 hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs font-bold px-4 py-2.5 rounded-xl transition"
              >
                Add Skill
              </button>
            </div>
          </div>
        </div>
      )}

      <CredentialModal
        isOpen={!!credentialModalSkill}
        onClose={() => setCredentialModalSkill(null)}
        skill={credentialModalSkill}
        candidateName={profile.fullName}
        institutionName={profile.institutionName}
      />

      <AdmitCardModal isOpen={!!admitCard} onClose={() => setAdmitCard(null)} admitCard={admitCard} />
    </div>
  );
};
