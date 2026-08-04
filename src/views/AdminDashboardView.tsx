import React, { useState } from 'react';
import {
  Users,
  CheckCircle2,
  Trophy,
  BarChart3,
  Download,
  Filter,
  ShieldCheck,
  MapPin,
  RefreshCw,
  FileSpreadsheet,
  Globe,
  Plus,
  Search,
  Edit,
  Trash2,
  Lock,
  Unlock,
  Bell,
  Send,
  AlertTriangle,
  Calendar,
  Award,
  QrCode,
  Printer,
  Clock,
  Activity,
  Check,
  X,
  Radio,
  FileText,
  Sparkles,
  UserCheck,
  UserPlus,
  Flag,
  Layers,
  Eye,
  Key,
  Shield,
  FileUp,
  Zap,
  TrendingUp,
  UserX,
  Share2
} from 'lucide-react';
import { CheckpointRecord, ParticipantRecord } from '../offline/database';

interface AdminDashboardViewProps {
  checkpoints: CheckpointRecord[];
  participant: ParticipantRecord | null;
  isOnline: boolean;
  onTriggerSync: () => void;
}

// Interfaces for Domain Entities
export interface ParticipantAdmin {
  id: string;
  fullName: string;
  idCode: string;
  region: string;
  teamName: string;
  youthStructure: string;
  scansCount: number;
  xp: number;
  status: 'Actif' | 'Suspendu';
  phone: string;
  registeredAt: string;
}

export interface TeamAdmin {
  id: string;
  name: string;
  leaderName: string;
  region: string;
  membersCount: number;
  totalXp: number;
  checkpointsCompleted: number;
}

export interface VolunteerAdmin {
  id: string;
  name: string;
  phone: string;
  checkpointAssigned: string;
  sector: string;
  status: 'Connecté' | 'Hors-ligne' | 'Inactif';
  scansProcessed: number;
}

export interface QuizAdmin {
  id: string;
  checkpointId: number;
  oddTitle: string;
  questionCount: number;
  status: 'Publié' | 'Désactivé' | 'Brouillon';
  openingHours: string;
  successRatePercent: number;
  completionsCount: number;
}

export interface IncidentRecord {
  id: string;
  title: string;
  category: 'Médical' | 'Pertes / Badges' | 'Technique Checkpoint' | 'Autre';
  location: string;
  reportedBy: string;
  assignedVolunteer: string;
  severity: 'Basse' | 'Moyenne' | 'Urgente';
  status: 'Ouvert' | 'En cours' | 'Clôturé';
  reportedAt: string;
  resolutionNote?: string;
}

