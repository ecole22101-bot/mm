import React, { useState } from 'react';
import {
  ShieldAlert, Settings, Users, Database, Server, RefreshCw, Key, Globe,
  FileText, Activity, Save, HardDrive, Download, Upload, CheckCircle2,
  Plus, Edit, Trash2, QrCode, Award, Bell, BarChart3, Lock, Unlock,
  Printer, FileSpreadsheet, Send, Radio, Image as ImageIcon, Video, FileUp,
  Sparkles, Check, X, Search, Shield, Zap, Eye, Calendar, MapPin, Layers
} from 'lucide-react';

// Types for Super Admin Domain Model
export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: string;
  status: 'Actif' | 'Suspendu';
  lastLogin: string;
}

export interface RolePermission {
  id: string;
  name: string;
  description: string;
  permissions: string[];
}

export interface CheckpointConfig {
  id: number;
  oddNumber: number;
  title: string;
  location: string;
  order: number;
  isActive: boolean;
  qrCodeToken: string;
  contentCount: number;
}

export interface EducationalContent {
  id: string;
  checkpointId: number;
  type: 'fiche' | 'video' | 'image' | 'pdf';
  title: string;
  url: string;
  description: string;
}

export interface QuizQuestionConfig {
  id: string;
  checkpointId: number;
  question: string;
  options: string[];
  correctAnswer: number;
  points: number;
}

export interface DigitalBadgeConfig {
  id: string;
  name: string;
  description: string;
  criteria: string;
  icon: string;
  color: string;
}

export interface BroadcastNotification {
  id: string;
  title: string;
  message: string;
  targetRole: 'all' | 'participants' | 'volunteers' | 'admins';
  sentAt: string;
  status: 'Envoyé' | 'Programmé';
}

