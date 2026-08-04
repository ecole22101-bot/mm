import React, { useState } from 'react';
import {
  QrCode,
  UserCheck,
  AlertTriangle,
  Search,
  CheckCircle2,
  ShieldCheck,
  Users,
  MapPin,
  Bell,
  Radio,
  FileText,
  Send,
  Clock,
  Activity,
  LogOut,
  Key,
  RefreshCw,
  Lock,
  Check,
  X,
  Info,
  HelpCircle,
  HeartPulse,
  Coffee,
  Compass,
  ShieldAlert,
  ChevronRight,
  Sparkles,
  Camera,
  UserX,
  Flag,
  Calendar,
  Layers,
  Award
} from 'lucide-react';
import { CheckpointRecord, ParticipantRecord } from '../offline/database';

interface VolunteerFieldViewProps {
  checkpoints: CheckpointRecord[];
  onTriggerSync: () => void;
}

export interface IncidentReport {
  id: string;
  category: 'Médical' | 'Pertes / Badges' | 'Technique Checkpoint' | 'Autre';
  severity: 'Basse' | 'Moyenne' | 'Urgente';
  title: string;
  location: string;
  description: string;
  reportedAt: string;
  status: 'Ouvert' | 'En cours' | 'Clôturé';
  photoAttached?: boolean;
}

export interface CheckInLog {
  id: string;
  participantName: string;
  idCode: string;
  type: 'Départ' | 'Passage Checkpoint' | 'Arrivée Finale';
  timestamp: string;
  status: 'Validé';
}