export const AdminDashboardView: React.FC<AdminDashboardViewProps> = ({
  checkpoints,
  participant,
  isOnline,
  onTriggerSync,
}) => {
  // Navigation Active Tab for Event Admin Workspace
  const [activeTab, setActiveTab] = useState<
    | 'dashboard'
    | 'participants'
    | 'teams'
    | 'volunteers'
    | 'checkpoints'
    | 'quizzes'
    | 'badges'
    | 'notifications'
    | 'supervision'
    | 'stats'
    | 'reports'
    | 'incidents'
    | 'closure'
    | 'profile'
  >('dashboard');

  const [toastMsg, setToastMsg] = useState('');
  const triggerToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3500);
  };

  // UC-001: Admin Profile State
  const [adminProfile, setAdminProfile] = useState({
    fullName: 'Ousmane Diagne',
    email: 'o.diagne@unfpa.org',
    phone: '+221 77 654 32 10',
    role: 'Administrateur Événement (Dakar 2026)',
    structure: 'UNFPA Sénégal - Bureau Dakar',
  });
  const [passwordForm, setPasswordForm] = useState({ current: '', newPass: '', confirm: '' });

  // UC-003: Participants Management State
  const [participantsList, setParticipantsList] = useState<ParticipantAdmin[]>([
    { id: 'part-1', fullName: 'Aïssatou Diop', idCode: 'ODD-2026-00842', region: 'Dakar', teamName: 'Dakar Jeunes', youthStructure: 'Conseil Régional Jeunesse', scansCount: 12, xp: 1450, status: 'Actif', phone: '+221 77 123 45 67', registeredAt: '12/11/2026' },
    { id: 'part-2', fullName: 'Mamadou Ndiaye', idCode: 'ODD-2026-00319', region: 'Thiès', teamName: 'ÉcoloTrek', youthStructure: 'Club ODD Thiès', scansCount: 8, xp: 950, status: 'Actif', phone: '+221 78 234 56 78', registeredAt: '13/11/2026' },
    { id: 'part-3', fullName: 'Fatou Binetou Sall', idCode: 'ODD-2026-00104', region: 'Saint-Louis', teamName: 'Les Champions SR', youthStructure: 'Association Jeunesse Ndar', scansCount: 15, xp: 1820, status: 'Actif', phone: '+221 76 345 67 89', registeredAt: '10/11/2026' },
    { id: 'part-4', fullName: 'Ibrahima Sarr', idCode: 'ODD-2026-00991', region: 'Ziguinchor', teamName: 'Casamance ODD', youthStructure: 'Mouvement Vert Ziguinchor', scansCount: 4, xp: 450, status: 'Suspendu', phone: '+221 70 456 78 90', registeredAt: '14/11/2026' },
    { id: 'part-5', fullName: 'Mariama Ba', idCode: 'ODD-2026-00522', region: 'Dakar', teamName: 'Dakar Jeunes', youthStructure: 'Scouts du Sénégal', scansCount: 14, xp: 1600, status: 'Actif', phone: '+221 77 890 12 34', registeredAt: '11/11/2026' },
  ]);

  const [partSearch, setPartSearch] = useState('');
  const [partRegionFilter, setPartRegionFilter] = useState('Toutes');
  const [selectedParticipantModal, setSelectedParticipantModal] = useState<ParticipantAdmin | null>(null);

  // UC-004: Teams Management State
  const [teamsList, setTeamsList] = useState<TeamAdmin[]>([
    { id: 'team-1', name: 'Dakar Jeunes', leaderName: 'Aïssatou Diop', region: 'Dakar', membersCount: 18, totalXp: 18400, checkpointsCompleted: 14 },
    { id: 'team-2', name: 'ÉcoloTrek', leaderName: 'Mamadou Ndiaye', region: 'Thiès', membersCount: 12, totalXp: 12500, checkpointsCompleted: 10 },
    { id: 'team-3', name: 'Les Champions SR', leaderName: 'Fatou Binetou Sall', region: 'Saint-Louis', membersCount: 15, totalXp: 16200, checkpointsCompleted: 15 },
    { id: 'team-4', name: 'Casamance ODD', leaderName: 'Ousmane Camara', region: 'Ziguinchor', membersCount: 10, totalXp: 9100, checkpointsCompleted: 8 },
  ]);
  const [showTeamModal, setShowTeamModal] = useState(false);
  const [teamForm, setTeamForm] = useState({ name: '', leaderName: '', region: 'Dakar' });

  // UC-005: Volunteers State
  const [volunteersList, setVolunteersList] = useState<VolunteerAdmin[]>([
    { id: 'vol-1', name: 'Bamba Sow', phone: '+221 77 111 22 33', checkpointAssigned: 'Checkpoint 1 - Pas de pauvreté', sector: 'Place du Souvenir', status: 'Connecté', scansProcessed: 320 },
    { id: 'vol-2', name: 'Khady Cissé', phone: '+221 78 222 33 44', checkpointAssigned: 'Checkpoint 3 - Bonne santé', sector: 'Fann Résidence', status: 'Connecté', scansProcessed: 480 },
    { id: 'vol-3', name: 'Lamine Kane', phone: '+221 76 333 44 55', checkpointAssigned: 'Checkpoint 5 - Égalité des sexes', sector: 'Mermoz', status: 'Hors-ligne', scansProcessed: 190 },
    { id: 'vol-4', name: 'Aminata Diallo', phone: '+221 70 444 55 66', checkpointAssigned: 'Checkpoint 4 - Éducation', sector: 'UCAD', status: 'Connecté', scansProcessed: 510 },
  ]);
  const [showVolModal, setShowVolModal] = useState(false);
  const [volForm, setVolForm] = useState({ name: '', phone: '', checkpointAssigned: 'Checkpoint 1 - Pas de pauvreté', sector: 'Place du Souvenir' });

  // UC-006: Checkpoints State
  const [checkpointsListState, setCheckpointsListState] = useState([
    { id: 1, oddNumber: 1, title: 'Pas de pauvreté', location: 'Place du Souvenir Africain', isActive: true, scansCount: 1420, order: 1 },
    { id: 2, oddNumber: 2, title: 'Faim « Zéro »', location: 'Corniche Ouest Dakar', isActive: true, scansCount: 1380, order: 2 },
    { id: 3, oddNumber: 3, title: 'Bonne santé et bien-être', location: 'Fann Résidence', isActive: true, scansCount: 1290, order: 3 },
    { id: 4, oddNumber: 4, title: 'Éducation de qualité', location: 'UCAD Université', isActive: true, scansCount: 1150, order: 4 },
    { id: 5, oddNumber: 5, title: 'Égalité entre les sexes', location: 'Mermoz Jeunesse', isActive: true, scansCount: 980, order: 5 },
  ]);

  // UC-007: Quizzes State
  const [quizzesList, setQuizzesList] = useState<QuizAdmin[]>([
    { id: 'q-1', checkpointId: 1, oddTitle: 'ODD 1 - Pas de pauvreté', questionCount: 5, status: 'Publié', openingHours: '08:00 - 18:00', successRatePercent: 92, completionsCount: 1240 },
    { id: 'q-2', checkpointId: 2, oddTitle: 'ODD 2 - Faim Zéro', questionCount: 4, status: 'Publié', openingHours: '08:00 - 18:00', successRatePercent: 88, completionsCount: 1100 },
    { id: 'q-3', checkpointId: 3, oddTitle: 'ODD 3 - Bonne santé (SRJ)', questionCount: 6, status: 'Publié', openingHours: '08:00 - 20:00', successRatePercent: 85, completionsCount: 1280 },
    { id: 'q-4', checkpointId: 4, oddTitle: 'ODD 4 - Éducation', questionCount: 5, status: 'Désactivé', openingHours: '09:00 - 17:00', successRatePercent: 79, completionsCount: 820 },
  ]);

  // UC-009: Notifications State
  const [notificationsList, setNotificationsList] = useState([
    { id: 'n1', title: 'Rappel Ravitaillement UCAD', message: 'Des rafraîchissements sont disponibles au Checkpoint #4.', target: 'Participants', sentAt: 'Aujourd’hui 10:15', status: 'Envoyé' },
    { id: 'n2', title: 'Briefing Bénévoles Mermoz', message: 'Prière de vérifier la fluidité de la file d’émargement.', target: 'Bénévoles', sentAt: 'Aujourd’hui 09:30', status: 'Envoyé' },
  ]);
  const [notifForm, setNotifForm] = useState({ title: '', message: '', target: 'Tous (Participants & Bénévoles)' });

  // UC-013: Incidents State
  const [incidentsList, setIncidentsList] = useState<IncidentRecord[]>([
    { id: 'inc-101', title: 'Malaise léger suite à la chaleur', category: 'Médical', location: 'Checkpoint #2 (Corniche Ouest)', reportedBy: 'Bamba Sow', assignedVolunteer: 'Bamba Sow (Croix-Rouge)', severity: 'Moyenne', status: 'En cours', reportedAt: '10:45' },
    { id: 'inc-102', title: 'Perte de carte badge participant', category: 'Pertes / Badges', location: 'Checkpoint #4 (UCAD)', reportedBy: 'Fatou Ndiaye', assignedVolunteer: 'Aminata Diallo', severity: 'Basse', status: 'Ouvert', reportedAt: '11:20' },
    { id: 'inc-103', title: 'Signalement ralentissement réseau QR', category: 'Technique Checkpoint', location: 'Checkpoint #3 (Fann)', reportedBy: 'Khady Cissé', assignedVolunteer: 'Support Tech UNFPA', severity: 'Moyenne', status: 'Clôturé', reportedAt: '09:10', resolutionNote: 'Passage en mode offline sans fil d’attente.' },
  ]);
  const [showIncidentModal, setShowIncidentModal] = useState(false);
  const [incidentForm, setIncidentForm] = useState({ title: '', category: 'Médical' as const, location: 'Checkpoint #1', severity: 'Basse' as const, assignedVolunteer: 'Bamba Sow' });

  // UC-014: Event Closure State
  const [isEventClosed, setIsEventClosed] = useState(false);
  const [registrationsLocked, setRegistrationsLocked] = useState(false);
  const [quizzesLocked, setQuizzesLocked] = useState(false);

  // Handlers UC-003: Participant management
  const handleToggleParticipantStatus = (id: string) => {
    setParticipantsList((prev) =>
      prev.map((p) => (p.id === id ? { ...p, status: p.status === 'Actif' ? 'Suspendu' : 'Actif' } : p))
    );
    triggerToast('Statut du participant mis à jour.');
  };

  const handleExportParticipantsCSV = () => {
    const csvContent =
      'data:text/csv;charset=utf-8,' +
      'ID_Code,Nom_Complet,Region,Equipe,XP,Scans,Statut,Telephone\n' +
      participantsList.map((p) => `${p.idCode},${p.fullName},${p.region},${p.teamName},${p.xp},${p.scansCount},${p.status},${p.phone}`).join('\n');
    const link = document.createElement('a');
    link.href = encodeURI(csvContent);
    link.download = `Participants_Trek_ODD_${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    triggerToast('Liste des participants exportée au format CSV.');
  };

  // Handlers UC-004: Team management
  const handleCreateTeam = (e: React.FormEvent) => {
    e.preventDefault();
    if (!teamForm.name || !teamForm.leaderName) return;
    const newTeam: TeamAdmin = {
      id: `team-${Date.now()}`,
      name: teamForm.name,
      leaderName: teamForm.leaderName,
      region: teamForm.region,
      membersCount: 1,
      totalXp: 150,
      checkpointsCompleted: 0,
    };
    setTeamsList([...teamsList, newTeam]);
    setTeamForm({ name: '', leaderName: '', region: 'Dakar' });
    setShowTeamModal(false);
    triggerToast(`Équipe "${newTeam.name}" créée avec succès !`);
  };

  const handleDeleteTeam = (id: string) => {
    setTeamsList((prev) => prev.filter((t) => t.id !== id));
    triggerToast('Équipe supprimée.');
  };

  // Handlers UC-005: Volunteer management
  const handleCreateVolunteer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!volForm.name || !volForm.phone) return;
    const newVol: VolunteerAdmin = {
      id: `vol-${Date.now()}`,
      name: volForm.name,
      phone: volForm.phone,
      checkpointAssigned: volForm.checkpointAssigned,
      sector: volForm.sector,
      status: 'Connecté',
      scansProcessed: 0,
    };
    setVolunteersList([...volunteersList, newVol]);
    setVolForm({ name: '', phone: '', checkpointAssigned: 'Checkpoint 1 - Pas de pauvreté', sector: 'Place du Souvenir' });
    setShowVolModal(false);
    triggerToast(`Bénévole ${newVol.name} affecté au terrain !`);
  };

  // Handlers UC-006: Checkpoint toggle
  const handleToggleCheckpointState = (id: number) => {
    setCheckpointsListState((prev) =>
      prev.map((c) => (c.id === id ? { ...c, isActive: !c.isActive } : c))
    );
    triggerToast('Statut de fonctionnement du checkpoint modifié.');
  };

  // Handlers UC-007: Quiz toggle
  const handleToggleQuizState = (id: string) => {
    setQuizzesList((prev) =>
      prev.map((q) => (q.id === id ? { ...q, status: q.status === 'Publié' ? 'Désactivé' : 'Publié' } : q))
    );
    triggerToast('Statut du quiz mis à jour.');
  };

  // Handlers UC-009: Send Notification
  const handleSendNotification = (e: React.FormEvent) => {
    e.preventDefault();
    if (!notifForm.title || !notifForm.message) return;
    const newNf = {
      id: `n-${Date.now()}`,
      title: notifForm.title,
      message: notifForm.message,
      target: notifForm.target,
      sentAt: 'À l’instant',
      status: 'Envoyé',
    };
    setNotificationsList([newNf, ...notificationsList]);
    setNotifForm({ title: '', message: '', target: 'Tous (Participants & Bénévoles)' });
    triggerToast('Notification push diffusée sur le réseau !');
  };

  // Handlers UC-013: Incidents
  const handleCreateIncident = (e: React.FormEvent) => {
    e.preventDefault();
    if (!incidentForm.title) return;
    const newInc: IncidentRecord = {
      id: `inc-${Math.floor(100 + Math.random() * 900)}`,
      title: incidentForm.title,
      category: incidentForm.category,
      location: incidentForm.location,
      reportedBy: 'Admin Événement',
      assignedVolunteer: incidentForm.assignedVolunteer,
      severity: incidentForm.severity,
      status: 'En cours',
      reportedAt: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
    };
    setIncidentsList([newInc, ...incidentsList]);
    setShowIncidentModal(false);
    setIncidentForm({ title: '', category: 'Médical', location: 'Checkpoint #1', severity: 'Basse', assignedVolunteer: 'Bamba Sow' });
    triggerToast('Incident déclaré et affecté aux équipes de soutien !');
  };

  const handleResolveIncident = (id: string) => {
    setIncidentsList((prev) =>
      prev.map((i) =>
        i.id === id ? { ...i, status: 'Clôturé', resolutionNote: 'Prise en charge validée par l’administrateur.' } : i
      )
    );
    triggerToast('Incident clôturé.');
  };

  // Handlers UC-014: Closure actions
  const handleFullClosure = () => {
    setIsEventClosed(true);
    setRegistrationsLocked(true);
    setQuizzesLocked(true);
    triggerToast('Événement clôturé avec succès ! Résultats finaux générés.');
  };

  const filteredParticipants = participantsList.filter((p) => {
    const matchSearch = p.fullName.toLowerCase().includes(partSearch.toLowerCase()) || p.idCode.toLowerCase().includes(partSearch.toLowerCase());
    const matchRegion = partRegionFilter === 'Toutes' || p.region === partRegionFilter;
    return matchSearch && matchRegion;
  });

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 space-y-6">
      {/* Event Admin Workspace Banner Header */}
      <div className="bg-gradient-to-r from-[#006097] via-[#004e7c] to-[#1b1b1b] text-white p-6 rounded-3xl shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-4 border border-[#006097]/40">
        <div className="space-y-1">
          <div className="flex items-center space-x-2 flex-wrap gap-y-1">
            <span className="bg-[#ffba4b] text-[#1b1b1b] text-[10px] font-black px-3 py-0.5 rounded-full uppercase tracking-wider inline-flex items-center space-x-1">
              <ShieldCheck className="w-3.5 h-3.5 fill-current" />
              <span>Administrateur Événement (UC-001 à UC-014)</span>
            </span>
            <span className="bg-white/20 text-white text-[10px] font-mono px-2 py-0.5 rounded-full">
              Poste de Pilotage Opérationnel
            </span>
          </div>
          <h1 className="text-2xl font-black">Organisation, Supervision & Pilotage Terrain</h1>
          <p className="text-xs text-gray-200">
            Gestion en direct des participants, équipes, bénévoles, checkpoints, quiz et sécurité du Trek ODD.
          </p>
        </div>

        <div className="flex items-center space-x-2 shrink-0">
          <button
            onClick={onTriggerSync}
            disabled={!isOnline}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center space-x-1.5 shadow-sm transition-all ${
              isOnline ? 'bg-white text-[#006097] hover:bg-slate-100' : 'bg-white/30 text-gray-300 cursor-not-allowed'
            }`}
          >
            <RefreshCw className="w-4 h-4" />
            <span>Synchro Serveur</span>
          </button>
          <button
            onClick={() => setActiveTab('profile')}
            className="bg-[#00875a] hover:bg-[#00704a] text-white font-black text-xs px-3.5 py-2 rounded-xl transition-all flex items-center space-x-1.5"
          >
            <Key className="w-4 h-4" />
            <span>Mon Profil</span>
          </button>
        </div>
      </div>

      {/* RBAC Separation Disclaimer Notice */}
      <div className="bg-[#f2f6fa] border border-[#006097]/30 p-3 rounded-2xl flex items-center space-x-3 text-xs text-[#006097]">
        <Shield className="w-5 h-5 shrink-0 text-[#006097]" />
        <p className="font-semibold text-[11px] leading-relaxed">
          <strong className="font-black text-[#1b1b1b]">Périmètre d’action :</strong> Vous administrez le déroulement opérationnel de l’événement (participants, équipes, bénévoles, checkpoints, quiz, incidents). Les paramètres système globaux et comptes Super Admin relèvent de la gouvernance technique.
        </p>
      </div>

      {/* Global Toast Alert */}
      {toastMsg && (
        <div className="bg-[#e6f7f0] border-2 border-[#00875a] text-[#00875a] px-4 py-3 rounded-2xl text-xs font-black text-center shadow-sm flex items-center justify-center space-x-2 animate-fade-in">
          <CheckCircle2 className="w-4 h-4" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Event Admin Navigation Toolbar */}
      <div className="flex items-center space-x-2 border-b border-[#e2e2e2] pb-2 overflow-x-auto no-scrollbar min-w-0 max-w-full">
        <button
          onClick={() => setActiveTab('dashboard')}
          className={`shrink-0 px-3.5 py-2 rounded-2xl text-xs font-black transition-all flex items-center space-x-1.5 ${
            activeTab === 'dashboard' ? 'bg-[#006097] text-white shadow-xs' : 'bg-white text-[#404851] border border-[#e2e2e2] hover:bg-slate-50'
          }`}
        >
          <BarChart3 className="w-4 h-4 shrink-0" />
          <span>Dashboard Live (UC-002)</span>
        </button>

        <button
          onClick={() => setActiveTab('participants')}
          className={`shrink-0 px-3.5 py-2 rounded-2xl text-xs font-black transition-all flex items-center space-x-1.5 ${
            activeTab === 'participants' ? 'bg-[#006097] text-white shadow-xs' : 'bg-white text-[#404851] border border-[#e2e2e2] hover:bg-slate-50'
          }`}
        >
          <Users className="w-4 h-4 shrink-0" />
          <span>Participants (UC-003)</span>
        </button>

        <button
          onClick={() => setActiveTab('teams')}
          className={`shrink-0 px-3.5 py-2 rounded-2xl text-xs font-black transition-all flex items-center space-x-1.5 ${
            activeTab === 'teams' ? 'bg-[#006097] text-white shadow-xs' : 'bg-white text-[#404851] border border-[#e2e2e2] hover:bg-slate-50'
          }`}
        >
          <UserPlus className="w-4 h-4 shrink-0" />
          <span>Équipes (UC-004)</span>
        </button>

        <button
          onClick={() => setActiveTab('volunteers')}
          className={`shrink-0 px-3.5 py-2 rounded-2xl text-xs font-black transition-all flex items-center space-x-1.5 ${
            activeTab === 'volunteers' ? 'bg-[#006097] text-white shadow-xs' : 'bg-white text-[#404851] border border-[#e2e2e2] hover:bg-slate-50'
          }`}
        >
          <UserCheck className="w-4 h-4 shrink-0" />
          <span>Bénévoles (UC-005)</span>
        </button>

        <button
          onClick={() => setActiveTab('checkpoints')}
          className={`shrink-0 px-3.5 py-2 rounded-2xl text-xs font-black transition-all flex items-center space-x-1.5 ${
            activeTab === 'checkpoints' ? 'bg-[#006097] text-white shadow-xs' : 'bg-white text-[#404851] border border-[#e2e2e2] hover:bg-slate-50'
          }`}
        >
          <QrCode className="w-4 h-4 shrink-0" />
          <span>Checkpoints (UC-006)</span>
        </button>

        <button
          onClick={() => setActiveTab('quizzes')}
          className={`shrink-0 px-3.5 py-2 rounded-2xl text-xs font-black transition-all flex items-center space-x-1.5 ${
            activeTab === 'quizzes' ? 'bg-[#006097] text-white shadow-xs' : 'bg-white text-[#404851] border border-[#e2e2e2] hover:bg-slate-50'
          }`}
        >
          <Sparkles className="w-4 h-4 shrink-0" />
          <span>Quiz ODD (UC-007)</span>
        </button>

        <button
          onClick={() => setActiveTab('badges')}
          className={`shrink-0 px-3.5 py-2 rounded-2xl text-xs font-black transition-all flex items-center space-x-1.5 ${
            activeTab === 'badges' ? 'bg-[#006097] text-white shadow-xs' : 'bg-white text-[#404851] border border-[#e2e2e2] hover:bg-slate-50'
          }`}
        >
          <Award className="w-4 h-4 shrink-0" />
          <span>Badges (UC-008)</span>
        </button>

        <button
          onClick={() => setActiveTab('notifications')}
          className={`shrink-0 px-3.5 py-2 rounded-2xl text-xs font-black transition-all flex items-center space-x-1.5 ${
            activeTab === 'notifications' ? 'bg-[#006097] text-white shadow-xs' : 'bg-white text-[#404851] border border-[#e2e2e2] hover:bg-slate-50'
          }`}
        >
          <Bell className="w-4 h-4 shrink-0" />
          <span>Notifs & Rappels (UC-009)</span>
        </button>

        <button
          onClick={() => setActiveTab('supervision')}
          className={`shrink-0 px-3.5 py-2 rounded-2xl text-xs font-black transition-all flex items-center space-x-1.5 ${
            activeTab === 'supervision' ? 'bg-[#006097] text-white shadow-xs' : 'bg-white text-[#404851] border border-[#e2e2e2] hover:bg-slate-50'
          }`}
        >
          <Activity className="w-4 h-4 shrink-0" />
          <span>Supervision Carte (UC-010)</span>
        </button>

        <button
          onClick={() => setActiveTab('incidents')}
          className={`shrink-0 px-3.5 py-2 rounded-2xl text-xs font-black transition-all flex items-center space-x-1.5 ${
            activeTab === 'incidents' ? 'bg-[#ba0030] text-white shadow-xs' : 'bg-white text-[#ba0030] border border-[#ba0030]/30 hover:bg-red-50'
          }`}
        >
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span>Incidents ({incidentsList.filter(i => i.status !== 'Clôturé').length}) (UC-013)</span>
        </button>

        <button
          onClick={() => setActiveTab('reports')}
          className={`shrink-0 px-3.5 py-2 rounded-2xl text-xs font-black transition-all flex items-center space-x-1.5 ${
            activeTab === 'reports' ? 'bg-[#006097] text-white shadow-xs' : 'bg-white text-[#404851] border border-[#e2e2e2] hover:bg-slate-50'
          }`}
        >
          <FileText className="w-4 h-4 shrink-0" />
          <span>Rapports (UC-011/012)</span>
        </button>

        <button
          onClick={() => setActiveTab('closure')}
          className={`shrink-0 px-3.5 py-2 rounded-2xl text-xs font-black transition-all flex items-center space-x-1.5 ${
            activeTab === 'closure' ? 'bg-[#1b1b1b] text-white shadow-xs' : 'bg-white text-[#1b1b1b] border border-[#1b1b1b] hover:bg-slate-100'
          }`}
        >
          <Flag className="w-4 h-4 shrink-0" />
          <span>Clôture Événement (UC-014)</span>
        </button>
      </div>

      {/* TAB 1: LIVE DASHBOARD (UC-002) */}
      {activeTab === 'dashboard' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div className="bg-white p-4 rounded-2xl border border-[#e2e2e2] shadow-xs space-y-1">
              <span className="text-[10px] font-black text-[#707882] uppercase">Inscrits Totaux</span>
              <p className="text-2xl font-black text-[#1b1b1b]">2 480</p>
              <span className="text-[10px] text-[#00875a] font-bold">100% Inscriptions Validées</span>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-[#e2e2e2] shadow-xs space-y-1">
              <span className="text-[10px] font-black text-[#707882] uppercase">Presents sur le Terrain</span>
              <p className="text-2xl font-black text-[#006097]">1 850</p>
              <span className="text-[10px] text-[#006097] font-bold">Taux Présence 74.6%</span>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-[#e2e2e2] shadow-xs space-y-1">
              <span className="text-[10px] font-black text-[#707882] uppercase">Scans Valides</span>
              <p className="text-2xl font-black text-[#ffba4b]">8 940</p>
              <span className="text-[10px] text-[#404851] font-bold">Aux checkpoints ODD</span>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-[#e2e2e2] shadow-xs space-y-1">
              <span className="text-[10px] font-black text-[#707882] uppercase">Quiz ODD Reussis</span>
              <p className="text-2xl font-black text-[#00875a]">6 120</p>
              <span className="text-[10px] text-[#00875a] font-bold">Taux Succès 88%</span>
            </div>
          </div>

          {/* Leaderboard Teams & Live Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white p-5 rounded-3xl border border-[#e2e2e2] shadow-xs space-y-3">
              <h3 className="text-sm font-black text-[#1b1b1b] flex items-center space-x-2">
                <Trophy className="w-4 h-4 text-[#ffba4b]" />
                <span>Classement Live des Équipes</span>
              </h3>
              <div className="space-y-2">
                {teamsList.map((team, idx) => (
                  <div key={team.id} className="p-3 bg-[#f9f9f9] border border-[#e2e2e2] rounded-2xl flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <span className={`w-7 h-7 rounded-xl font-black text-xs flex items-center justify-center ${
                        idx === 0 ? 'bg-[#ffba4b] text-[#1b1b1b]' : idx === 1 ? 'bg-slate-300 text-[#1b1b1b]' : 'bg-amber-700 text-white'
                      }`}>
                        #{idx + 1}
                      </span>
                      <div>
                        <h4 className="text-xs font-black text-[#1b1b1b]">{team.name}</h4>
                        <p className="text-[10px] text-[#707882]">{team.leaderName} • {team.membersCount} membres</p>
                      </div>
                    </div>
                    <span className="text-xs font-black text-[#006097] bg-[#e6f3fa] px-2.5 py-1 rounded-xl">
                      {team.totalXp} XP
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white p-5 rounded-3xl border border-[#e2e2e2] shadow-xs space-y-3">
              <h3 className="text-sm font-black text-[#1b1b1b] flex items-center space-x-2">
                <Activity className="w-4 h-4 text-[#006097]" />
                <span>Indicateurs de Progression Globale du Trek</span>
              </h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs font-bold mb-1">
                    <span>Parcours Complété</span>
                    <span>68%</span>
                  </div>
                  <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-[#006097]" style={{ width: '68%' }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-bold mb-1">
                    <span>Validation Quiz ODD 3 (Santé/SRJ)</span>
                    <span>91%</span>
                  </div>
                  <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-[#00875a]" style={{ width: '91%' }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-bold mb-1">
                    <span>Fluidité Checkpoints Terrain</span>
                    <span>Optimale (0 embouteillage majeur)</span>
                  </div>
                  <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-[#ffba4b]" style={{ width: '85%' }} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: PARTICIPANTS MANAGEMENT (UC-003) */}
      {activeTab === 'participants' && (
        <div className="bg-white rounded-3xl p-6 border border-[#e2e2e2] shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-black text-[#1b1b1b] flex items-center space-x-2">
                <Users className="w-5 h-5 text-[#006097]" />
                <span>UC-003 : Gestion des Participants</span>
              </h2>
              <p className="text-xs text-[#707882]">Consultation, recherche, filtrage par région/équipe, modification et réactivation.</p>
            </div>

            <button
              onClick={handleExportParticipantsCSV}
              className="bg-[#00875a] text-white font-black text-xs px-3.5 py-2 rounded-xl flex items-center space-x-1.5 hover:bg-[#00704a]"
            >
              <FileSpreadsheet className="w-4 h-4" />
              <span>Exporter CSV</span>
            </button>
          </div>

          {/* Search & Filter Bar */}
          <div className="flex flex-col sm:flex-row items-center gap-3 bg-[#f9f9f9] p-3 rounded-2xl border border-[#e2e2e2]">
            <div className="relative flex-1 w-full">
              <Search className="w-4 h-4 absolute left-3 top-2.5 text-[#707882]" />
              <input
                type="text"
                placeholder="Rechercher par nom ou code ODD..."
                value={partSearch}
                onChange={(e) => setPartSearch(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 bg-white border border-[#e2e2e2] rounded-xl text-xs font-semibold focus:outline-none focus:border-[#006097]"
              />
            </div>

            <div className="flex items-center space-x-2 w-full sm:w-auto">
              <Filter className="w-4 h-4 text-[#707882]" />
              <select
                value={partRegionFilter}
                onChange={(e) => setPartRegionFilter(e.target.value)}
                className="bg-white border border-[#e2e2e2] text-xs font-bold px-3 py-1.5 rounded-xl text-[#1b1b1b]"
              >
                <option value="Toutes">Toutes les Régions</option>
                <option value="Dakar">Dakar</option>
                <option value="Thiès">Thiès</option>
                <option value="Saint-Louis">Saint-Louis</option>
                <option value="Ziguinchor">Ziguinchor</option>
              </select>
            </div>
          </div>

          {/* Participants Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[#e2e2e2] text-[#707882] uppercase text-[10px] tracking-wider">
                  <th className="py-3 px-2">Participant</th>
                  <th className="py-3 px-2">ID Code</th>
                  <th className="py-3 px-2">Région</th>
                  <th className="py-3 px-2">Équipe</th>
                  <th className="py-3 px-2">XP / Scans</th>
                  <th className="py-3 px-2">Statut</th>
                  <th className="py-3 px-2 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e2e2e2]">
                {filteredParticipants.map((p) => (
                  <tr key={p.id} className="hover:bg-[#f9f9f9]">
                    <td className="py-3 px-2 font-black text-[#1b1b1b]">{p.fullName}</td>
                    <td className="py-3 px-2 font-mono text-[#006097] font-bold">{p.idCode}</td>
                    <td className="py-3 px-2 text-[#404851]">{p.region}</td>
                    <td className="py-3 px-2 text-[#404851]">{p.teamName}</td>
                    <td className="py-3 px-2 font-bold text-[#1b1b1b]">{p.xp} XP ({p.scansCount} scans)</td>
                    <td className="py-3 px-2">
                      <span className={`px-2.5 py-0.5 rounded-full font-black text-[10px] ${
                        p.status === 'Actif' ? 'bg-[#e6f7f0] text-[#00875a]' : 'bg-[#ffebe6] text-[#ba0030]'
                      }`}>
                        {p.status}
                      </span>
                    </td>
                    <td className="py-3 px-2 text-right space-x-1">
                      <button
                        onClick={() => setSelectedParticipantModal(p)}
                        className="p-1.5 text-[#006097] hover:bg-[#e6f3fa] rounded-lg"
                        title="Consulter Fiche"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleToggleParticipantStatus(p.id)}
                        className="p-1.5 text-[#ba0030] hover:bg-[#ffebe6] rounded-lg"
                        title={p.status === 'Actif' ? 'Désactiver' : 'Réactiver'}
                      >
                        {p.status === 'Actif' ? <UserX className="w-4 h-4" /> : <UserCheck className="w-4 h-4 text-[#00875a]" />}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Modal Participant Fiche */}
          {selectedParticipantModal && (
            <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
              <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 shadow-xl">
                <div className="flex items-center justify-between border-b pb-3">
                  <h3 className="text-sm font-black text-[#1b1b1b]">Fiche Participant</h3>
                  <button onClick={() => setSelectedParticipantModal(null)}>
                    <X className="w-5 h-5 text-[#707882]" />
                  </button>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 rounded-2xl bg-[#006097] text-white font-black text-lg flex items-center justify-center">
                      {selectedParticipantModal.fullName.charAt(0)}
                    </div>
                    <div>
                      <h4 className="text-sm font-black text-[#1b1b1b]">{selectedParticipantModal.fullName}</h4>
                      <p className="text-xs font-mono text-[#006097]">{selectedParticipantModal.idCode}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs bg-[#f9f9f9] p-3 rounded-2xl border border-[#e2e2e2]">
                    <div><span className="text-[#707882]">Région :</span> <strong className="block">{selectedParticipantModal.region}</strong></div>
                    <div><span className="text-[#707882]">Équipe :</span> <strong className="block">{selectedParticipantModal.teamName}</strong></div>
                    <div><span className="text-[#707882]">Structure :</span> <strong className="block">{selectedParticipantModal.youthStructure}</strong></div>
                    <div><span className="text-[#707882]">Téléphone :</span> <strong className="block">{selectedParticipantModal.phone}</strong></div>
                    <div><span className="text-[#707882]">Score XP :</span> <strong className="block text-[#00875a]">{selectedParticipantModal.xp} XP</strong></div>
                    <div><span className="text-[#707882]">Checkpoints :</span> <strong className="block">{selectedParticipantModal.scansCount} scannés</strong></div>
                  </div>
                </div>

                <div className="flex justify-end pt-2">
                  <button
                    onClick={() => setSelectedParticipantModal(null)}
                    className="px-4 py-2 bg-[#006097] text-white text-xs font-black rounded-xl"
                  >
                    Fermer
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: TEAMS MANAGEMENT (UC-004) */}
      {activeTab === 'teams' && (
        <div className="bg-white rounded-3xl p-6 border border-[#e2e2e2] shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-black text-[#1b1b1b] flex items-center space-x-2">
                <UserPlus className="w-5 h-5 text-[#006097]" />
                <span>UC-004 : Gestion des Équipes</span>
              </h2>
              <p className="text-xs text-[#707882]">Création d'équipes, désignation des responsables et affectation des membres.</p>
            </div>

            <button
              onClick={() => setShowTeamModal(true)}
              className="bg-[#00875a] text-white font-black text-xs px-4 py-2 rounded-xl flex items-center space-x-1"
            >
              <Plus className="w-4 h-4" />
              <span>Créer une Équipe</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {teamsList.map((t) => (
              <div key={t.id} className="p-4 bg-[#f9f9f9] border border-[#e2e2e2] rounded-2xl space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-black text-[#1b1b1b]">{t.name}</h3>
                  <span className="text-[10px] font-black bg-[#e6f3fa] text-[#006097] px-2 py-0.5 rounded-lg">
                    {t.membersCount} membres
                  </span>
                </div>
                <p className="text-[11px] text-[#707882]">Responsable : <strong className="text-[#1b1b1b]">{t.leaderName}</strong> ({t.region})</p>
                <div className="flex items-center justify-between text-[11px] pt-1 border-t border-[#e2e2e2]">
                  <span className="font-bold text-[#00875a]">{t.totalXp} XP cumulés</span>
                  <button onClick={() => handleDeleteTeam(t.id)} className="text-[#ba0030] hover:underline font-bold text-[10px]">
                    Supprimer
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Modal Create Team */}
          {showTeamModal && (
            <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
              <form onSubmit={handleCreateTeam} className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 shadow-xl">
                <div className="flex items-center justify-between border-b pb-3">
                  <h3 className="text-sm font-black text-[#1b1b1b]">Créer une Nouvelle Équipe</h3>
                  <button type="button" onClick={() => setShowTeamModal(false)}><X className="w-5 h-5 text-[#707882]" /></button>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-bold mb-1">Nom de l'équipe</label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Les Challengers Dakar"
                      value={teamForm.name}
                      onChange={(e) => setTeamForm({ ...teamForm, name: e.target.value })}
                      className="w-full px-3 py-2 bg-[#f9f9f9] border border-[#e2e2e2] rounded-xl text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold mb-1">Nom du responsable d'équipe</label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Aïssatou Diop"
                      value={teamForm.leaderName}
                      onChange={(e) => setTeamForm({ ...teamForm, leaderName: e.target.value })}
                      className="w-full px-3 py-2 bg-[#f9f9f9] border border-[#e2e2e2] rounded-xl text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold mb-1">Région rattachée</label>
                    <select
                      value={teamForm.region}
                      onChange={(e) => setTeamForm({ ...teamForm, region: e.target.value })}
                      className="w-full px-3 py-2 bg-[#f9f9f9] border border-[#e2e2e2] rounded-xl text-xs font-semibold"
                    >
                      <option value="Dakar">Dakar</option>
                      <option value="Thiès">Thiès</option>
                      <option value="Saint-Louis">Saint-Louis</option>
                      <option value="Ziguinchor">Ziguinchor</option>
                    </select>
                  </div>
                </div>

                <div className="flex items-center justify-end space-x-2 pt-2">
                  <button type="button" onClick={() => setShowTeamModal(false)} className="px-4 py-2 bg-slate-100 text-xs font-bold rounded-xl">Annuler</button>
                  <button type="submit" className="px-4 py-2 bg-[#00875a] text-white text-xs font-black rounded-xl hover:bg-[#00704a]">Créer l'Équipe</button>
                </div>
              </form>
            </div>
          )}
        </div>
      )}

      {/* TAB 4: VOLUNTEERS MANAGEMENT (UC-005) */}
      {activeTab === 'volunteers' && (
        <div className="bg-white rounded-3xl p-6 border border-[#e2e2e2] shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-black text-[#1b1b1b] flex items-center space-x-2">
                <UserCheck className="w-5 h-5 text-[#006097]" />
                <span>UC-005 : Gestion des Bénévoles Terrain</span>
              </h2>
              <p className="text-xs text-[#707882]">Affectation aux checkpoints ODD, changement de secteur et état de présence en direct.</p>
            </div>

            <button
              onClick={() => setShowVolModal(true)}
              className="bg-[#00875a] text-white font-black text-xs px-4 py-2 rounded-xl flex items-center space-x-1"
            >
              <Plus className="w-4 h-4" />
              <span>Ajouter Bénévole</span>
            </button>
          </div>

          <div className="space-y-2">
            {volunteersList.map((v) => (
              <div key={v.id} className="p-3.5 bg-[#f9f9f9] border border-[#e2e2e2] rounded-2xl flex items-center justify-between">
                <div>
                  <div className="flex items-center space-x-2">
                    <h4 className="text-xs font-black text-[#1b1b1b]">{v.name}</h4>
                    <span className={`text-[9px] font-black px-2 py-0.5 rounded-full ${
                      v.status === 'Connecté' ? 'bg-[#e6f7f0] text-[#00875a]' : 'bg-slate-200 text-[#707882]'
                    }`}>
                      {v.status}
                    </span>
                  </div>
                  <p className="text-[10px] text-[#707882]">{v.phone} • Affectation : <strong className="text-[#006097]">{v.checkpointAssigned}</strong> ({v.sector})</p>
                </div>

                <div className="text-right">
                  <span className="text-xs font-black text-[#1b1b1b] block">{v.scansProcessed} scans</span>
                  <span className="text-[10px] text-[#00875a] font-bold">Actif sur le terrain</span>
                </div>
              </div>
            ))}
          </div>

          {/* Modal Add Volunteer */}
          {showVolModal && (
            <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
              <form onSubmit={handleCreateVolunteer} className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 shadow-xl">
                <div className="flex items-center justify-between border-b pb-3">
                  <h3 className="text-sm font-black text-[#1b1b1b]">Nouveau Bénévole Terrain</h3>
                  <button type="button" onClick={() => setShowVolModal(false)}><X className="w-5 h-5 text-[#707882]" /></button>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-bold mb-1">Nom complet</label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Cheikh Faye"
                      value={volForm.name}
                      onChange={(e) => setVolForm({ ...volForm, name: e.target.value })}
                      className="w-full px-3 py-2 bg-[#f9f9f9] border border-[#e2e2e2] rounded-xl text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold mb-1">Numéro de Téléphone</label>
                    <input
                      type="text"
                      required
                      placeholder="+221 77..."
                      value={volForm.phone}
                      onChange={(e) => setVolForm({ ...volForm, phone: e.target.value })}
                      className="w-full px-3 py-2 bg-[#f9f9f9] border border-[#e2e2e2] rounded-xl text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold mb-1">Checkpoint d'affectation</label>
                    <select
                      value={volForm.checkpointAssigned}
                      onChange={(e) => setVolForm({ ...volForm, checkpointAssigned: e.target.value })}
                      className="w-full px-3 py-2 bg-[#f9f9f9] border border-[#e2e2e2] rounded-xl text-xs font-semibold"
                    >
                      <option value="Checkpoint 1 - Pas de pauvreté">Checkpoint 1 - Pas de pauvreté</option>
                      <option value="Checkpoint 2 - Faim Zéro">Checkpoint 2 - Faim Zéro</option>
                      <option value="Checkpoint 3 - Bonne santé (SRJ)">Checkpoint 3 - Bonne santé (SRJ)</option>
                      <option value="Checkpoint 4 - Éducation">Checkpoint 4 - Éducation</option>
                      <option value="Checkpoint 5 - Égalité des sexes">Checkpoint 5 - Égalité des sexes</option>
                    </select>
                  </div>
                </div>

                <div className="flex items-center justify-end space-x-2 pt-2">
                  <button type="button" onClick={() => setShowVolModal(false)} className="px-4 py-2 bg-slate-100 text-xs font-bold rounded-xl">Annuler</button>
                  <button type="submit" className="px-4 py-2 bg-[#00875a] text-white text-xs font-black rounded-xl hover:bg-[#00704a]">Enregistrer Bénévole</button>
                </div>
              </form>
            </div>
          )}
        </div>
      )}

      {/* TAB 5: CHECKPOINTS MANAGEMENT (UC-006) */}
      {activeTab === 'checkpoints' && (
        <div className="bg-white rounded-3xl p-6 border border-[#e2e2e2] shadow-xs space-y-4">
          <h2 className="text-base font-black text-[#1b1b1b] flex items-center space-x-2">
            <QrCode className="w-5 h-5 text-[#006097]" />
            <span>UC-006 : Supervision & Gestion des Checkpoints ODD</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {checkpointsListState.map((cp) => (
              <div key={cp.id} className="p-4 bg-[#f9f9f9] border border-[#e2e2e2] rounded-2xl flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-[#006097] text-white font-black text-sm flex items-center justify-center">
                    {cp.oddNumber}
                  </div>
                  <div>
                    <h4 className="text-xs font-black text-[#1b1b1b]">{cp.title}</h4>
                    <p className="text-[10px] text-[#707882]">{cp.location}</p>
                    <span className="text-[9px] font-bold text-[#00875a]">{cp.scansCount} scans enregistrés</span>
                  </div>
                </div>

                <button
                  onClick={() => handleToggleCheckpointState(cp.id)}
                  className={`px-3 py-1 rounded-xl text-xs font-black transition-all ${
                    cp.isActive ? 'bg-[#00875a] text-white' : 'bg-[#ba0030] text-white'
                  }`}
                >
                  {cp.isActive ? 'Actif' : 'Désactivé'}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 6: QUIZZES MANAGEMENT (UC-007) */}
      {activeTab === 'quizzes' && (
        <div className="bg-white rounded-3xl p-6 border border-[#e2e2e2] shadow-xs space-y-4">
          <h2 className="text-base font-black text-[#1b1b1b] flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-[#00875a]" />
            <span>UC-007 : Gestion des Quiz ODD</span>
          </h2>

          <div className="space-y-3">
            {quizzesList.map((q) => (
              <div key={q.id} className="p-4 bg-[#f9f9f9] border border-[#e2e2e2] rounded-2xl flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-black text-[#1b1b1b]">{q.oddTitle}</h4>
                  <p className="text-[10px] text-[#707882]">Horaires : {q.openingHours} • {q.questionCount} questions • Taux de réussite : <strong className="text-[#00875a]">{q.successRatePercent}%</strong> ({q.completionsCount} complétés)</p>
                </div>

                <button
                  onClick={() => handleToggleQuizState(q.id)}
                  className={`px-3 py-1 rounded-xl text-xs font-black transition-all ${
                    q.status === 'Publié' ? 'bg-[#00875a] text-white' : 'bg-slate-200 text-[#1b1b1b]'
                  }`}
                >
                  {q.status}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 7: DIGITAL BADGES MANAGEMENT (UC-008) */}
      {activeTab === 'badges' && (
        <div className="bg-white rounded-3xl p-6 border border-[#e2e2e2] shadow-xs space-y-4">
          <h2 className="text-base font-black text-[#1b1b1b] flex items-center space-x-2">
            <Award className="w-5 h-5 text-[#ffba4b]" />
            <span>UC-008 : Gestion & Réimpression des Badges Numériques</span>
          </h2>

          <div className="p-4 bg-[#f9f9f9] border border-[#e2e2e2] rounded-2xl space-y-3">
            <h3 className="text-xs font-black text-[#1b1b1b]">Génération et Réimpression d'Urgence de Badge</h3>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                placeholder="Entrer Code ODD (ex: ODD-2026-00842)..."
                className="flex-1 px-3 py-2 bg-white border border-[#e2e2e2] rounded-xl text-xs"
              />
              <button
                onClick={() => triggerToast('Carte Badge imprimée et régénérée !')}
                className="bg-[#006097] text-white font-black text-xs px-4 py-2 rounded-xl flex items-center justify-center space-x-1"
              >
                <Printer className="w-4 h-4" />
                <span>Réimprimer Badge</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 8: NOTIFICATIONS & BROADCAST (UC-009) */}
      {activeTab === 'notifications' && (
        <div className="bg-white rounded-3xl p-6 border border-[#e2e2e2] shadow-xs space-y-4">
          <h2 className="text-base font-black text-[#1b1b1b] flex items-center space-x-2">
            <Bell className="w-5 h-5 text-[#006097]" />
            <span>UC-009 : Envoi d’Annonces & Notifications Broadcast</span>
          </h2>

          <form onSubmit={handleSendNotification} className="space-y-3 p-4 bg-[#f9f9f9] border border-[#e2e2e2] rounded-2xl">
            <div>
              <label className="block text-xs font-bold mb-1">Titre de l'Annonce</label>
              <input
                type="text"
                required
                placeholder="Ex: Briefing de mi-parcours..."
                value={notifForm.title}
                onChange={(e) => setNotifForm({ ...notifForm, title: e.target.value })}
                className="w-full px-3 py-2 bg-white border border-[#e2e2e2] rounded-xl text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-bold mb-1">Message Broadcast</label>
              <textarea
                rows={2}
                required
                placeholder="Contenu de la notification PWA push..."
                value={notifForm.message}
                onChange={(e) => setNotifForm({ ...notifForm, message: e.target.value })}
                className="w-full px-3 py-2 bg-white border border-[#e2e2e2] rounded-xl text-xs"
              />
            </div>

            <div className="flex items-center justify-between pt-1">
              <select
                value={notifForm.target}
                onChange={(e) => setNotifForm({ ...notifForm, target: e.target.value })}
                className="px-3 py-2 bg-white border border-[#e2e2e2] rounded-xl text-xs font-semibold"
              >
                <option value="Tous (Participants & Bénévoles)">Tous (Participants & Bénévoles)</option>
                <option value="Participants">Participants Uniquement</option>
                <option value="Bénévoles">Bénévoles Uniquement</option>
              </select>

              <button
                type="submit"
                className="bg-[#006097] text-white font-black text-xs px-4 py-2 rounded-xl flex items-center space-x-1"
              >
                <Send className="w-4 h-4" />
                <span>Diffuser Notification</span>
              </button>
            </div>
          </form>

          <div className="space-y-2">
            <h3 className="text-xs font-black text-[#1b1b1b]">Historique des Notifications Envoyées</h3>
            {notificationsList.map((n) => (
              <div key={n.id} className="p-3 bg-[#f9f9f9] border border-[#e2e2e2] rounded-xl text-xs">
                <div className="flex justify-between font-black text-[#1b1b1b]">
                  <span>{n.title}</span>
                  <span className="text-[10px] text-[#707882]">{n.sentAt}</span>
                </div>
                <p className="text-[11px] text-[#707882] mt-0.5">{n.message}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 9: LIVE SUPERVISION & MAP (UC-010) */}
      {activeTab === 'supervision' && (
        <div className="bg-white rounded-3xl p-6 border border-[#e2e2e2] shadow-xs space-y-4">
          <h2 className="text-base font-black text-[#1b1b1b] flex items-center space-x-2">
            <Activity className="w-5 h-5 text-[#006097]" />
            <span>UC-010 : Carte Live & Supervision de la Randonnée</span>
          </h2>

          <div className="p-6 bg-[#1b1b1b] text-white rounded-2xl space-y-4 text-center">
            <p className="text-xs font-mono text-[#ffba4b]">SUIVI DENSITY & FLUX TERRAIN DAKAR</p>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-2 text-xs">
              <div className="p-2 bg-emerald-900/50 border border-emerald-500/30 rounded-xl">
                <span className="font-black block text-emerald-300">Place Souvenir</span>
                <span className="text-[10px] text-gray-300">Fluidité OK</span>
              </div>
              <div className="p-2 bg-amber-900/50 border border-amber-500/30 rounded-xl">
                <span className="font-black block text-amber-300">Corniche Ouest</span>
                <span className="text-[10px] text-gray-300">Forte Affluence</span>
              </div>
              <div className="p-2 bg-emerald-900/50 border border-emerald-500/30 rounded-xl">
                <span className="font-black block text-emerald-300">Fann Résidence</span>
                <span className="text-[10px] text-gray-300">Fluidité OK</span>
              </div>
              <div className="p-2 bg-emerald-900/50 border border-emerald-500/30 rounded-xl">
                <span className="font-black block text-emerald-300">UCAD Université</span>
                <span className="text-[10px] text-gray-300">Fluidité OK</span>
              </div>
              <div className="p-2 bg-emerald-900/50 border border-emerald-500/30 rounded-xl col-span-2 md:col-span-1">
                <span className="font-black block text-emerald-300">Almadies Arrivée</span>
                <span className="text-[10px] text-gray-300">Accueil Prêt</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 10: INCIDENTS MANAGEMENT (UC-013) */}
      {activeTab === 'incidents' && (
        <div className="bg-white rounded-3xl p-6 border border-[#e2e2e2] shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-black text-[#1b1b1b] flex items-center space-x-2">
                <AlertTriangle className="w-5 h-5 text-[#ba0030]" />
                <span>UC-013 : Gestion & Suivi des Incidents Terrain</span>
              </h2>
              <p className="text-xs text-[#707882]">Déclaration d'incidents (médicaux, pertes, réseau), affectation aux bénévoles et clôture.</p>
            </div>

            <button
              onClick={() => setShowIncidentModal(true)}
              className="bg-[#ba0030] text-white font-black text-xs px-4 py-2 rounded-xl flex items-center space-x-1 hover:bg-[#a00028]"
            >
              <Plus className="w-4 h-4" />
              <span>Déclarer Incident</span>
            </button>
          </div>

          <div className="space-y-3">
            {incidentsList.map((inc) => (
              <div key={inc.id} className="p-4 bg-[#f9f9f9] border border-[#e2e2e2] rounded-2xl flex items-center justify-between">
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="text-[10px] font-black px-2 py-0.5 rounded bg-red-100 text-[#ba0030]">{inc.category}</span>
                    <h4 className="text-xs font-black text-[#1b1b1b]">{inc.title}</h4>
                  </div>
                  <p className="text-[11px] text-[#707882]">Lieu : {inc.location} • Affecté à : <strong className="text-[#006097]">{inc.assignedVolunteer}</strong> • Heure : {inc.reportedAt}</p>
                  {inc.resolutionNote && <p className="text-[10px] text-[#00875a] font-bold">Résolution : {inc.resolutionNote}</p>}
                </div>

                <div>
                  {inc.status === 'Clôturé' ? (
                    <span className="bg-[#e6f7f0] text-[#00875a] font-black text-[10px] px-2.5 py-1 rounded-full">Clôturé</span>
                  ) : (
                    <button
                      onClick={() => handleResolveIncident(inc.id)}
                      className="bg-[#00875a] text-white font-black text-xs px-3 py-1.5 rounded-xl"
                    >
                      Clôturer
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Modal Declare Incident */}
          {showIncidentModal && (
            <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
              <form onSubmit={handleCreateIncident} className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 shadow-xl">
                <div className="flex items-center justify-between border-b pb-3">
                  <h3 className="text-sm font-black text-[#1b1b1b]">Déclarer un Incident Terrain</h3>
                  <button type="button" onClick={() => setShowIncidentModal(false)}><X className="w-5 h-5 text-[#707882]" /></button>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-bold mb-1">Titre / Intitulé de l'incident</label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Perte badge ou besoin assistance..."
                      value={incidentForm.title}
                      onChange={(e) => setIncidentForm({ ...incidentForm, title: e.target.value })}
                      className="w-full px-3 py-2 bg-[#f9f9f9] border border-[#e2e2e2] rounded-xl text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold mb-1">Catégorie</label>
                    <select
                      value={incidentForm.category}
                      onChange={(e) => setIncidentForm({ ...incidentForm, category: e.target.value as any })}
                      className="w-full px-3 py-2 bg-[#f9f9f9] border border-[#e2e2e2] rounded-xl text-xs font-semibold"
                    >
                      <option value="Médical">Médical (Assistance Secours)</option>
                      <option value="Pertes / Badges">Pertes / Badges</option>
                      <option value="Technique Checkpoint">Technique Checkpoint</option>
                      <option value="Autre">Autre</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold mb-1">Localisation Checkpoint</label>
                    <input
                      type="text"
                      required
                      value={incidentForm.location}
                      onChange={(e) => setIncidentForm({ ...incidentForm, location: e.target.value })}
                      className="w-full px-3 py-2 bg-[#f9f9f9] border border-[#e2e2e2] rounded-xl text-xs"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-end space-x-2 pt-2">
                  <button type="button" onClick={() => setShowIncidentModal(false)} className="px-4 py-2 bg-slate-100 text-xs font-bold rounded-xl">Annuler</button>
                  <button type="submit" className="px-4 py-2 bg-[#ba0030] text-white text-xs font-black rounded-xl hover:bg-[#a00028]">Enregistrer Incident</button>
                </div>
              </form>
            </div>
          )}
        </div>
      )}

      {/* TAB 11 & 12: STATS & REPORTS EXPORT (UC-011 / UC-012) */}
      {activeTab === 'reports' && (
        <div className="bg-white rounded-3xl p-6 border border-[#e2e2e2] shadow-xs space-y-4">
          <h2 className="text-base font-black text-[#1b1b1b] flex items-center space-x-2">
            <FileText className="w-5 h-5 text-[#006097]" />
            <span>UC-011 & UC-012 : Bilan Statistiques & Exports de Rapports Officiels</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
            <button
              onClick={() => triggerToast('Rapport de participation PDF téléchargé !')}
              className="p-4 bg-[#f9f9f9] border border-[#e2e2e2] rounded-2xl hover:border-[#006097] text-left space-y-2 transition-all"
            >
              <FileSpreadsheet className="w-6 h-6 text-[#006097]" />
              <h4 className="text-xs font-black text-[#1b1b1b]">Rapport Inscriptions</h4>
              <p className="text-[10px] text-[#707882]">Statistiques par région & parité H/F</p>
            </button>

            <button
              onClick={() => triggerToast('Rapport des Quiz ODD téléchargé !')}
              className="p-4 bg-[#f9f9f9] border border-[#e2e2e2] rounded-2xl hover:border-[#00875a] text-left space-y-2 transition-all"
            >
              <Award className="w-6 h-6 text-[#00875a]" />
              <h4 className="text-xs font-black text-[#1b1b1b]">Rapport Quiz ODD</h4>
              <p className="text-[10px] text-[#707882]">Taux de reussite et réponses</p>
            </button>

            <button
              onClick={() => triggerToast('Rapport d\'activité Checkpoints téléchargé !')}
              className="p-4 bg-[#f9f9f9] border border-[#e2e2e2] rounded-2xl hover:border-[#ffba4b] text-left space-y-2 transition-all"
            >
              <QrCode className="w-6 h-6 text-[#ffba4b]" />
              <h4 className="text-xs font-black text-[#1b1b1b]">Rapport Checkpoints</h4>
              <p className="text-[10px] text-[#707882]">Volume de scans par borne</p>
            </button>

            <button
              onClick={() => triggerToast('Rapport des Bénévoles téléchargé !')}
              className="p-4 bg-[#f9f9f9] border border-[#e2e2e2] rounded-2xl hover:border-[#1b1b1b] text-left space-y-2 transition-all"
            >
              <UserCheck className="w-6 h-6 text-[#1b1b1b]" />
              <h4 className="text-xs font-black text-[#1b1b1b]">Rapport Bénévoles</h4>
              <p className="text-[10px] text-[#707882]">Presence et scans traités</p>
            </button>
          </div>
        </div>
      )}

      {/* TAB 13: EVENT CLOSURE (UC-014) */}
      {activeTab === 'closure' && (
        <div className="bg-white rounded-3xl p-6 border border-[#e2e2e2] shadow-xs space-y-4">
          <h2 className="text-base font-black text-[#1b1b1b] flex items-center space-x-2">
            <Flag className="w-5 h-5 text-[#1b1b1b]" />
            <span>UC-014 : Clôture Officielle de l’Événement</span>
          </h2>

          <div className="p-4 bg-slate-50 border border-[#e2e2e2] rounded-2xl space-y-3">
            <p className="text-xs text-[#404851]">
              La clôture verrouille les inscriptions, désactive les quiz et checkpoints, publie le classement définitif et génère les certificats officiels.
            </p>

            <div className="flex flex-wrap gap-2">
              <button
                onClick={handleFullClosure}
                disabled={isEventClosed}
                className={`px-4 py-2 rounded-xl text-xs font-black transition-all ${
                  isEventClosed ? 'bg-slate-300 text-gray-600' : 'bg-[#1b1b1b] text-white hover:bg-black'
                }`}
              >
                {isEventClosed ? 'Événement Clôturé' : 'Clôturer l’Événement Maintenant'}
              </button>

              <button
                onClick={() => triggerToast('Certificats Numériques PDF envoyés aux 2,480 participants !')}
                className="bg-[#00875a] text-white font-black text-xs px-4 py-2 rounded-xl"
              >
                Générer Certificats
              </button>
            </div>
          </div>
        </div>
      )}

      {/* PROFILE & PASSWORD (UC-001) */}
      {activeTab === 'profile' && (
        <div className="bg-white rounded-3xl p-6 border border-[#e2e2e2] shadow-xs space-y-4">
          <h2 className="text-base font-black text-[#1b1b1b] flex items-center space-x-2">
            <Key className="w-5 h-5 text-[#006097]" />
            <span>UC-001 : Profil & Sécurité Compte Administrateur</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3 p-4 bg-[#f9f9f9] rounded-2xl border border-[#e2e2e2]">
              <h3 className="text-xs font-black text-[#1b1b1b]">Informations Personnelles</h3>
              <div>
                <label className="block text-[11px] font-bold text-[#707882]">Nom Complet</label>
                <input
                  type="text"
                  value={adminProfile.fullName}
                  onChange={(e) => setAdminProfile({ ...adminProfile, fullName: e.target.value })}
                  className="w-full px-3 py-1.5 bg-white border border-[#e2e2e2] rounded-xl text-xs font-semibold"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#707882]">Email Professionnel</label>
                <input
                  type="email"
                  value={adminProfile.email}
                  onChange={(e) => setAdminProfile({ ...adminProfile, email: e.target.value })}
                  className="w-full px-3 py-1.5 bg-white border border-[#e2e2e2] rounded-xl text-xs font-semibold"
                />
              </div>

              <button
                onClick={() => triggerToast('Profil mis à jour !')}
                className="bg-[#006097] text-white font-black text-xs px-4 py-2 rounded-xl"
              >
                Sauvegarder Profil
              </button>
            </div>

            <div className="space-y-3 p-4 bg-[#f9f9f9] rounded-2xl border border-[#e2e2e2]">
              <h3 className="text-xs font-black text-[#1b1b1b]">Changer le Mot de Passe</h3>
              <div>
                <label className="block text-[11px] font-bold text-[#707882]">Nouveau Mot de Passe</label>
                <input
                  type="password"
                  value={passwordForm.newPass}
                  onChange={(e) => setPasswordForm({ ...passwordForm, newPass: e.target.value })}
                  className="w-full px-3 py-1.5 bg-white border border-[#e2e2e2] rounded-xl text-xs"
                />
              </div>

              <button
                onClick={() => {
                  setPasswordForm({ current: '', newPass: '', confirm: '' });
                  triggerToast('Mot de passe mis à jour !');
                }}
                className="bg-[#00875a] text-white font-black text-xs px-4 py-2 rounded-xl"
              >
                Mettre à Jour le Mot de Passe
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