export const SuperAdminView: React.FC = () => {
  // Main Category Tab Selection
  const [activeMainTab, setActiveMainTab] = useState<
    'dashboard' | 'event' | 'admins_roles' | 'checkpoints_qr' | 'quiz_contents' | 'badges_notifs' | 'system_logs'
  >('dashboard');

  const [toastMsg, setToastMsg] = useState('');

  const triggerToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3500);
  };

  // UC-004 & UC-013: Event & Platform Config State
  const [eventConfig, setEventConfig] = useState({
    name: "Trek National ODD & Jeunesse Dakar 2026",
    description: "Randonnée citoyenne et technologique de sensibilisation aux 17 Objectifs de Développement Durable.",
    startDate: "2026-11-15",
    startTime: "08:00",
    location: "Dakar (Place du Souvenir -> Almadies)",
    status: "Ouvert",
    logoUrl: "https://images.unsplash.com/photo-1541872703-74c5e44368f9?w=150",
    bannerUrl: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800",
    language: "Français (SN)",
    timezone: "UTC+00:00 (Dakar)",
    pwaOfflineMode: true,
    autoSyncIntervalSec: 30,
    smsOtpGateway: "Orange Sénégal API (Active)",
  });

  // UC-002 & UC-003: Admins & Roles State
  const [adminsList, setAdminsList] = useState<AdminUser[]>([
    { id: 'adm-1', name: 'Ousmane Diagne', email: 'o.diagne@unfpa.org', role: 'Administrateur Événement', status: 'Actif', lastLogin: 'Aujourd’hui 11:45' },
    { id: 'adm-2', name: 'Awa Seck', email: 'a.seck@min-jeunesse.sn', role: 'Administrateur Événement', status: 'Actif', lastLogin: 'Hier 16:20' },
    { id: 'adm-3', name: 'Cheikh Ndiaye', email: 'c.ndiaye@ecotrek.sn', role: 'Super Administrateur', status: 'Actif', lastLogin: 'En ligne' },
    { id: 'adm-4', name: 'Fatou Sow', email: 'f.sow@unfpa.org', role: 'Gestionnaire Contenu', status: 'Suspendu', lastLogin: '01/08/2026' },
  ]);

  const [rolesList, setRolesList] = useState<RolePermission[]>([
    { id: 'r1', name: 'Super Administrateur', description: 'Accès total système et configuration', permissions: ['ALL_PERMISSIONS'] },
    { id: 'r2', name: 'Administrateur Événement', description: 'Gestion des inscriptions et stats terrain', permissions: ['VIEW_STATS', 'MANAGE_VOLUNTEERS', 'EXPORT_DATA'] },
    { id: 'r3', name: 'Bénévole Terrain', description: 'Émargement des badges et signalement incidents', permissions: ['SCAN_BADGES', 'CHECKIN_USERS'] },
    { id: 'r4', name: 'Participant', description: 'Accès au passeport et validation des quiz', permissions: ['PLAY_QUIZ', 'VIEW_PASSPORT'] },
  ]);

  // Modals for Admins
  const [showAdminModal, setShowAdminModal] = useState(false);
  const [newAdminForm, setNewAdminForm] = useState({ name: '', email: '', role: 'Administrateur Événement' });

  // UC-005 & UC-006: Checkpoints & QR Codes State
  const [checkpointsList, setCheckpointsList] = useState<CheckpointConfig[]>([
    { id: 1, oddNumber: 1, title: 'Pas de pauvreté', location: 'Place du Souvenir Africain', order: 1, isActive: true, qrCodeToken: 'ODD1-DKR-88321', contentCount: 3 },
    { id: 2, oddNumber: 2, title: 'Faim « Zéro »', location: 'Corniche Ouest Dakar', order: 2, isActive: true, qrCodeToken: 'ODD2-DKR-94210', contentCount: 2 },
    { id: 3, oddNumber: 3, title: 'Bonne santé et bien-être', location: 'Fann Résidence', order: 3, isActive: true, qrCodeToken: 'ODD3-DKR-10492', contentCount: 4 },
    { id: 4, oddNumber: 4, title: 'Éducation de qualité', location: 'UCAD Université', order: 4, isActive: true, qrCodeToken: 'ODD4-DKR-55912', contentCount: 5 },
    { id: 5, oddNumber: 5, title: 'Égalité entre les sexes', location: 'Mermoz Jeunesse', order: 5, isActive: true, qrCodeToken: 'ODD5-DKR-77312', contentCount: 3 },
  ]);

  const [showCpModal, setShowCpModal] = useState(false);
  const [cpForm, setCpForm] = useState({ oddNumber: 6, title: '', location: '' });

  // UC-007 & UC-008: Pedagogical Contents & Quizzes
  const [contentsList, setContentsList] = useState<EducationalContent[]>([
    { id: 'c1', checkpointId: 1, type: 'fiche', title: 'Fiche Synthèse ODD 1 Sénégal', url: 'https://unfpa.org/odd1.pdf', description: 'Vue d’ensemble des initiatives contre la pauvreté des jeunes.' },
    { id: 'c2', checkpointId: 3, type: 'video', title: 'Vidéo : Santé Sexuelle et Reproductive', url: 'https://youtube.com/watch?v=demo', description: 'Guide vidéo sur la prévention et le bien-être.' },
    { id: 'c3', checkpointId: 5, type: 'pdf', title: 'Guide d’Autonomisation des Filles', url: 'https://unfpa.org/guide_genre.pdf', description: 'Document de référence UNFPA.' },
  ]);

  const [quizzesList, setQuizzesList] = useState<QuizQuestionConfig[]>([
    { id: 'q1', checkpointId: 1, question: 'Quel est l’objectif principal de l’ODD 1 ?', options: ['Éradiquer la pauvreté sous toutes ses formes', 'Promouvoir la santé', 'Construire des routes'], correctAnswer: 0, points: 100 },
    { id: 'q2', checkpointId: 3, question: 'Quel droit est essentiel pour la santé des jeunes ?', options: ['Accès aux soins et à l’information', 'Droit de voyager sans passeport', 'Accès gratuit aux consoles'], correctAnswer: 0, points: 100 },
    { id: 'q3', checkpointId: 5, question: 'Que vise l’ODD 5 ?', options: ['Égalité des sexes et autonomisation', 'Protection des océans', 'Énergies renouvelables'], correctAnswer: 0, points: 100 },
  ]);

  // UC-009: Digital Badges
  const [badgesList, setBadgesList] = useState<DigitalBadgeConfig[]>([
    { id: 'b1', name: 'Explorateur ODD Dakar', description: 'Validé 5 checkpoints sur le parcours.', criteria: '5 checkpoints scannés', icon: '🏆', color: '#006097' },
    { id: 'b2', name: 'Champion Égalité Genre', description: 'Obtenu 100% au quiz ODD 5.', criteria: 'Score 100% Quiz ODD 5', icon: '🌟', color: '#00875a' },
    { id: 'b3', name: 'Ambassadeur Climat', description: 'Terminé la totalité du trek 17 ODD.', criteria: '17 checkpoints complétés', icon: '🌍', color: '#ffba4b' },
  ]);

  // UC-011: Broadcast Notifications
  const [notificationsList, setNotificationsList] = useState<BroadcastNotification[]>([
    { id: 'n1', title: 'Départ Imminent Trek ODD', message: 'Rendez-vous à 08h00 à la Place du Souvenir !', targetRole: 'all', sentAt: 'Aujourd’hui 07:30', status: 'Envoyé' },
    { id: 'n2', title: 'Point de Ravitaillement UCAD', message: 'Des bouteilles d’eau et collations vous attendent au Checkpoint #4.', targetRole: 'participants', sentAt: 'Aujourd’hui 10:15', status: 'Envoyé' },
  ]);
  const [notifForm, setNotifForm] = useState({ title: '', message: '', targetRole: 'all' as const });

  // UC-012: System Logs
  const systemLogs = [
    { id: 'l1', time: '12:45:10', type: 'AUTH', text: 'Connexion Super Administrateur réussie (Cheikh Ndiaye)' },
    { id: 'l2', time: '12:32:05', type: 'CONFIG', text: 'Mise à jour des paramètres PWA et synchronisation hors-ligne' },
    { id: 'l3', time: '11:50:00', type: 'SYNC', text: 'Rapprochement Dexie DB : 1,420 badges participants synchronisés' },
    { id: 'l4', time: '10:15:22', type: 'NOTIF', text: 'Notification push envoyée à 1,850 participants actifs' },
    { id: 'l5', time: '09:00:00', type: 'SYS', text: 'Sauvegarde automatique système réalisée (backup_2026_08_04.json)' },
  ];

  // Global Statistics (UC-010)
  const statsSummary = {
    totalInscriptions: 2480,
    activeParticipants: 1850,
    totalScans: 8940,
    quizzesCompleted: 6120,
    badgesDelivered: 1420,
    regionStats: [
      { region: 'Dakar Ville', count: 1120 },
      { region: 'Pikine & Guédiawaye', count: 680 },
      { region: 'Rufisque', count: 420 },
      { region: 'Régions Extérieures', count: 260 },
    ],
    genderStats: { female: 54, male: 46 },
  };

  // Handlers for Admin Management
  const handleToggleAdminStatus = (id: string) => {
    setAdminsList((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status: a.status === 'Actif' ? 'Suspendu' : 'Actif' } : a))
    );
    triggerToast('Statut administrateur mis à jour !');
  };

  const handleDeleteAdmin = (id: string) => {
    setAdminsList((prev) => prev.filter((a) => a.id !== id));
    triggerToast('Administrateur supprimé.');
  };

  const handleCreateAdmin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAdminForm.name || !newAdminForm.email) return;
    const newAdm: AdminUser = {
      id: `adm-${Date.now()}`,
      name: newAdminForm.name,
      email: newAdminForm.email,
      role: newAdminForm.role,
      status: 'Actif',
      lastLogin: 'Jamais',
    };
    setAdminsList([...adminsList, newAdm]);
    setNewAdminForm({ name: '', email: '', role: 'Administrateur Événement' });
    setShowAdminModal(false);
    triggerToast(`Compte Administrateur ${newAdm.name} créé avec succès !`);
  };

  // Handlers for Checkpoint
  const handleAddCheckpoint = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cpForm.title || !cpForm.location) return;
    const newCp: CheckpointConfig = {
      id: Date.now(),
      oddNumber: cpForm.oddNumber,
      title: cpForm.title,
      location: cpForm.location,
      order: checkpointsList.length + 1,
      isActive: true,
      qrCodeToken: `ODD${cpForm.oddNumber}-DKR-${Math.floor(10000 + Math.random() * 90000)}`,
      contentCount: 0,
    };
    setCheckpointsList([...checkpointsList, newCp]);
    setCpForm({ oddNumber: checkpointsList.length + 2, title: '', location: '' });
    setShowCpModal(false);
    triggerToast(`Checkpoint ODD ${newCp.oddNumber} créé avec QR Code Token !`);
  };

  const handleToggleCpActive = (id: number) => {
    setCheckpointsList((prev) =>
      prev.map((c) => (c.id === id ? { ...c, isActive: !c.isActive } : c))
    );
    triggerToast('Statut du checkpoint mis à jour.');
  };

  // Handler for Notification
  const handleSendNotification = (e: React.FormEvent) => {
    e.preventDefault();
    if (!notifForm.title || !notifForm.message) return;
    const newNf: BroadcastNotification = {
      id: `n-${Date.now()}`,
      title: notifForm.title,
      message: notifForm.message,
      targetRole: notifForm.targetRole,
      sentAt: 'À l’instant',
      status: 'Envoyé',
    };
    setNotificationsList([newNf, ...notificationsList]);
    setNotifForm({ title: '', message: '', targetRole: 'all' });
    triggerToast('Notification push transmise avec succès !');
  };

  // Data Export Handler (UC-015)
  const handleExportData = (format: 'json' | 'csv' | 'excel' | 'pdf') => {
    const dataStr = JSON.stringify({ eventConfig, adminsList, checkpointsList, statsSummary }, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `UNFPA_Trek_ODD_Export_${format.toUpperCase()}_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    triggerToast(`Rapport exporté au format ${format.toUpperCase()} !`);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 space-y-6">
      {/* Super Admin Banner */}
      <div className="bg-gradient-to-r from-[#1b1b1b] via-[#004e7c] to-[#006097] text-white p-6 rounded-3xl shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-4 border border-[#006097]/30">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <span className="bg-[#ffba4b] text-[#1b1b1b] text-[10px] font-black px-3 py-0.5 rounded-full uppercase tracking-wider inline-flex items-center space-x-1">
              <Zap className="w-3 h-3 fill-current" />
              <span>Super Administrateur Plateforme (UC-001 à UC-015)</span>
            </span>
            <span className="bg-white/20 text-white text-[10px] font-mono px-2 py-0.5 rounded-full">
              PWA v2.4 (Offline Ready)
            </span>
          </div>
          <h1 className="text-2xl font-black">Gouvernance, Configuration & Administration System</h1>
          <p className="text-xs text-gray-200">
            Espace strictement réservé au pilotage technique, à l’administration des rôles et à la supervision globale.
          </p>
        </div>

        <div className="flex items-center space-x-2 shrink-0">
          <button
            onClick={() => handleExportData('json')}
            className="bg-white text-[#006097] hover:bg-slate-100 font-extrabold text-xs px-3.5 py-2 rounded-xl transition-all flex items-center space-x-1.5 shadow-sm"
          >
            <Download className="w-4 h-4" />
            <span>Export Données</span>
          </button>
        </div>
      </div>

      {/* Global Toast Alert */}
      {toastMsg && (
        <div className="bg-[#e6f7f0] border-2 border-[#00875a] text-[#00875a] px-4 py-3 rounded-2xl text-xs font-black text-center shadow-sm flex items-center justify-center space-x-2 animate-fade-in">
          <CheckCircle2 className="w-4 h-4" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Main Navigation Tabs */}
      <div className="flex items-center space-x-2 border-b border-[#e2e2e2] pb-2 overflow-x-auto no-scrollbar min-w-0 max-w-full">
        <button
          onClick={() => setActiveMainTab('dashboard')}
          className={`shrink-0 px-3.5 py-2 rounded-2xl text-xs font-black transition-all flex items-center space-x-1.5 ${
            activeMainTab === 'dashboard'
              ? 'bg-[#1b1b1b] text-white shadow-xs'
              : 'bg-white text-[#404851] border border-[#e2e2e2] hover:bg-slate-50'
          }`}
        >
          <BarChart3 className="w-4 h-4 shrink-0" />
          <span>Supervision & Stats (UC-010)</span>
        </button>

        <button
          onClick={() => setActiveMainTab('event')}
          className={`shrink-0 px-3.5 py-2 rounded-2xl text-xs font-black transition-all flex items-center space-x-1.5 ${
            activeMainTab === 'event'
              ? 'bg-[#1b1b1b] text-white shadow-xs'
              : 'bg-white text-[#404851] border border-[#e2e2e2] hover:bg-slate-50'
          }`}
        >
          <Settings className="w-4 h-4 shrink-0" />
          <span>Événement & PWA (UC-004/013)</span>
        </button>

        <button
          onClick={() => setActiveMainTab('admins_roles')}
          className={`shrink-0 px-3.5 py-2 rounded-2xl text-xs font-black transition-all flex items-center space-x-1.5 ${
            activeMainTab === 'admins_roles'
              ? 'bg-[#1b1b1b] text-white shadow-xs'
              : 'bg-white text-[#404851] border border-[#e2e2e2] hover:bg-slate-50'
          }`}
        >
          <Users className="w-4 h-4 shrink-0" />
          <span>Admins & Rôles (UC-002/003)</span>
        </button>

        <button
          onClick={() => setActiveMainTab('checkpoints_qr')}
          className={`shrink-0 px-3.5 py-2 rounded-2xl text-xs font-black transition-all flex items-center space-x-1.5 ${
            activeMainTab === 'checkpoints_qr'
              ? 'bg-[#1b1b1b] text-white shadow-xs'
              : 'bg-white text-[#404851] border border-[#e2e2e2] hover:bg-slate-50'
          }`}
        >
          <QrCode className="w-4 h-4 shrink-0" />
          <span>Checkpoints & QR (UC-005/006)</span>
        </button>

        <button
          onClick={() => setActiveMainTab('quiz_contents')}
          className={`shrink-0 px-3.5 py-2 rounded-2xl text-xs font-black transition-all flex items-center space-x-1.5 ${
            activeMainTab === 'quiz_contents'
              ? 'bg-[#1b1b1b] text-white shadow-xs'
              : 'bg-white text-[#404851] border border-[#e2e2e2] hover:bg-slate-50'
          }`}
        >
          <FileText className="w-4 h-4 shrink-0" />
          <span>Contenus & Quiz (UC-007/008)</span>
        </button>

        <button
          onClick={() => setActiveMainTab('badges_notifs')}
          className={`shrink-0 px-3.5 py-2 rounded-2xl text-xs font-black transition-all flex items-center space-x-1.5 ${
            activeMainTab === 'badges_notifs'
              ? 'bg-[#1b1b1b] text-white shadow-xs'
              : 'bg-white text-[#404851] border border-[#e2e2e2] hover:bg-slate-50'
          }`}
        >
          <Bell className="w-4 h-4 shrink-0" />
          <span>Badges & Notifs (UC-009/011)</span>
        </button>

        <button
          onClick={() => setActiveMainTab('system_logs')}
          className={`shrink-0 px-3.5 py-2 rounded-2xl text-xs font-black transition-all flex items-center space-x-1.5 ${
            activeMainTab === 'system_logs'
              ? 'bg-[#1b1b1b] text-white shadow-xs'
              : 'bg-white text-[#404851] border border-[#e2e2e2] hover:bg-slate-50'
          }`}
        >
          <Activity className="w-4 h-4 shrink-0" />
          <span>Logs & Backup (UC-012/014/015)</span>
        </button>
      </div>

      {/* TAB 1: GLOBAL DASHBOARD & STATS (UC-010) */}
      {activeMainTab === 'dashboard' && (
        <div className="space-y-6">
          {/* Key Metrics Grid */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            <div className="bg-white p-4 rounded-2xl border border-[#e2e2e2] shadow-xs space-y-1">
              <span className="text-[10px] font-black text-[#707882] uppercase">Inscriptions Totales</span>
              <p className="text-xl font-black text-[#1b1b1b]">{statsSummary.totalInscriptions.toLocaleString('fr-FR')}</p>
              <span className="text-[10px] text-[#00875a] font-bold">100% Validées</span>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-[#e2e2e2] shadow-xs space-y-1">
              <span className="text-[10px] font-black text-[#707882] uppercase">Participants Actifs</span>
              <p className="text-xl font-black text-[#006097]">{statsSummary.activeParticipants.toLocaleString('fr-FR')}</p>
              <span className="text-[10px] text-[#006097] font-bold">Sur le terrain</span>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-[#e2e2e2] shadow-xs space-y-1">
              <span className="text-[10px] font-black text-[#707882] uppercase">Scans QR Enregistrés</span>
              <p className="text-xl font-black text-[#ffba4b]">{statsSummary.totalScans.toLocaleString('fr-FR')}</p>
              <span className="text-[10px] text-[#404851] font-bold">Aux checkpoints</span>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-[#e2e2e2] shadow-xs space-y-1">
              <span className="text-[10px] font-black text-[#707882] uppercase">Quiz ODD Réalisés</span>
              <p className="text-xl font-black text-[#00875a]">{statsSummary.quizzesCompleted.toLocaleString('fr-FR')}</p>
              <span className="text-[10px] text-[#00875a] font-bold">Taux réussite 88%</span>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-[#e2e2e2] shadow-xs space-y-1 col-span-2 md:col-span-1">
              <span className="text-[10px] font-black text-[#707882] uppercase">Badges Délivrés</span>
              <p className="text-xl font-black text-purple-600">{statsSummary.badgesDelivered.toLocaleString('fr-FR')}</p>
              <span className="text-[10px] text-purple-600 font-bold">Passeports actifs</span>
            </div>
          </div>

          {/* Regional & Demographics Analysis */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white rounded-3xl p-5 border border-[#e2e2e2] shadow-xs space-y-3">
              <h3 className="text-sm font-black text-[#1b1b1b] flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-[#006097]" />
                <span>Répartition des Inscriptions par Région</span>
              </h3>
              <div className="space-y-2.5">
                {statsSummary.regionStats.map((r, i) => (
                  <div key={i} className="space-y-1">
                    <div className="flex justify-between text-xs font-bold text-[#1b1b1b]">
                      <span>{r.region}</span>
                      <span>{r.count} participants</span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#006097]"
                        style={{ width: `${(r.count / statsSummary.totalInscriptions) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-3xl p-5 border border-[#e2e2e2] shadow-xs space-y-3">
              <h3 className="text-sm font-black text-[#1b1b1b] flex items-center space-x-2">
                <Users className="w-4 h-4 text-[#00875a]" />
                <span>Statistiques Démographiques & Parité</span>
              </h3>

              <div className="p-4 bg-[#f9f9f9] rounded-2xl border border-[#e2e2e2] space-y-3">
                <div className="flex justify-between items-center text-xs font-bold">
                  <span className="text-[#00875a]">Jeunes Femmes / Filles (54%)</span>
                  <span className="text-[#006097]">Jeunes Hommes (46%)</span>
                </div>
                <div className="w-full h-4 bg-slate-200 rounded-full flex overflow-hidden">
                  <div className="h-full bg-[#00875a]" style={{ width: '54%' }} />
                  <div className="h-full bg-[#006097]" style={{ width: '46%' }} />
                </div>
                <p className="text-[11px] text-[#707882] text-center">
                  Conforme à l’objectif de parité UNFPA Sénégal (Objectif ODD 5 atteint)
                </p>
              </div>

              {/* Data Export Quick Action (UC-015) */}
              <div className="pt-2 flex items-center justify-between bg-slate-50 p-3 rounded-2xl border border-[#e2e2e2]">
                <span className="text-xs font-extrabold text-[#1b1b1b]">Exporter Rapport complet</span>
                <div className="flex space-x-1">
                  <button onClick={() => handleExportData('pdf')} className="px-2.5 py-1 bg-white border border-[#e2e2e2] rounded-lg text-[10px] font-black hover:bg-slate-100">PDF</button>
                  <button onClick={() => handleExportData('excel')} className="px-2.5 py-1 bg-white border border-[#e2e2e2] rounded-lg text-[10px] font-black hover:bg-slate-100">Excel</button>
                  <button onClick={() => handleExportData('csv')} className="px-2.5 py-1 bg-white border border-[#e2e2e2] rounded-lg text-[10px] font-black hover:bg-slate-100">CSV</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: EVENT CONFIG (UC-004) & PLATFORM PARAMS (UC-013) */}
      {activeMainTab === 'event' && (
        <div className="space-y-6">
          {/* UC-004: Event Configuration */}
          <div className="bg-white rounded-3xl p-6 border border-[#e2e2e2] shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-black text-[#1b1b1b] flex items-center space-x-2">
                <Calendar className="w-5 h-5 text-[#006097]" />
                <span>UC-004 : Configuration Générale de l’Événement</span>
              </h2>
              <span className="bg-[#e6f7f0] text-[#00875a] font-black text-xs px-3 py-1 rounded-full">
                Statut Actuel : {eventConfig.status}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#1b1b1b] mb-1">Nom Officiel de l’Événement</label>
                <input
                  type="text"
                  value={eventConfig.name}
                  onChange={(e) => setEventConfig({ ...eventConfig, name: e.target.value })}
                  className="w-full px-3 py-2 bg-[#f9f9f9] border border-[#e2e2e2] rounded-xl text-xs font-semibold focus:outline-none focus:border-[#006097]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1b1b1b] mb-1">Lieu & Itinéraire</label>
                <input
                  type="text"
                  value={eventConfig.location}
                  onChange={(e) => setEventConfig({ ...eventConfig, location: e.target.value })}
                  className="w-full px-3 py-2 bg-[#f9f9f9] border border-[#e2e2e2] rounded-xl text-xs font-semibold focus:outline-none focus:border-[#006097]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1b1b1b] mb-1">Date de Lancement</label>
                <input
                  type="date"
                  value={eventConfig.startDate}
                  onChange={(e) => setEventConfig({ ...eventConfig, startDate: e.target.value })}
                  className="w-full px-3 py-2 bg-[#f9f9f9] border border-[#e2e2e2] rounded-xl text-xs font-semibold focus:outline-none focus:border-[#006097]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1b1b1b] mb-1">Statut de l'Événement</label>
                <select
                  value={eventConfig.status}
                  onChange={(e) => setEventConfig({ ...eventConfig, status: e.target.value })}
                  className="w-full px-3 py-2 bg-[#f9f9f9] border border-[#e2e2e2] rounded-xl text-xs font-semibold focus:outline-none focus:border-[#006097]"
                >
                  <option value="Brouillon">Brouillon (Préparation)</option>
                  <option value="Ouvert">Ouvert (En cours)</option>
                  <option value="Terminé">Terminé (Archivé)</option>
                </select>
              </div>

              <div className="col-span-1 md:col-span-2">
                <label className="block text-xs font-bold text-[#1b1b1b] mb-1">Description & Contenu</label>
                <textarea
                  rows={2}
                  value={eventConfig.description}
                  onChange={(e) => setEventConfig({ ...eventConfig, description: e.target.value })}
                  className="w-full px-3 py-2 bg-[#f9f9f9] border border-[#e2e2e2] rounded-xl text-xs font-semibold focus:outline-none focus:border-[#006097]"
                />
              </div>
            </div>

            <button
              onClick={() => triggerToast('Informations de l’événement mises à jour !')}
              className="bg-[#006097] text-white font-extrabold px-5 py-2.5 rounded-2xl text-xs flex items-center space-x-1.5 shadow-xs hover:bg-[#004e7c]"
            >
              <Save className="w-4 h-4" />
              <span>Enregistrer la Configuration Événement</span>
            </button>
          </div>

          {/* UC-013: Platform Parameters */}
          <div className="bg-white rounded-3xl p-6 border border-[#e2e2e2] shadow-xs space-y-4">
            <h2 className="text-base font-black text-[#1b1b1b] flex items-center space-x-2">
              <Globe className="w-5 h-5 text-[#00875a]" />
              <span>UC-013 : Paramètres Techniques de la Plateforme PWA</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#1b1b1b] mb-1">Langue Principale</label>
                <select
                  value={eventConfig.language}
                  onChange={(e) => setEventConfig({ ...eventConfig, language: e.target.value })}
                  className="w-full px-3 py-2 bg-[#f9f9f9] border border-[#e2e2e2] rounded-xl text-xs font-semibold"
                >
                  <option value="Français (SN)">Français (Sénégal)</option>
                  <option value="Wolof">Wolof</option>
                  <option value="English">English</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1b1b1b] mb-1">Fuseau Horaire</label>
                <input
                  type="text"
                  value={eventConfig.timezone}
                  disabled
                  className="w-full px-3 py-2 bg-[#f0f0f0] border border-[#e2e2e2] rounded-xl text-xs font-semibold text-[#707882]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1b1b1b] mb-1">Passerelle SMS OTP</label>
                <input
                  type="text"
                  value={eventConfig.smsOtpGateway}
                  onChange={(e) => setEventConfig({ ...eventConfig, smsOtpGateway: e.target.value })}
                  className="w-full px-3 py-2 bg-[#f9f9f9] border border-[#e2e2e2] rounded-xl text-xs font-semibold"
                />
              </div>
            </div>

            <div className="p-4 bg-[#e6f3fa] rounded-2xl border border-[#006097]/20 flex items-center justify-between">
              <div>
                <h4 className="text-xs font-black text-[#1b1b1b]">Mode PWA Offline & Service Worker Dexie DB</h4>
                <p className="text-[11px] text-[#404851]">Autoriser la persistance locale IndexedDB et la synchronisation en arrière-plan.</p>
              </div>
              <button
                onClick={() => {
                  setEventConfig({ ...eventConfig, pwaOfflineMode: !eventConfig.pwaOfflineMode });
                  triggerToast('Paramètres PWA mis à jour.');
                }}
                className={`px-4 py-2 rounded-xl text-xs font-black transition-all ${
                  eventConfig.pwaOfflineMode ? 'bg-[#00875a] text-white' : 'bg-[#ba0030] text-white'
                }`}
              >
                {eventConfig.pwaOfflineMode ? 'Activité Hors-Ligne OK' : 'Désactivé'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: ADMINS & ROLES (UC-002 & UC-003) */}
      {activeMainTab === 'admins_roles' && (
        <div className="space-y-6">
          {/* UC-002: Admin Accounts List */}
          <div className="bg-white rounded-3xl p-6 border border-[#e2e2e2] shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-black text-[#1b1b1b] flex items-center space-x-2">
                  <Users className="w-5 h-5 text-[#006097]" />
                  <span>UC-002 : Gestion des Administrateurs Système</span>
                </h2>
                <p className="text-xs text-[#707882]">Création, modification, suspension et suppression des comptes admins.</p>
              </div>
              <button
                onClick={() => setShowAdminModal(true)}
                className="bg-[#00875a] hover:bg-[#00704a] text-white font-extrabold px-4 py-2 rounded-xl text-xs flex items-center space-x-1 shadow-xs"
              >
                <Plus className="w-4 h-4" />
                <span>Créer un Admin</span>
              </button>
            </div>

            <div className="space-y-2">
              {adminsList.map((adm) => (
                <div
                  key={adm.id}
                  className="p-3.5 bg-white border border-[#e2e2e2] rounded-2xl flex items-center justify-between hover:border-[#006097] transition-all"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-9 h-9 rounded-xl bg-[#e6f3fa] text-[#006097] font-black text-xs flex items-center justify-center">
                      {adm.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="text-xs font-extrabold text-[#1b1b1b]">{adm.name}</h4>
                      <p className="text-[10px] text-[#707882]">{adm.email} • <span className="font-bold text-[#006097]">{adm.role}</span></p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <span
                      className={`text-[10px] font-black px-2.5 py-0.5 rounded-full ${
                        adm.status === 'Actif' ? 'bg-[#e6f7f0] text-[#00875a]' : 'bg-[#ffebe6] text-[#ba0030]'
                      }`}
                    >
                      {adm.status}
                    </span>

                    <button
                      onClick={() => handleToggleAdminStatus(adm.id)}
                      className="p-1.5 text-[#404851] hover:text-[#006097] hover:bg-slate-100 rounded-lg text-xs"
                      title={adm.status === 'Actif' ? 'Suspendre' : 'Réactiver'}
                    >
                      {adm.status === 'Actif' ? <Lock className="w-4 h-4 text-[#ba0030]" /> : <Unlock className="w-4 h-4 text-[#00875a]" />}
                    </button>

                    <button
                      onClick={() => triggerToast(`Mot de passe réinitialisé pour ${adm.email}`)}
                      className="px-2 py-1 bg-slate-100 text-[10px] font-bold rounded-lg hover:bg-slate-200"
                    >
                      Reset Pass
                    </button>

                    <button
                      onClick={() => handleDeleteAdmin(adm.id)}
                      className="p-1.5 text-[#ba0030] hover:bg-[#ffebe6] rounded-lg"
                      title="Supprimer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* UC-003: Roles & Permissions Configuration */}
          <div className="bg-white rounded-3xl p-6 border border-[#e2e2e2] shadow-xs space-y-4">
            <h2 className="text-base font-black text-[#1b1b1b] flex items-center space-x-2">
              <Shield className="w-5 h-5 text-[#ffba4b]" />
              <span>UC-003 : Configuration des Rôles et Matrix de Permissions (RBAC)</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {rolesList.map((r) => (
                <div key={r.id} className="p-4 bg-[#f9f9f9] border border-[#e2e2e2] rounded-2xl space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-black text-[#1b1b1b]">{r.name}</h3>
                    <span className="text-[10px] bg-white border border-[#e2e2e2] px-2 py-0.5 rounded-lg font-bold text-[#006097]">
                      {r.permissions.length} privilèges
                    </span>
                  </div>
                  <p className="text-[11px] text-[#707882]">{r.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Modal Create Admin */}
          {showAdminModal && (
            <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
              <form onSubmit={handleCreateAdmin} className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 shadow-xl">
                <div className="flex items-center justify-between border-b pb-3">
                  <h3 className="text-sm font-black text-[#1b1b1b]">Nouveau Compte Administrateur</h3>
                  <button type="button" onClick={() => setShowAdminModal(false)}>
                    <X className="w-5 h-5 text-[#707882]" />
                  </button>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-bold mb-1">Nom complet</label>
                    <input
                      type="text"
                      required
                      value={newAdminForm.name}
                      onChange={(e) => setNewAdminForm({ ...newAdminForm, name: e.target.value })}
                      placeholder="Ex: Aminata Fall"
                      className="w-full px-3 py-2 bg-[#f9f9f9] border border-[#e2e2e2] rounded-xl text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold mb-1">Email professionnel</label>
                    <input
                      type="email"
                      required
                      value={newAdminForm.email}
                      onChange={(e) => setNewAdminForm({ ...newAdminForm, email: e.target.value })}
                      placeholder="a.fall@unfpa.org"
                      className="w-full px-3 py-2 bg-[#f9f9f9] border border-[#e2e2e2] rounded-xl text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold mb-1">Attribution du Rôle</label>
                    <select
                      value={newAdminForm.role}
                      onChange={(e) => setNewAdminForm({ ...newAdminForm, role: e.target.value })}
                      className="w-full px-3 py-2 bg-[#f9f9f9] border border-[#e2e2e2] rounded-xl text-xs"
                    >
                      <option value="Administrateur Événement">Administrateur Événement</option>
                      <option value="Gestionnaire Contenu">Gestionnaire Contenu & Quiz</option>
                      <option value="Super Administrateur">Super Administrateur</option>
                    </select>
                  </div>
                </div>

                <div className="flex items-center justify-end space-x-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowAdminModal(false)}
                    className="px-4 py-2 bg-slate-100 text-[#404851] text-xs font-bold rounded-xl"
                  >
                    Annuler
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-[#00875a] text-white text-xs font-black rounded-xl hover:bg-[#00704a]"
                  >
                    Créer l'Administrateur
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      )}

      {/* TAB 4: CHECKPOINTS & QR CODES (UC-005 & UC-006) */}
      {activeMainTab === 'checkpoints_qr' && (
        <div className="space-y-6">
          <div className="bg-white rounded-3xl p-6 border border-[#e2e2e2] shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-black text-[#1b1b1b] flex items-center space-x-2">
                  <QrCode className="w-5 h-5 text-[#006097]" />
                  <span>UC-005 & UC-006 : Gestion des Checkpoints & QR Codes</span>
                </h2>
                <p className="text-xs text-[#707882]">Configuration des bornes ODD et génération automatique des jetons QR.</p>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => triggerToast('Tous les QR Codes téléchargés au format ZIP (PNG/SVG) !')}
                  className="bg-[#006097] text-white font-extrabold px-3 py-2 rounded-xl text-xs flex items-center space-x-1"
                >
                  <Printer className="w-4 h-4" />
                  <span>Exporter tous les QR</span>
                </button>
                <button
                  onClick={() => setShowCpModal(true)}
                  className="bg-[#00875a] text-white font-extrabold px-3 py-2 rounded-xl text-xs flex items-center space-x-1"
                >
                  <Plus className="w-4 h-4" />
                  <span>Ajouter Checkpoint</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {checkpointsList.map((cp) => (
                <div key={cp.id} className="p-4 bg-[#f9f9f9] border border-[#e2e2e2] rounded-2xl flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-xl bg-[#006097] text-white font-black text-sm flex items-center justify-center">
                      {cp.oddNumber}
                    </div>
                    <div>
                      <h4 className="text-xs font-black text-[#1b1b1b]">{cp.title}</h4>
                      <p className="text-[10px] text-[#707882]">{cp.location}</p>
                      <span className="text-[9px] font-mono text-[#006097] bg-[#e6f3fa] px-1.5 py-0.5 rounded mt-1 inline-block">
                        Token: {cp.qrCodeToken}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col items-end space-y-1">
                    <button
                      onClick={() => handleToggleCpActive(cp.id)}
                      className={`text-[10px] font-black px-2.5 py-1 rounded-lg ${
                        cp.isActive ? 'bg-[#e6f7f0] text-[#00875a]' : 'bg-[#ffebe6] text-[#ba0030]'
                      }`}
                    >
                      {cp.isActive ? 'Actif' : 'Inactif'}
                    </button>
                    <button
                      onClick={() => triggerToast(`QR Code ODD #${cp.oddNumber} régénéré !`)}
                      className="text-[10px] text-[#006097] font-bold hover:underline"
                    >
                      Régénérer QR
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Modal Add Checkpoint */}
          {showCpModal && (
            <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
              <form onSubmit={handleAddCheckpoint} className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 shadow-xl">
                <div className="flex items-center justify-between border-b pb-3">
                  <h3 className="text-sm font-black text-[#1b1b1b]">Nouveau Checkpoint ODD</h3>
                  <button type="button" onClick={() => setShowCpModal(false)}>
                    <X className="w-5 h-5 text-[#707882]" />
                  </button>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-bold mb-1">Numéro ODD (1 à 17)</label>
                    <input
                      type="number"
                      min={1}
                      max={17}
                      required
                      value={cpForm.oddNumber}
                      onChange={(e) => setCpForm({ ...cpForm, oddNumber: Number(e.target.value) })}
                      className="w-full px-3 py-2 bg-[#f9f9f9] border border-[#e2e2e2] rounded-xl text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold mb-1">Titre de l'Objectif ODD</label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Eau propre et assainissement"
                      value={cpForm.title}
                      onChange={(e) => setCpForm({ ...cpForm, title: e.target.value })}
                      className="w-full px-3 py-2 bg-[#f9f9f9] border border-[#e2e2e2] rounded-xl text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold mb-1">Emplacement physique à Dakar</label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Plage de Ngor"
                      value={cpForm.location}
                      onChange={(e) => setCpForm({ ...cpForm, location: e.target.value })}
                      className="w-full px-3 py-2 bg-[#f9f9f9] border border-[#e2e2e2] rounded-xl text-xs"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-end space-x-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowCpModal(false)}
                    className="px-4 py-2 bg-slate-100 text-[#404851] text-xs font-bold rounded-xl"
                  >
                    Annuler
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-[#00875a] text-white text-xs font-black rounded-xl hover:bg-[#00704a]"
                  >
                    Créer & Générer QR
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      )}

      {/* TAB 5: PEDAGOGICAL CONTENTS & QUIZZES (UC-007 & UC-008) */}
      {activeMainTab === 'quiz_contents' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* UC-007: Pedagogical Contents */}
          <div className="bg-white rounded-3xl p-6 border border-[#e2e2e2] shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-black text-[#1b1b1b] flex items-center space-x-2">
                <FileText className="w-5 h-5 text-[#006097]" />
                <span>UC-007 : Contenus Pédagogiques ODD</span>
              </h2>
              <button
                onClick={() => triggerToast('Formulaire de création de contenu ODD affiché !')}
                className="bg-[#006097] text-white font-extrabold text-xs px-3 py-1.5 rounded-xl flex items-center space-x-1"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Ajouter Fiche/Vidéo</span>
              </button>
            </div>

            <div className="space-y-2">
              {contentsList.map((c) => (
                <div key={c.id} className="p-3 bg-[#f9f9f9] border border-[#e2e2e2] rounded-2xl space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-[#e6f3fa] text-[#006097]">
                      {c.type} • Checkpoint #{c.checkpointId}
                    </span>
                  </div>
                  <h4 className="text-xs font-black text-[#1b1b1b]">{c.title}</h4>
                  <p className="text-[11px] text-[#707882]">{c.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* UC-008: Quizzes Management */}
          <div className="bg-white rounded-3xl p-6 border border-[#e2e2e2] shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-black text-[#1b1b1b] flex items-center space-x-2">
                <Sparkles className="w-5 h-5 text-[#00875a]" />
                <span>UC-008 : Quiz de Sensibilisation ODD</span>
              </h2>
              <button
                onClick={() => triggerToast('Créateur de Quiz ODD ouvert !')}
                className="bg-[#00875a] text-white font-extrabold text-xs px-3 py-1.5 rounded-xl flex items-center space-x-1"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Ajouter Question</span>
              </button>
            </div>

            <div className="space-y-2">
              {quizzesList.map((q) => (
                <div key={q.id} className="p-3 bg-[#f9f9f9] border border-[#e2e2e2] rounded-2xl space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-extrabold text-[#00875a]">
                      ODD Checkpoint #{q.checkpointId} ({q.points} XP)
                    </span>
                  </div>
                  <h4 className="text-xs font-black text-[#1b1b1b]">{q.question}</h4>
                  <p className="text-[10px] text-[#707882]">Réponse exacte : {q.options[q.correctAnswer]}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 6: DIGITAL BADGES & BROADCAST NOTIFS (UC-009 & UC-011) */}
      {activeMainTab === 'badges_notifs' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* UC-009: Digital Badges */}
          <div className="bg-white rounded-3xl p-6 border border-[#e2e2e2] shadow-xs space-y-4">
            <h2 className="text-base font-black text-[#1b1b1b] flex items-center space-x-2">
              <Award className="w-5 h-5 text-purple-600" />
              <span>UC-009 : Badges & Certifications Numériques</span>
            </h2>

            <div className="space-y-2">
              {badgesList.map((b) => (
                <div key={b.id} className="p-3.5 bg-white border border-[#e2e2e2] rounded-2xl flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-2xl flex items-center justify-center text-xl bg-purple-50">
                    {b.icon}
                  </div>
                  <div>
                    <h4 className="text-xs font-black text-[#1b1b1b]">{b.name}</h4>
                    <p className="text-[11px] text-[#707882]">{b.description}</p>
                    <span className="text-[10px] font-bold text-purple-600 bg-purple-50 px-2 py-0.5 rounded-full inline-block mt-1">
                      Critères : {b.criteria}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* UC-011: Broadcast Communications & Push Notifications */}
          <div className="bg-white rounded-3xl p-6 border border-[#e2e2e2] shadow-xs space-y-4">
            <h2 className="text-base font-black text-[#1b1b1b] flex items-center space-x-2">
              <Bell className="w-5 h-5 text-[#006097]" />
              <span>UC-011 : Diffusion de Notifications Push & SMS</span>
            </h2>

            <form onSubmit={handleSendNotification} className="space-y-3 bg-[#f9f9f9] p-4 rounded-2xl border border-[#e2e2e2]">
              <div>
                <label className="block text-xs font-bold mb-1">Cible de la communication</label>
                <select
                  value={notifForm.targetRole}
                  onChange={(e) => setNotifForm({ ...notifForm, targetRole: e.target.value as any })}
                  className="w-full px-3 py-2 bg-white border border-[#e2e2e2] rounded-xl text-xs font-semibold"
                >
                  <option value="all">Tous les utilisateurs (Participants & Bénévoles)</option>
                  <option value="participants">Participants uniquement</option>
                  <option value="volunteers">Bénévoles terrain uniquement</option>
                  <option value="admins">Administrateurs</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">Titre du Message</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Alerte Ravitaillement Checkpoint 3"
                  value={notifForm.title}
                  onChange={(e) => setNotifForm({ ...notifForm, title: e.target.value })}
                  className="w-full px-3 py-2 bg-white border border-[#e2e2e2] rounded-xl text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">Contenu du message</label>
                <textarea
                  required
                  rows={2}
                  placeholder="Saisissez votre annonce..."
                  value={notifForm.message}
                  onChange={(e) => setNotifForm({ ...notifForm, message: e.target.value })}
                  className="w-full px-3 py-2 bg-white border border-[#e2e2e2] rounded-xl text-xs"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#006097] text-white font-black text-xs py-2.5 rounded-xl flex items-center justify-center space-x-1 hover:bg-[#004e7c]"
              >
                <Send className="w-4 h-4" />
                <span>Diffuser Immédiatement (Push & SMS)</span>
              </button>
            </form>

            <div className="space-y-2">
              <h4 className="text-xs font-extrabold text-[#404851]">Historique des Envois</h4>
              {notificationsList.map((n) => (
                <div key={n.id} className="p-3 bg-white border border-[#e2e2e2] rounded-2xl space-y-1 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-extrabold text-[#1b1b1b]">{n.title}</span>
                    <span className="text-[10px] text-[#707882]">{n.sentAt}</span>
                  </div>
                  <p className="text-[11px] text-[#404851]">{n.message}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 7: LOGS, BACKUPS & EXPORTS (UC-012, UC-014, UC-015) */}
      {activeMainTab === 'system_logs' && (
        <div className="space-y-6">
          {/* UC-012: System Logs */}
          <div className="bg-[#1b1b1b] text-white rounded-3xl p-6 shadow-md space-y-3 font-mono text-xs">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-black text-[#ffba4b] flex items-center space-x-2">
                <Activity className="w-4 h-4" />
                <span>UC-012 : Journaux Système & Audit Logs</span>
              </h2>
              <span className="text-[10px] text-gray-400">Flux temps réel active</span>
            </div>

            <div className="space-y-2 max-h-64 overflow-y-auto no-scrollbar">
              {systemLogs.map((l) => (
                <div key={l.id} className="p-2.5 bg-white/5 rounded-xl border border-white/10 flex items-start space-x-3">
                  <span className="text-gray-400 shrink-0">{l.time}</span>
                  <span className="text-[#00875a] font-bold shrink-0">[{l.type}]</span>
                  <span className="text-gray-200">{l.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* UC-014 & UC-015: Backups & Data Export */}
          <div className="bg-white rounded-3xl p-6 border border-[#e2e2e2] shadow-xs space-y-4">
            <h2 className="text-base font-black text-[#1b1b1b] flex items-center space-x-2">
              <HardDrive className="w-5 h-5 text-[#006097]" />
              <span>UC-014 & UC-015 : Sauvegarde, Restauration & Exportation de Données</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-5 bg-[#e6f3fa] border border-[#006097]/20 rounded-2xl text-center space-y-2">
                <Download className="w-8 h-8 text-[#006097] mx-auto" />
                <h3 className="text-xs font-black text-[#1b1b1b]">UC-014 : Sauvegarde JSON Globale</h3>
                <p className="text-[11px] text-[#404851]">Générer une copie conforme sécurisée de l'ensemble de la base.</p>
                <button
                  onClick={() => handleExportData('json')}
                  className="bg-[#006097] text-white font-extrabold text-xs px-4 py-2 rounded-xl flex items-center justify-center space-x-1 mx-auto"
                >
                  <Download className="w-4 h-4" />
                  <span>Télécharger Sauvegarde</span>
                </button>
              </div>

              <div className="p-5 bg-[#fff8eb] border border-[#ffba4b]/30 rounded-2xl text-center space-y-2">
                <Upload className="w-8 h-8 text-[#ffba4b] mx-auto" />
                <h3 className="text-xs font-black text-[#1b1b1b]">UC-014 : Restaurer Fichier Backup</h3>
                <p className="text-[11px] text-[#404851]">Importer un fichier JSON pour la restauration système.</p>
                <button
                  onClick={() => triggerToast('Restauration démarrée à partir du fichier sélectionné.')}
                  className="bg-[#ffba4b] text-[#1b1b1b] font-extrabold text-xs px-4 py-2 rounded-xl flex items-center justify-center space-x-1 mx-auto"
                >
                  <Upload className="w-4 h-4" />
                  <span>Parcourir & Restaurer</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