export const VolunteerFieldView: React.FC<VolunteerFieldViewProps> = ({
  checkpoints,
  onTriggerSync,
}) => {
  // Navigation Active Tab corresponding to UC-001 to UC-010
  const [activeTab, setActiveTab] = useState<
    | 'dashboard'
    | 'checkin'
    | 'verify'
    | 'assistance'
    | 'incidents'
    | 'notifications'
    | 'profile'
  >('dashboard');

  const [toastMsg, setToastMsg] = useState('');
  const triggerToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3500);
  };

  // UC-001: Volunteer Profile State
  const [volunteerProfile, setVolunteerProfile] = useState({
    name: 'Bamba Sow',
    phone: '+221 77 111 22 33',
    assignedCheckpointId: 3,
    assignedCheckpointTitle: 'Checkpoint 3 - Bonne santé et bien-être (SRJ)',
    sector: 'Fann Résidence (Zone 2)',
    status: 'Connecté' as 'Connecté' | 'Hors-ligne',
    scansProcessed: 320,
    roleTitle: 'Bénévole / Animateur Terrain',
  });

  const [passwordForm, setPasswordForm] = useState({ current: '', newPass: '', confirm: '' });

  // UC-002 & UC-009: Dashboard & Zone Stats
  const [zoneStats, setZoneStats] = useState({
    welcomedCount: 248,
    expectedCount: 350,
    totalScansProcessed: 480,
    activeIncidentsCount: 1,
    lastPassageTime: 'Il y a 2 min',
    attendanceRate: '70.8%',
    trafficStatus: 'Fluide & Régulier',
  });

  // Mock participants data for testing operations
  const [mockParticipants, setMockParticipants] = useState<ParticipantRecord[]>([
    {
      id: 'p1',
      fullName: 'Aïssatou Diop',
      age: 22,
      region: 'Dakar',
      youthStructure: 'Conseil Régional de la Jeunesse',
      idCode: 'ODD-2026-00842',
      xp: 1450,
      badges: ['Inscrit ODD Trek', 'Premier Checkpoint', 'Expert SRJ'],
      completedCheckpoints: [1, 2, 3],
      registeredAt: '12/11/2026 08:30',
      synced: true,
      teamName: 'Dakar Jeunes',
    },
    {
      id: 'p2',
      fullName: 'Mamadou Ndiaye',
      age: 20,
      region: 'Thiès',
      youthStructure: 'Club ODD Thiès',
      idCode: 'ODD-2026-00319',
      xp: 950,
      badges: ['Inscrit ODD Trek'],
      completedCheckpoints: [1, 2],
      registeredAt: '13/11/2026 09:15',
      synced: true,
      teamName: 'ÉcoloTrek',
    },
    {
      id: 'p3',
      fullName: 'Fatou Binetou Sall',
      age: 24,
      region: 'Saint-Louis',
      youthStructure: 'Association Jeunesse Ndar',
      idCode: 'ODD-2026-00104',
      xp: 1820,
      badges: ['Inscrit ODD Trek', 'Premier Checkpoint', 'Marathonien ODD'],
      completedCheckpoints: [1, 2, 3, 4],
      registeredAt: '10/11/2026 07:45',
      synced: true,
      teamName: 'Les Champions SR',
    },
    {
      id: 'p4',
      fullName: 'Ibrahima Sarr',
      age: 21,
      region: 'Ziguinchor',
      youthStructure: 'Mouvement Vert Ziguinchor',
      idCode: 'ODD-2026-00991',
      xp: 450,
      badges: ['Inscrit ODD Trek'],
      completedCheckpoints: [1],
      registeredAt: '14/11/2026 10:00',
      synced: false,
      teamName: 'Casamance ODD',
    },
  ]);

  // UC-003 & UC-005: Participant Search & Manual Checkpoint Validation
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedParticipantModal, setSelectedParticipantModal] = useState<ParticipantRecord | null>(null);
  const [manualOverrideNote, setManualOverrideNote] = useState('');
  const [invalidBadgeReport, setInvalidBadgeReport] = useState<string | null>(null);

  // UC-004 & UC-010: Check-in Logs (Départ, Checkpoint, Arrivée)
  const [checkInType, setCheckInType] = useState<'Départ' | 'Passage Checkpoint' | 'Arrivée Finale'>('Passage Checkpoint');
  const [checkInLogs, setCheckInLogs] = useState<CheckInLog[]>([
    { id: 'log-1', participantName: 'Aïssatou Diop', idCode: 'ODD-2026-00842', type: 'Passage Checkpoint', timestamp: '10:42:15', status: 'Validé' },
    { id: 'log-2', participantName: 'Mamadou Ndiaye', idCode: 'ODD-2026-00319', type: 'Départ', timestamp: '08:15:30', status: 'Validé' },
    { id: 'log-3', participantName: 'Fatou Binetou Sall', idCode: 'ODD-2026-00104', type: 'Arrivée Finale', timestamp: '11:05:00', status: 'Validé' },
  ]);

  // UC-006: Assistance Guidance Category
  const [assistanceCategory, setAssistanceCategory] = useState<'medical' | 'water' | 'animations' | 'faq'>('medical');

  // UC-007: Incident Reports State
  const [incidentsList, setIncidentsList] = useState<IncidentReport[]>([
    {
      id: 'inc-101',
      category: 'Médical',
      severity: 'Moyenne',
      title: 'Malaise léger suite à la chaleur',
      location: 'Checkpoint #3 (Fann Résidence)',
      description: 'Le participant s’est reposé sous la tente médicale avec prise d’eau.',
      reportedAt: '10:45',
      status: 'En cours',
      photoAttached: true,
    },
    {
      id: 'inc-102',
      category: 'Pertes / Badges',
      severity: 'Basse',
      title: 'Perte de carte badge imprimée',
      location: 'Secteur Fann Résidence',
      description: 'Recherche du code ODD-2026-00991 pour réimpression temporaire.',
      reportedAt: '09:30',
      status: 'Clôturé',
      photoAttached: false,
    },
  ]);

  const [incidentForm, setIncidentForm] = useState({
    title: '',
    category: 'Médical' as const,
    severity: 'Basse' as const,
    location: 'Checkpoint #3 - Fann Résidence',
    description: '',
    attachPhoto: false,
  });

  // UC-008: Admin Notifications & Consignes
  const [notifications, setNotifications] = useState([
    {
      id: 'notif-1',
      title: 'Alerte Chaleur - Distribution d’eau',
      message: 'Veuillez encourager tous les marcheurs à s’hydrater au Checkpoint #3.',
      type: 'Urgent',
      timestamp: '10:15',
      read: false,
    },
    {
      id: 'notif-2',
      title: 'Briefing Arrivée UCAD',
      message: 'La ligne d’arrivée ouvre à 11h30. Merci d’activer les scanners d’arrivée finale.',
      type: 'Info',
      timestamp: '09:00',
      read: true,
    },
  ]);

  // Handler UC-001: Change Password
  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!passwordForm.current || !passwordForm.newPass) return;
    if (passwordForm.newPass !== passwordForm.confirm) {
      triggerToast('Erreur : les nouveaux mots de passe ne correspondent pas.');
      return;
    }
    setPasswordForm({ current: '', newPass: '', confirm: '' });
    triggerToast('Mot de passe bénévole mis à jour avec succès !');
  };

  // Handler UC-003 & UC-004 & UC-010: Perform Check-in or Checkpoint Scan
  const handlePerformCheckIn = (participant: ParticipantRecord) => {
    const timeStr = new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const newLog: CheckInLog = {
      id: `log-${Date.now()}`,
      participantName: participant.fullName,
      idCode: participant.idCode,
      type: checkInType,
      timestamp: timeStr,
      status: 'Validé',
    };

    setCheckInLogs([newLog, ...checkInLogs]);
    setZoneStats((prev) => ({
      ...prev,
      welcomedCount: prev.welcomedCount + 1,
      totalScansProcessed: prev.totalScansProcessed + 1,
      lastPassageTime: 'À l’instant',
    }));

    triggerToast(`${checkInType} validé pour ${participant.fullName} (${participant.idCode}) à ${timeStr}`);
  };

  // Handler UC-005: Manual Checkpoint Validation with Override Note
  const handleManualValidation = (participant: ParticipantRecord) => {
    if (!manualOverrideNote.trim()) {
      triggerToast('Veuillez saisir un motif pour la validation manuelle.');
      return;
    }

    const timeStr = new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
    const newLog: CheckInLog = {
      id: `log-manual-${Date.now()}`,
      participantName: participant.fullName,
      idCode: participant.idCode,
      type: 'Passage Checkpoint',
      timestamp: `${timeStr} (Validation Manuelle: ${manualOverrideNote})`,
      status: 'Validé',
    };

    setCheckInLogs([newLog, ...checkInLogs]);
    setSelectedParticipantModal(null);
    setManualOverrideNote('');
    triggerToast(`Validation manuelle effectuée pour ${participant.fullName}`);
  };

  // Handler UC-003: Flag Invalid Badge
  const handleFlagInvalidBadge = (idCode: string) => {
    setInvalidBadgeReport(`Badge ${idCode} signalé aux organisateurs. Accès temporairement suspendu.`);
    triggerToast(`Badge ${idCode} révoqué et transmis au poste sécurité.`);
    setTimeout(() => setInvalidBadgeReport(null), 5000);
  };

  // Handler UC-007: Submit Incident
  const handleSubmitIncident = (e: React.FormEvent) => {
    e.preventDefault();
    if (!incidentForm.title || !incidentForm.description) return;

    const newInc: IncidentReport = {
      id: `inc-${Math.floor(100 + Math.random() * 900)}`,
      category: incidentForm.category,
      severity: incidentForm.severity,
      title: incidentForm.title,
      location: incidentForm.location,
      description: incidentForm.description,
      reportedAt: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
      status: 'Ouvert',
      photoAttached: incidentForm.attachPhoto,
    };

    setIncidentsList([newInc, ...incidentsList]);
    setZoneStats((prev) => ({ ...prev, activeIncidentsCount: prev.activeIncidentsCount + 1 }));
    setIncidentForm({
      title: '',
      category: 'Médical',
      severity: 'Basse',
      location: 'Checkpoint #3 - Fann Résidence',
      description: '',
      attachPhoto: false,
    });
    triggerToast('Incident transmis en direct au poste de commandement !');
  };

  // Handler UC-008: Mark Notification Read
  const handleMarkNotifRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const filteredParticipants = mockParticipants.filter(
    (p) =>
      p.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.idCode.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 space-y-6">
      {/* Volunteer Space Main Header Banner */}
      <div className="bg-gradient-to-r from-[#00875a] via-[#00704a] to-[#1b1b1b] text-white p-6 rounded-3xl shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-4 border border-[#00875a]/30">
        <div className="space-y-1">
          <div className="flex items-center space-x-2 flex-wrap gap-y-1">
            <span className="bg-[#ffba4b] text-[#1b1b1b] text-[10px] font-black px-3 py-0.5 rounded-full uppercase tracking-wider inline-flex items-center space-x-1">
              <UserCheck className="w-3.5 h-3.5 fill-current" />
              <span>UC-001 à UC-010 : Acteur Bénévole / Animateur Terrain</span>
            </span>
            <span className="bg-white/20 text-white text-[10px] font-mono px-2 py-0.5 rounded-full">
              Poste Terrain : {volunteerProfile.assignedCheckpointTitle}
            </span>
          </div>
          <h1 className="text-2xl font-black">Émargement, Contrôle & Assistance Participants</h1>
          <p className="text-xs text-gray-200">
            Accueillez les marcheurs, validez les badges QR au départ/arrivée/checkpoints, assistez et signalez les incidents.
          </p>
        </div>

        <div className="flex items-center space-x-2 shrink-0">
          <button
            onClick={onTriggerSync}
            className="bg-white text-[#00875a] hover:bg-slate-100 font-bold text-xs px-3.5 py-2 rounded-xl transition-all flex items-center space-x-1.5 shadow-sm"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Synchro Terrain</span>
          </button>
          <button
            onClick={() => setActiveTab('profile')}
            className="bg-[#006097] hover:bg-[#004e7c] text-white font-black text-xs px-3.5 py-2 rounded-xl transition-all flex items-center space-x-1.5"
          >
            <Key className="w-4 h-4" />
            <span>Profil & Mdp</span>
          </button>
        </div>
      </div>

      {/* Operational Scope Notice */}
      <div className="bg-[#e6f7f0] border border-[#00875a]/30 p-3 rounded-2xl flex items-center space-x-3 text-xs text-[#00875a]">
        <Info className="w-5 h-5 shrink-0 text-[#00875a]" />
        <p className="font-semibold text-[11px] leading-relaxed text-[#1b1b1b]">
          <strong className="font-black text-[#00875a]">Note Rôle Bénévole :</strong> Vous scannez le badge QR des participants (check-in, départ, arrivée, validation secours). Le participant scanne lui-même les QR Codes des checkpoints pour débloquer son passeport ODD.
        </p>
      </div>

      {/* Global Toast Alert */}
      {toastMsg && (
        <div className="bg-[#e6f7f0] border-2 border-[#00875a] text-[#00875a] px-4 py-3 rounded-2xl text-xs font-black text-center shadow-sm flex items-center justify-center space-x-2 animate-fade-in">
          <CheckCircle2 className="w-4 h-4" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Invalid Badge Alert */}
      {invalidBadgeReport && (
        <div className="bg-[#ffebe6] border-2 border-[#ba0030] text-[#ba0030] px-4 py-3 rounded-2xl text-xs font-black text-center shadow-sm flex items-center justify-center space-x-2 animate-fade-in">
          <AlertTriangle className="w-4 h-4" />
          <span>{invalidBadgeReport}</span>
        </div>
      )}

      {/* Volunteer Navigation Toolbar */}
      <div className="flex items-center space-x-2 border-b border-[#e2e2e2] pb-2 overflow-x-auto no-scrollbar min-w-0 max-w-full">
        <button
          onClick={() => setActiveTab('dashboard')}
          className={`shrink-0 px-3.5 py-2 rounded-2xl text-xs font-black transition-all flex items-center space-x-1.5 ${
            activeTab === 'dashboard' ? 'bg-[#00875a] text-white shadow-xs' : 'bg-white text-[#404851] border border-[#e2e2e2] hover:bg-slate-50'
          }`}
        >
          <Activity className="w-4 h-4 shrink-0" />
          <span>Tableau de Bord Zone (UC-002/009)</span>
        </button>

        <button
          onClick={() => setActiveTab('checkin')}
          className={`shrink-0 px-3.5 py-2 rounded-2xl text-xs font-black transition-all flex items-center space-x-1.5 ${
            activeTab === 'checkin' ? 'bg-[#00875a] text-white shadow-xs' : 'bg-white text-[#404851] border border-[#e2e2e2] hover:bg-slate-50'
          }`}
        >
          <Flag className="w-4 h-4 shrink-0" />
          <span>Check-in / Départ / Arrivée (UC-004/010)</span>
        </button>

        <button
          onClick={() => setActiveTab('verify')}
          className={`shrink-0 px-3.5 py-2 rounded-2xl text-xs font-black transition-all flex items-center space-x-1.5 ${
            activeTab === 'verify' ? 'bg-[#00875a] text-white shadow-xs' : 'bg-white text-[#404851] border border-[#e2e2e2] hover:bg-slate-50'
          }`}
        >
          <QrCode className="w-4 h-4 shrink-0" />
          <span>Vérifier Badge Participant (UC-003/005)</span>
        </button>

        <button
          onClick={() => setActiveTab('assistance')}
          className={`shrink-0 px-3.5 py-2 rounded-2xl text-xs font-black transition-all flex items-center space-x-1.5 ${
            activeTab === 'assistance' ? 'bg-[#00875a] text-white shadow-xs' : 'bg-white text-[#404851] border border-[#e2e2e2] hover:bg-slate-50'
          }`}
        >
          <Compass className="w-4 h-4 shrink-0" />
          <span>Assistance & Orientation (UC-006)</span>
        </button>

        <button
          onClick={() => setActiveTab('incidents')}
          className={`shrink-0 px-3.5 py-2 rounded-2xl text-xs font-black transition-all flex items-center space-x-1.5 ${
            activeTab === 'incidents' ? 'bg-[#ba0030] text-white shadow-xs' : 'bg-white text-[#ba0030] border border-[#ba0030]/30 hover:bg-red-50'
          }`}
        >
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span>Incidents ({incidentsList.filter(i => i.status !== 'Clôturé').length}) (UC-007)</span>
        </button>

        <button
          onClick={() => setActiveTab('notifications')}
          className={`shrink-0 px-3.5 py-2 rounded-2xl text-xs font-black transition-all flex items-center space-x-1.5 ${
            activeTab === 'notifications' ? 'bg-[#006097] text-white shadow-xs' : 'bg-white text-[#404851] border border-[#e2e2e2] hover:bg-slate-50'
          }`}
        >
          <Bell className="w-4 h-4 shrink-0" />
          <span>Notifs Admin ({notifications.filter(n => !n.read).length}) (UC-008)</span>
        </button>
      </div>

      {/* TAB 1: VOLUNTEER DASHBOARD & ZONE MONITORING (UC-002, UC-009) */}
      {activeTab === 'dashboard' && (
        <div className="space-y-6">
          {/* Key Metrics Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div className="bg-white p-4 rounded-2xl border border-[#e2e2e2] shadow-xs space-y-1">
              <span className="text-[10px] font-black text-[#707882] uppercase">Accueillis dans ma Zone</span>
              <p className="text-2xl font-black text-[#00875a]">{zoneStats.welcomedCount}</p>
              <span className="text-[10px] text-[#707882]">Sur {zoneStats.expectedCount} attendus ({zoneStats.attendanceRate})</span>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-[#e2e2e2] shadow-xs space-y-1">
              <span className="text-[10px] font-black text-[#707882] uppercase">Scans Réalisés</span>
              <p className="text-2xl font-black text-[#006097]">{zoneStats.totalScansProcessed}</p>
              <span className="text-[10px] text-[#00875a] font-bold">Dernier passage: {zoneStats.lastPassageTime}</span>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-[#e2e2e2] shadow-xs space-y-1">
              <span className="text-[10px] font-black text-[#707882] uppercase">Fréquentation Zone</span>
              <p className="text-lg font-black text-[#1b1b1b]">{zoneStats.trafficStatus}</p>
              <span className="text-[10px] text-[#00875a] font-bold">Fluidité OK</span>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-[#e2e2e2] shadow-xs space-y-1">
              <span className="text-[10px] font-black text-[#707882] uppercase">Incidents Zone</span>
              <p className="text-2xl font-black text-[#ba0030]">{zoneStats.activeIncidentsCount}</p>
              <span className="text-[10px] text-[#ba0030] font-bold">Signalé & Pris en charge</span>
            </div>
          </div>

          {/* Assigned Checkpoint Detail Card */}
          <div className="bg-white p-6 rounded-3xl border border-[#e2e2e2] shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-[#e2e2e2] pb-3">
              <div>
                <span className="text-[10px] font-black bg-[#e6f7f0] text-[#00875a] px-2.5 py-0.5 rounded-full uppercase">
                  Ma Zone d'Affectation Active
                </span>
                <h2 className="text-lg font-black text-[#1b1b1b] mt-1">{volunteerProfile.assignedCheckpointTitle}</h2>
                <p className="text-xs text-[#707882]">Secteur : {volunteerProfile.sector} • Statut : <strong className="text-[#00875a]">{volunteerProfile.status}</strong></p>
              </div>

              <div className="text-right">
                <span className="text-xs font-mono font-bold text-[#006097] bg-[#e6f3fa] px-3 py-1 rounded-xl block">
                  Poste #03
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-[#f9f9f9] border border-[#e2e2e2] rounded-2xl space-y-1">
                <span className="text-[#707882] font-bold block">Objectifs de la Zone :</span>
                <p className="text-[#1b1b1b] font-medium">Contrôler la présence des marcheurs, distribuer les gourdes et orienter vers l'atelier SRJ.</p>
              </div>

              <div className="p-3 bg-[#f9f9f9] border border-[#e2e2e2] rounded-2xl space-y-1">
                <span className="text-[#707882] font-bold block">Dernières Consignes Orga :</span>
                <p className="text-[#006097] font-semibold">Priorité au ravitaillement en eau et à la vérification des badges QR des équipes de Thiès.</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: CHECK-IN, DEPART & ARRIVEE (UC-004, UC-010) */}
      {activeTab === 'checkin' && (
        <div className="bg-white rounded-3xl p-6 border border-[#e2e2e2] shadow-xs space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#e2e2e2] pb-4">
            <div>
              <h2 className="text-base font-black text-[#1b1b1b] flex items-center space-x-2">
                <Flag className="w-5 h-5 text-[#00875a]" />
                <span>UC-004 & UC-010 : Enregistrer Présence, Départ ou Arrivée</span>
              </h2>
              <p className="text-xs text-[#707882]">Validez l'heure exacte et l'étape du parcours pour chaque participant.</p>
            </div>

            {/* Check-in mode selector */}
            <div className="flex items-center space-x-1 bg-[#f3f3f3] p-1 rounded-2xl border border-[#e2e2e2]">
              <button
                onClick={() => setCheckInType('Départ')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  checkInType === 'Départ' ? 'bg-[#006097] text-white' : 'text-[#404851]'
                }`}
              >
                1. Départ
              </button>
              <button
                onClick={() => setCheckInType('Passage Checkpoint')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  checkInType === 'Passage Checkpoint' ? 'bg-[#00875a] text-white' : 'text-[#404851]'
                }`}
              >
                2. Checkpoint
              </button>
              <button
                onClick={() => setCheckInType('Arrivée Finale')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  checkInType === 'Arrivée Finale' ? 'bg-[#ffba4b] text-[#1b1b1b]' : 'text-[#404851]'
                }`}
              >
                3. Arrivée Finale
              </button>
            </div>
          </div>

          {/* Quick Select Participants List to simulate Check-in */}
          <div className="space-y-3">
            <h3 className="text-xs font-black text-[#1b1b1b] uppercase tracking-wider">
              Enregistrer l'opération [{checkInType}] pour un participant :
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {mockParticipants.map((p) => (
                <div key={p.id} className="p-4 bg-[#f9f9f9] border border-[#e2e2e2] rounded-2xl flex items-center justify-between">
                  <div>
                    <h4 className="text-xs font-black text-[#1b1b1b]">{p.fullName}</h4>
                    <p className="text-[10px] font-mono text-[#006097]">{p.idCode} • {p.region}</p>
                    <span className="text-[10px] text-[#707882]">{p.youthStructure}</span>
                  </div>

                  <button
                    onClick={() => handlePerformCheckIn(p)}
                    className="bg-[#00875a] hover:bg-[#00704a] text-white font-black text-xs px-3 py-2 rounded-xl transition-all shadow-xs"
                  >
                    Valider {checkInType}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Log History */}
          <div className="pt-4 border-t border-[#e2e2e2] space-y-3">
            <h3 className="text-xs font-black text-[#1b1b1b] flex items-center space-x-2">
              <Clock className="w-4 h-4 text-[#006097]" />
              <span>Historique des Émargements Récents ({checkInLogs.length})</span>
            </h3>

            <div className="space-y-2">
              {checkInLogs.map((log) => (
                <div key={log.id} className="p-3 bg-[#f9f9f9] border border-[#e2e2e2] rounded-2xl flex items-center justify-between text-xs">
                  <div>
                    <strong className="text-[#1b1b1b] block">{log.participantName}</strong>
                    <span className="text-[10px] font-mono text-[#006097]">{log.idCode}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] font-black bg-[#e6f7f0] text-[#00875a] px-2 py-0.5 rounded-lg block">
                      {log.type} à {log.timestamp}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: VERIFY PARTICIPANT & MANUAL CHECKPOINT OVERRIDE (UC-003, UC-005) */}
      {activeTab === 'verify' && (
        <div className="bg-white rounded-3xl p-6 border border-[#e2e2e2] shadow-xs space-y-5">
          <div>
            <h2 className="text-base font-black text-[#1b1b1b] flex items-center space-x-2">
              <QrCode className="w-5 h-5 text-[#006097]" />
              <span>UC-003 & UC-005 : Contrôle Badge QR & Validation Manuelle</span>
            </h2>
            <p className="text-xs text-[#707882]">
              Vérifiez la validité d'un badge QR, contrôlez l'inscription et validez manuellement un passage en cas de problème de scan participant.
            </p>
          </div>

          {/* Camera Scanner Simulation */}
          <div className="border-2 border-dashed border-[#00875a] rounded-3xl p-6 text-center space-y-3 bg-[#f4fbf7]">
            <div className="w-14 h-14 bg-[#00875a] text-white rounded-2xl flex items-center justify-center mx-auto shadow-xs">
              <Camera className="w-7 h-7" />
            </div>
            <div>
              <h3 className="text-xs font-black text-[#1b1b1b]">Scanneur Optique de Badge Participant</h3>
              <p className="text-[11px] text-[#404851]">Pointez l'appareil photo vers le QR Code du passeport du participant.</p>
            </div>
          </div>

          {/* Search Bar */}
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3.5 top-3 text-[#707882]" />
            <input
              type="text"
              placeholder="Rechercher par nom ou code QR (ex: ODD-2026-00842)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-[#f9f9f9] border border-[#e2e2e2] rounded-2xl text-xs font-semibold focus:outline-none focus:border-[#00875a]"
            />
          </div>

          {/* Search Results / Participant list */}
          <div className="space-y-3">
            {filteredParticipants.map((p) => (
              <div key={p.id} className="p-4 bg-white border border-[#e2e2e2] rounded-2xl flex items-center justify-between">
                <div>
                  <div className="flex items-center space-x-2">
                    <h4 className="text-xs font-black text-[#1b1b1b]">{p.fullName}</h4>
                    <span className="text-[10px] font-mono font-bold text-[#006097] bg-[#e6f3fa] px-2 py-0.5 rounded-lg">
                      {p.idCode}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#707882]">{p.region} • {p.youthStructure} • {p.xp} XP</p>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setSelectedParticipantModal(p)}
                    className="bg-[#006097] text-white text-xs font-extrabold px-3 py-1.5 rounded-xl hover:bg-[#004e7c]"
                  >
                    Vérifier / Action
                  </button>
                  <button
                    onClick={() => handleFlagInvalidBadge(p.idCode)}
                    className="p-2 text-[#ba0030] hover:bg-red-50 rounded-xl"
                    title="Signaler Badge Invalide"
                  >
                    <UserX className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Participant Verification Modal */}
          {selectedParticipantModal && (
            <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
              <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 shadow-xl">
                <div className="flex items-center justify-between border-b pb-3">
                  <h3 className="text-sm font-black text-[#1b1b1b]">Contrôle Fiche Participant</h3>
                  <button onClick={() => setSelectedParticipantModal(null)}><X className="w-5 h-5 text-[#707882]" /></button>
                </div>

                <div className="space-y-3 text-xs">
                  <div className="bg-[#e6f7f0] border border-[#00875a] p-3 rounded-2xl text-[#00875a] font-bold">
                    ✅ Badge Valide & Inscription Confirmée dans la base.
                  </div>

                  <div><span className="text-[#707882]">Nom :</span> <strong>{selectedParticipantModal.fullName}</strong></div>
                  <div><span className="text-[#707882]">ID Code :</span> <strong className="font-mono text-[#006097]">{selectedParticipantModal.idCode}</strong></div>
                  <div><span className="text-[#707882]">Structure :</span> <strong>{selectedParticipantModal.youthStructure}</strong> ({selectedParticipantModal.region})</div>

                  <div className="pt-2 border-t space-y-2">
                    <label className="block text-xs font-bold text-[#1b1b1b]">
                      Motif de validation manuelle d'urgence (UC-005) :
                    </label>
                    <input
                      type="text"
                      placeholder="Ex: Reflet écran, caméra dysfonctionnelle participant..."
                      value={manualOverrideNote}
                      onChange={(e) => setManualOverrideNote(e.target.value)}
                      className="w-full px-3 py-2 bg-[#f9f9f9] border border-[#e2e2e2] rounded-xl text-xs"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-end space-x-2 pt-2">
                  <button onClick={() => setSelectedParticipantModal(null)} className="px-4 py-2 bg-slate-100 text-xs font-bold rounded-xl">Annuler</button>
                  <button
                    onClick={() => handleManualValidation(selectedParticipantModal)}
                    className="px-4 py-2 bg-[#00875a] text-white text-xs font-black rounded-xl hover:bg-[#00704a]"
                  >
                    Valider Manuellement
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 4: PARTICIPANT ASSISTANCE & ORIENTATION (UC-006) */}
      {activeTab === 'assistance' && (
        <div className="bg-white rounded-3xl p-6 border border-[#e2e2e2] shadow-xs space-y-5">
          <div>
            <h2 className="text-base font-black text-[#1b1b1b] flex items-center space-x-2">
              <Compass className="w-5 h-5 text-[#00875a]" />
              <span>UC-006 : Assistance, FAQ & Orientation des Participants</span>
            </h2>
            <p className="text-xs text-[#707882]">
              Consultez les informations utiles pour guider les participants sur le terrain.
            </p>
          </div>

          {/* Assistance Sub-categories */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <button
              onClick={() => setAssistanceCategory('medical')}
              className={`p-3 rounded-2xl border text-xs font-black flex flex-col items-center justify-center space-y-1 transition-all ${
                assistanceCategory === 'medical' ? 'bg-[#ba0030] text-white border-[#ba0030]' : 'bg-[#f9f9f9] text-[#404851] border-[#e2e2e2]'
              }`}
            >
              <HeartPulse className="w-5 h-5" />
              <span>Poste Médical</span>
            </button>

            <button
              onClick={() => setAssistanceCategory('water')}
              className={`p-3 rounded-2xl border text-xs font-black flex flex-col items-center justify-center space-y-1 transition-all ${
                assistanceCategory === 'water' ? 'bg-[#006097] text-white border-[#006097]' : 'bg-[#f9f9f9] text-[#404851] border-[#e2e2e2]'
              }`}
            >
              <Coffee className="w-5 h-5" />
              <span>Ravitaillement</span>
            </button>

            <button
              onClick={() => setAssistanceCategory('animations')}
              className={`p-3 rounded-2xl border text-xs font-black flex flex-col items-center justify-center space-y-1 transition-all ${
                assistanceCategory === 'animations' ? 'bg-[#00875a] text-white border-[#00875a]' : 'bg-[#f9f9f9] text-[#404851] border-[#e2e2e2]'
              }`}
            >
              <Sparkles className="w-5 h-5" />
              <span>Stands ODD</span>
            </button>

            <button
              onClick={() => setAssistanceCategory('faq')}
              className={`p-3 rounded-2xl border text-xs font-black flex flex-col items-center justify-center space-y-1 transition-all ${
                assistanceCategory === 'faq' ? 'bg-[#ffba4b] text-[#1b1b1b] border-[#ffba4b]' : 'bg-[#f9f9f9] text-[#404851] border-[#e2e2e2]'
              }`}
            >
              <HelpCircle className="w-5 h-5" />
              <span>Parcours & FAQ</span>
            </button>
          </div>

          {/* Category Details View */}
          <div className="p-4 bg-[#f9f9f9] border border-[#e2e2e2] rounded-2xl space-y-3 text-xs">
            {assistanceCategory === 'medical' && (
              <div className="space-y-2">
                <h3 className="font-black text-[#ba0030]">🏥 Informations Secours & Poste Médical</h3>
                <p>• <strong>Emplacement principal :</strong> Tente Croix-Rouge à 150m de la Place du Souvenir.</p>
                <p>• <strong>Véhicule d'urgence :</strong> Ambulance mobile disponible sur appel radio Bénévole.</p>
                <p>• <strong>Consignes :</strong> En cas de vertige ou déshydratation, faire asseoir à l'ombre et donner de l'eau.</p>
              </div>
            )}

            {assistanceCategory === 'water' && (
              <div className="space-y-2">
                <h3 className="font-black text-[#006097]">💧 Points de Ravitaillement</h3>
                <p>• <strong>Point d'eau #1 :</strong> Place du Souvenir (Gratuit, recharge gourdes).</p>
                <p>• <strong>Point d'eau #2 :</strong> Fann Résidence (En face de la Faculté de Médecine).</p>
                <p>• <strong>Collations :</strong> Fruits frais et barres énergétiques disponibles aux Checkpoints 2 & 4.</p>
              </div>
            )}

            {assistanceCategory === 'animations' && (
              <div className="space-y-2">
                <h3 className="font-black text-[#00875a]">🎯 Village ODD & Animations Jeunesse</h3>
                <p>• <strong>Stand Santé Rapprochée (SRJ) :</strong> Consultation et quiz interactif ODD 3.</p>
                <p>• <strong>Atelier Climat & Environnement :</strong> Tri des déchets plastiques et sensibilisation ODD 13.</p>
                <p>• <strong>Espace Digital :</strong> Support technique pour l'application et enregistrement des équipes.</p>
              </div>
            )}

            {assistanceCategory === 'faq' && (
              <div className="space-y-2">
                <h3 className="font-black text-[#1b1b1b]">🗺️ Itinéraire & Réponses Fréquentes</h3>
                <p>• <strong>Distance totale :</strong> 8.5 km (Corniche Ouest Dakar → UCAD → Place Souvenir).</p>
                <p>• <strong>Problème de scan participant ?</strong> Recommandez d'augmenter la luminosité du smartphone ou d'utiliser le code sous forme de texte ID Code.</p>
                <p>• <strong>Obtention du Diplôme Finisher :</strong> Après avoir scanné l'ensemble des checkpoints et le point d'arrivée finale.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 5: INCIDENT REPORTING & TRACKING (UC-007) */}
      {activeTab === 'incidents' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Incident Declaration Form */}
          <form onSubmit={handleSubmitIncident} className="bg-white rounded-3xl p-6 border border-[#e2e2e2] shadow-xs space-y-4">
            <h2 className="text-base font-black text-[#ba0030] flex items-center space-x-2">
              <AlertTriangle className="w-5 h-5 text-[#ba0030]" />
              <span>UC-007 : Déclarer un Incident Terrain</span>
            </h2>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block font-bold mb-1">Titre du Signalement</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Chute participant, carte badge égarée..."
                  value={incidentForm.title}
                  onChange={(e) => setIncidentForm({ ...incidentForm, title: e.target.value })}
                  className="w-full px-3 py-2 bg-[#f9f9f9] border border-[#e2e2e2] rounded-xl"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-bold mb-1">Catégorie</label>
                  <select
                    value={incidentForm.category}
                    onChange={(e) => setIncidentForm({ ...incidentForm, category: e.target.value as any })}
                    className="w-full px-3 py-2 bg-[#f9f9f9] border border-[#e2e2e2] rounded-xl font-bold"
                  >
                    <option value="Médical">Médical</option>
                    <option value="Pertes / Badges">Pertes / Badges</option>
                    <option value="Technique Checkpoint">Technique Checkpoint</option>
                    <option value="Autre">Autre</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold mb-1">Gravité</label>
                  <select
                    value={incidentForm.severity}
                    onChange={(e) => setIncidentForm({ ...incidentForm, severity: e.target.value as any })}
                    className="w-full px-3 py-2 bg-[#f9f9f9] border border-[#e2e2e2] rounded-xl font-bold text-[#ba0030]"
                  >
                    <option value="Basse">Basse</option>
                    <option value="Moyenne">Moyenne</option>
                    <option value="Urgente">Urgente</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold mb-1">Localisation Exacte</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Checkpoint #3 (Fann) - Tente d'émargement"
                  value={incidentForm.location}
                  onChange={(e) => setIncidentForm({ ...incidentForm, location: e.target.value })}
                  className="w-full px-3 py-2 bg-[#f9f9f9] border border-[#e2e2e2] rounded-xl"
                />
              </div>

              <div>
                <label className="block font-bold mb-1">Description Détaillée</label>
                <textarea
                  rows={3}
                  required
                  placeholder="Précisez le problème et les mesures d'urgence appliquées..."
                  value={incidentForm.description}
                  onChange={(e) => setIncidentForm({ ...incidentForm, description: e.target.value })}
                  className="w-full px-3 py-2 bg-[#f9f9f9] border border-[#e2e2e2] rounded-xl"
                />
              </div>

              <div className="flex items-center space-x-2 pt-1">
                <input
                  type="checkbox"
                  id="attachPhoto"
                  checked={incidentForm.attachPhoto}
                  onChange={(e) => setIncidentForm({ ...incidentForm, attachPhoto: e.target.checked })}
                  className="rounded text-[#00875a]"
                />
                <label htmlFor="attachPhoto" className="text-xs font-semibold text-[#404851]">
                  Joindre une photo justificative (simulée)
                </label>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-[#ba0030] hover:bg-[#900025] text-white font-black py-2.5 rounded-xl text-xs flex items-center justify-center space-x-1.5 shadow-xs"
            >
              <Send className="w-4 h-4" />
              <span>Transmettre l'Alerte Urgence</span>
            </button>
          </form>

          {/* Incidents Tracking List */}
          <div className="bg-white rounded-3xl p-6 border border-[#e2e2e2] shadow-xs space-y-4">
            <h2 className="text-base font-black text-[#1b1b1b]">Suivi des Incidents Signalés</h2>

            <div className="space-y-3">
              {incidentsList.map((inc) => (
                <div key={inc.id} className="p-4 bg-[#f9f9f9] border border-[#e2e2e2] rounded-2xl space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-mono font-bold text-[#ba0030]">{inc.id}</span>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
                      inc.status === 'Ouvert' ? 'bg-[#ffebe6] text-[#ba0030]' : 'bg-[#e6f7f0] text-[#00875a]'
                    }`}>
                      {inc.status}
                    </span>
                  </div>

                  <h3 className="font-black text-[#1b1b1b]">{inc.title}</h3>
                  <p className="text-[#707882]">{inc.description}</p>
                  <p className="text-[10px] text-[#404851]">Lieu : {inc.location} • {inc.reportedAt}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 6: ADMIN NOTIFICATIONS & CONSIGNES (UC-008) */}
      {activeTab === 'notifications' && (
        <div className="bg-white rounded-3xl p-6 border border-[#e2e2e2] shadow-xs space-y-4">
          <div>
            <h2 className="text-base font-black text-[#1b1b1b] flex items-center space-x-2">
              <Bell className="w-5 h-5 text-[#006097]" />
              <span>UC-008 : Consignes & Notifications de l'Administration</span>
            </h2>
            <p className="text-xs text-[#707882]">Recevez en direct les messages urgents et consignes des organisateurs.</p>
          </div>

          <div className="space-y-3">
            {notifications.map((n) => (
              <div
                key={n.id}
                className={`p-4 rounded-2xl border transition-all ${
                  n.read ? 'bg-white border-[#e2e2e2]' : 'bg-[#e6f3fa] border-[#006097]/40 shadow-xs'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black ${
                    n.type === 'Urgent' ? 'bg-[#ffebe6] text-[#ba0030]' : 'bg-[#e6f3fa] text-[#006097]'
                  }`}>
                    {n.type}
                  </span>
                  <span className="text-[10px] text-[#707882]">{n.timestamp}</span>
                </div>

                <h3 className="text-xs font-black text-[#1b1b1b] mt-2">{n.title}</h3>
                <p className="text-xs text-[#404851] mt-1">{n.message}</p>

                {!n.read && (
                  <button
                    onClick={() => handleMarkNotifRead(n.id)}
                    className="mt-3 text-[10px] font-black text-[#006097] hover:underline flex items-center space-x-1"
                  >
                    <Check className="w-3 h-3" />
                    <span>Marquer comme lu</span>
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 7: VOLUNTEER PROFILE & PASSWORD CHANGE (UC-001) */}
      {activeTab === 'profile' && (
        <div className="bg-white rounded-3xl p-6 border border-[#e2e2e2] shadow-xs space-y-6">
          <div className="flex items-center space-x-4 border-b border-[#e2e2e2] pb-4">
            <div className="w-14 h-14 rounded-2xl bg-[#00875a] text-white font-black text-xl flex items-center justify-center shadow-xs">
              {volunteerProfile.name.charAt(0)}
            </div>
            <div>
              <h2 className="text-base font-black text-[#1b1b1b]">{volunteerProfile.name}</h2>
              <p className="text-xs text-[#00875a] font-bold">{volunteerProfile.roleTitle}</p>
              <p className="text-xs text-[#707882]">{volunteerProfile.phone} • Affectation : {volunteerProfile.assignedCheckpointTitle}</p>
            </div>
          </div>

          {/* Change Password Form */}
          <form onSubmit={handleChangePassword} className="space-y-4 max-w-md">
            <h3 className="text-xs font-black text-[#1b1b1b] uppercase tracking-wider flex items-center space-x-1.5">
              <Lock className="w-4 h-4 text-[#006097]" />
              <span>Modifier son mot de passe (UC-001)</span>
            </h3>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block font-bold mb-1">Mot de passe actuel</label>
                <input
                  type="password"
                  required
                  value={passwordForm.current}
                  onChange={(e) => setPasswordForm({ ...passwordForm, current: e.target.value })}
                  className="w-full px-3 py-2 bg-[#f9f9f9] border border-[#e2e2e2] rounded-xl"
                />
              </div>

              <div>
                <label className="block font-bold mb-1">Nouveau mot de passe</label>
                <input
                  type="password"
                  required
                  value={passwordForm.newPass}
                  onChange={(e) => setPasswordForm({ ...passwordForm, newPass: e.target.value })}
                  className="w-full px-3 py-2 bg-[#f9f9f9] border border-[#e2e2e2] rounded-xl"
                />
              </div>

              <div>
                <label className="block font-bold mb-1">Confirmer le nouveau mot de passe</label>
                <input
                  type="password"
                  required
                  value={passwordForm.confirm}
                  onChange={(e) => setPasswordForm({ ...passwordForm, confirm: e.target.value })}
                  className="w-full px-3 py-2 bg-[#f9f9f9] border border-[#e2e2e2] rounded-xl"
                />
              </div>
            </div>

            <button
              type="submit"
              className="bg-[#006097] text-white font-black text-xs px-4 py-2 rounded-xl hover:bg-[#004e7c]"
            >
              Enregistrer Nouveau Mot de Passe
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
