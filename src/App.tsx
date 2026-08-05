import React, { useEffect, useState } from 'react';
import { initializeIndexedDBData } from './offline/indexeddb';
import { offlineService } from './features/offline/services/offline.service';
import { ParticipantRecord, CheckpointRecord, QuizQuestionRecord } from './offline/database';
import { useOnlineStatus } from './features/offline/hooks/useOnlineStatus';
import { useOfflineSync } from './features/offline/hooks/useOfflineSync';
import { SyncManager } from './pwa/sync-manager';

import { AnimatePresence } from 'motion/react';
import { PageTransition } from './components/motion-ui/PageTransition';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { UserRole } from './components/RoleSwitcher';
import { OfflineBanner } from './features/offline/components/OfflineBanner';
import { SyncStatus } from './features/offline/components/SyncStatus';
import { SuccessSync } from './features/offline/components/SuccessSync';

import { OnboardingView } from './views/OnboardingView';
import { RegistrationView } from './views/RegistrationView';
import { LoginView } from './views/LoginView';
import { MonBadgeView } from './views/MonBadgeView';
import { CheckpointDetailView } from './views/CheckpointDetailView';
import { QuizOlympiqueView } from './views/QuizOlympiqueView';
import { ScanQRView } from './views/ScanQRView';
import { ProgressMapView } from './views/ProgressMapView';
import { AdminDashboardView } from './views/AdminDashboardView';
import { LeaderboardView } from './views/LeaderboardView';
import { TrekMapView } from './views/TrekMapView';
import { ODDCatalogView } from './views/ODDCatalogView';
import { VisitorView } from './views/VisitorView';
import { ParticipantDashboardView } from './views/ParticipantDashboardView';
import { DigitalPassportView } from './views/DigitalPassportView';
import { ParticipantChallengesView } from './views/ParticipantChallengesView';
import { EducationalResourcesView } from './views/EducationalResourcesView';
import { ParticipantHistoryView } from './views/ParticipantHistoryView';
import { ParticipantSettingsView } from './views/ParticipantSettingsView';
import { ParticipantProfileView } from './views/ParticipantProfileView';
import { VolunteerFieldView } from './views/VolunteerFieldView';
import { SuperAdminView } from './views/SuperAdminView';
import { AIChatModal } from './components/AIChatModal';
import { AIFloatingButton } from './components/AIFloatingButton';

export default function App() {
  const { isOnline, isSimulatedOffline, toggleSimulatedOffline } = useOnlineStatus();
  const { syncState, pendingCount, lastSyncedCount, triggerManualSync, checkPending } = useOfflineSync(isOnline);

  const [isLoading, setIsLoading] = useState(true);
  const [currentRole, setCurrentRole] = useState<UserRole>('visitor');
  const [participant, setParticipant] = useState<ParticipantRecord | null>(null);
  const [checkpoints, setCheckpoints] = useState<CheckpointRecord[]>([]);
  const [activeTab, setActiveTab] = useState<string>(() => {
    try {
      const hasCompleted = localStorage.getItem('unfpa_ecotrek_onboarding_completed');
      return hasCompleted === 'true' ? 'visitor' : 'onboarding';
    } catch {
      return 'visitor';
    }
  });
  const [selectedCheckpointId, setSelectedCheckpointId] = useState<number>(3);
  const [activeQuiz, setActiveQuiz] = useState<QuizQuestionRecord | null>(null);
  const [isAIChatOpen, setIsAIChatOpen] = useState<boolean>(false);

  const handleLoginSuccess = async (p: ParticipantRecord, role: UserRole) => {
    await offlineService.saveParticipant(p);
    setParticipant(p);
    setCurrentRole(role);
    await refreshLocalState();

    if (role === 'volunteer') {
      setActiveTab('volunteer');
    } else if (role === 'event_admin') {
      setActiveTab('admin');
    } else if (role === 'super_admin') {
      setActiveTab('super_admin');
    } else if (role === 'visitor') {
      setActiveTab('visitor');
    } else {
      setActiveTab('dashboard');
    }
  };

  const handleRoleChange = (role: UserRole) => {
    setCurrentRole(role);
    if (role === 'volunteer') {
      setActiveTab('volunteer');
    } else if (role === 'event_admin') {
      setActiveTab('admin');
    } else if (role === 'super_admin') {
      setActiveTab('super_admin');
    } else if (role === 'visitor') {
      setActiveTab('visitor');
    } else {
      setActiveTab('dashboard');
    }
  };

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    if (['dashboard', 'passport', 'challenges', 'quiz', 'resources', 'history', 'settings', 'profile', 'home'].includes(tab)) {
      setCurrentRole('participant');
    } else if (tab === 'volunteer') {
      setCurrentRole('volunteer');
    } else if (tab === 'admin') {
      setCurrentRole('event_admin');
    } else if (tab === 'super_admin') {
      setCurrentRole('super_admin');
    } else if (['visitor', 'register', 'login'].includes(tab)) {
      setCurrentRole('visitor');
    }
  };

  const handleLogout = () => {
    setCurrentRole('visitor');
    setActiveTab('visitor');
  };

  // Initialize IndexedDB default data & SyncManager listener on app mount
  useEffect(() => {
    async function init() {
      try {
        await initializeIndexedDBData();
        SyncManager.initAutoSync();

        const p = await offlineService.getCurrentParticipant();
        const cps = await offlineService.getCheckpoints();

        if (p) setParticipant(p);
        setCheckpoints(cps);
      } catch (err) {
        console.error('Error initializing IndexedDB storage:', err);
      } finally {
        setIsLoading(false);
      }
    }
    init();
  }, []);

  // Reload participant & checkpoints from Dexie after updates
  const refreshLocalState = async () => {
    const p = await offlineService.getCurrentParticipant();
    const cps = await offlineService.getCheckpoints();
    if (p) setParticipant(p);
    setCheckpoints(cps);
    await checkPending();
  };

  const handleRegisterSuccess = async (newParticipant: ParticipantRecord) => {
    await offlineService.saveParticipant(newParticipant);
    await refreshLocalState();
    setActiveTab('dashboard');
  };

  const handleLaunchQuiz = async (checkpointId: number) => {
    const quiz = await offlineService.getQuizForCheckpoint(checkpointId);
    if (quiz) {
      setActiveQuiz(quiz);
    } else {
      // Fallback quiz generator
      const fallbackQuiz: QuizQuestionRecord = {
        id: `quiz-${checkpointId}`,
        checkpointId,
        oddNumber: checkpointId,
        question: `Question Quiz ODD ${checkpointId} Olympique`,
        subText: `Sensibilisation et engagement jeunesse pour l'ODD ${checkpointId}`,
        options: [
          { id: 'A', text: 'Soutenir la sensibilisation communautaire et le bénévolat.' },
          { id: 'B', text: 'Ignorer les enjeux environnementaux et sociaux.' },
          { id: 'C', text: 'Attendre sans agir.' },
          { id: 'D', text: 'Aucune de ces réponses.' }
        ],
        correctAnswerId: 'A',
        xpReward: 50
      };
      setActiveQuiz(fallbackQuiz);
    }
  };

  const handleQuizSubmitAnswer = async (quizId: string, selectedOptionId: string) => {
    const res = await offlineService.submitQuizAnswer(quizId, selectedOptionId);
    await refreshLocalState();
    return res;
  };

  const handleValidateCheckpoint = async (checkpointId: number) => {
    const res = await offlineService.validateCheckpoint(checkpointId);
    await refreshLocalState();
    return res;
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#f9f9f9] flex flex-col items-center justify-center p-4">
        <div className="w-12 h-12 rounded-full border-4 border-[#006097] border-t-transparent animate-spin mb-4" />
        <h2 className="text-base font-extrabold text-[#006097]">UNFPA Connected Walk</h2>
        <p className="text-xs text-[#404851]">Chargement de l'application Offline-First...</p>
      </div>
    );
  }

  const currentCheckpoint = checkpoints.find((c) => c.id === selectedCheckpointId) || checkpoints[0];
  const completedCount = checkpoints.filter((c) => c.isCompleted).length;
  const trekProgressPercent = checkpoints.length > 0 ? Math.round((completedCount / checkpoints.length) * 100) : 25;

  const isFullStandalonePage = activeTab === 'onboarding' || activeTab === 'register' || activeTab === 'login' || (activeTab === 'profile' && !participant);
  const isVisitorMode = currentRole === 'visitor' || activeTab === 'visitor';
  const hideBottomNav = isFullStandalonePage || isVisitorMode;

  return (
    <div className={`min-h-screen bg-[#f9f9f9] text-[#1b1b1b] flex flex-col no-scrollbar overflow-x-hidden max-w-full ${hideBottomNav ? '' : 'pb-24'}`}>
      {/* Network Banners */}
      <OfflineBanner isOnline={isOnline} isSimulated={isSimulatedOffline} />
      <SyncStatus
        syncState={syncState}
        pendingCount={pendingCount}
        onSyncNow={triggerManualSync}
        isOnline={isOnline}
      />
      <SuccessSync syncState={syncState} lastSyncedCount={lastSyncedCount} />

      {/* Main Header (Hidden during Onboarding, Registration & Login) */}
      {!isFullStandalonePage && (
        <Header
          xp={participant?.xp || 1450}
          participant={participant || undefined}
          isOnline={isOnline}
          isSimulatedOffline={isSimulatedOffline}
          onToggleSimulatedOffline={toggleSimulatedOffline}
          pendingSyncCount={pendingCount}
          activeTab={activeTab}
          onTabChange={handleTabChange}
          currentRole={currentRole}
          onLogout={handleLogout}
          onOpenAIChat={() => setIsAIChatOpen(true)}
        />
      )}

      {/* Primary Main Content View Router with Smooth Motion Transitions */}
      <main className="flex-1 no-scrollbar overflow-x-hidden w-full max-w-full">
        <AnimatePresence mode="wait">
          {activeQuiz ? (
            <PageTransition key={`quiz-${activeQuiz.id}`} viewKey={`quiz-${activeQuiz.id}`}>
              <QuizOlympiqueView
                quiz={activeQuiz}
                onClose={() => setActiveQuiz(null)}
                onSubmitAnswer={handleQuizSubmitAnswer}
              />
            </PageTransition>
          ) : activeTab === 'onboarding' ? (
            <PageTransition key="onboarding" viewKey="onboarding">
              <OnboardingView
                onComplete={() => {
                  try {
                    localStorage.setItem('unfpa_ecotrek_onboarding_completed', 'true');
                  } catch {}
                  setActiveTab(participant ? 'dashboard' : 'visitor');
                }}
                onSkip={() => {
                  try {
                    localStorage.setItem('unfpa_ecotrek_onboarding_completed', 'true');
                  } catch {}
                  setActiveTab(participant ? 'dashboard' : 'visitor');
                }}
                onNavigateToRegister={() => {
                  try {
                    localStorage.setItem('unfpa_ecotrek_onboarding_completed', 'true');
                  } catch {}
                  setActiveTab('register');
                }}
                onNavigateToLogin={() => {
                  try {
                    localStorage.setItem('unfpa_ecotrek_onboarding_completed', 'true');
                  } catch {}
                  setActiveTab('login');
                }}
              />
            </PageTransition>
          ) : activeTab === 'register' ? (
            <PageTransition key="register" viewKey="register">
              <RegistrationView
                onRegisterSuccess={handleRegisterSuccess}
                onNavigateToProfile={() => setActiveTab('profile')}
                onNavigateToLogin={() => setActiveTab('login')}
              />
            </PageTransition>
          ) : activeTab === 'login' ? (
            <PageTransition key="login" viewKey="login">
              <LoginView
                onLoginSuccess={handleLoginSuccess}
                onNavigateToRegister={() => setActiveTab('register')}
              />
            </PageTransition>
          ) : activeTab === 'volunteer' ? (
            <PageTransition key="volunteer" viewKey="volunteer">
              <VolunteerFieldView
                checkpoints={checkpoints}
                onTriggerSync={triggerManualSync}
              />
            </PageTransition>
          ) : activeTab === 'super_admin' ? (
            <PageTransition key="super_admin" viewKey="super_admin">
              <SuperAdminView />
            </PageTransition>
          ) : activeTab === 'dashboard' ? (
            <PageTransition key="dashboard" viewKey="dashboard">
              <ParticipantDashboardView
                participant={participant || {
                  id: 'part-demo-001',
                  fullName: 'Aïssatou Diop',
                  age: 22,
                  region: 'Dakar',
                  youthStructure: 'Conseil Régional de la Jeunesse',
                  idCode: 'ODD-2026-00842',
                  xp: 1450,
                  badges: ['Inscrit ODD Trek', 'Premier Checkpoint', 'Expert SR'],
                  completedCheckpoints: [1, 2, 3, 4],
                  registeredAt: new Date().toISOString(),
                  synced: true,
                  teamName: 'Dakar Jeunes',
                  clubName: 'Club ODD Sénégal',
                  completedQuizIds: ['q1', 'q2', 'q3', 'q4', 'q5', 'q6'],
                }}
                checkpoints={checkpoints}
                onNavigateTab={(tab) => setActiveTab(tab)}
              />
            </PageTransition>
          ) : activeTab === 'passport' ? (
            <PageTransition key="passport" viewKey="passport">
              <DigitalPassportView
                participant={participant || {
                  id: 'part-demo-001',
                  fullName: 'Aïssatou Diop',
                  age: 22,
                  region: 'Dakar',
                  youthStructure: 'Conseil Régional de la Jeunesse',
                  idCode: 'ODD-2026-00842',
                  xp: 1450,
                  badges: ['Inscrit ODD Trek', 'Premier Checkpoint', 'Expert SR'],
                  completedCheckpoints: [1, 2, 3, 4],
                  registeredAt: new Date().toISOString(),
                  synced: true,
                  teamName: 'Dakar Jeunes',
                  clubName: 'Club ODD Sénégal',
                  completedQuizIds: ['q1', 'q2', 'q3', 'q4', 'q5', 'q6'],
                }}
                checkpoints={checkpoints}
                onNavigateToScan={() => setActiveTab('scan')}
                onNavigateToQuiz={() => setActiveTab('quiz')}
                onNavigateToMap={() => setActiveTab('map')}
              />
            </PageTransition>
          ) : activeTab === 'profile' ? (
            <PageTransition key="profile" viewKey="profile">
              <ParticipantProfileView
                participant={participant || {
                  id: 'part-demo-001',
                  fullName: 'Aïssatou Diop',
                  age: 22,
                  region: 'Dakar',
                  youthStructure: 'Conseil Régional de la Jeunesse',
                  idCode: 'ODD-2026-00842',
                  xp: 1450,
                  badges: ['Inscrit ODD Trek', 'Premier Checkpoint', 'Expert SR'],
                  completedCheckpoints: [1, 2, 3, 4],
                  registeredAt: new Date().toISOString(),
                  synced: true,
                  teamName: 'Dakar Jeunes',
                  clubName: 'Club ODD Sénégal',
                  completedQuizIds: ['q1', 'q2', 'q3', 'q4', 'q5', 'q6'],
                }}
                onUpdateParticipant={(updated) => setParticipant(updated)}
                onNavigateToPassport={() => setActiveTab('passport')}
                onLogout={handleLogout}
              />
            </PageTransition>
          ) : activeTab === 'challenges' ? (
            <PageTransition key="challenges" viewKey="challenges">
              <ParticipantChallengesView
                participant={participant || {
                  id: 'part-demo-001',
                  fullName: 'Aïssatou Diop',
                  age: 22,
                  region: 'Dakar',
                  youthStructure: 'Conseil Régional de la Jeunesse',
                  idCode: 'ODD-2026-00842',
                  xp: 1450,
                  badges: ['Inscrit ODD Trek', 'Premier Checkpoint', 'Expert SR'],
                  completedCheckpoints: [1, 2, 3, 4],
                  registeredAt: new Date().toISOString(),
                  synced: true,
                }}
                checkpoints={checkpoints}
                onClaimReward={(xpBonus, badgeName) => {
                  if (participant) {
                    const updated = {
                      ...participant,
                      xp: participant.xp + xpBonus,
                      badges: [...(participant.badges || []), badgeName],
                    };
                    setParticipant(updated);
                    offlineService.saveParticipant(updated);
                  }
                }}
              />
            </PageTransition>
          ) : activeTab === 'resources' ? (
            <PageTransition key="resources" viewKey="resources">
              <EducationalResourcesView />
            </PageTransition>
          ) : activeTab === 'history' ? (
            <PageTransition key="history" viewKey="history">
              <ParticipantHistoryView
                participant={participant || {
                  id: 'part-demo-001',
                  fullName: 'Aïssatou Diop',
                  age: 22,
                  region: 'Dakar',
                  youthStructure: 'Conseil Régional de la Jeunesse',
                  idCode: 'ODD-2026-00842',
                  xp: 1450,
                  badges: ['Inscrit ODD Trek', 'Premier Checkpoint', 'Expert SR'],
                  completedCheckpoints: [1, 2, 3, 4],
                  registeredAt: new Date().toISOString(),
                  synced: true,
                }}
                checkpoints={checkpoints}
              />
            </PageTransition>
          ) : activeTab === 'settings' ? (
            <PageTransition key="settings" viewKey="settings">
              <ParticipantSettingsView
                participant={participant || {
                  id: 'part-demo-001',
                  fullName: 'Aïssatou Diop',
                  age: 22,
                  region: 'Dakar',
                  youthStructure: 'Conseil Régional de la Jeunesse',
                  idCode: 'ODD-2026-00842',
                  xp: 1450,
                  badges: ['Inscrit ODD Trek', 'Premier Checkpoint', 'Expert SR'],
                  completedCheckpoints: [1, 2, 3, 4],
                  registeredAt: new Date().toISOString(),
                  synced: true,
                }}
                onLogout={handleLogout}
              />
            </PageTransition>
          ) : activeTab === 'visitor' ? (
            <PageTransition key="visitor" viewKey="visitor">
              <VisitorView
                checkpoints={checkpoints}
                onNavigateToRegister={() => setActiveTab('register')}
                onNavigateToLogin={() => setActiveTab('login')}
                onNavigateToOnboarding={() => setActiveTab('onboarding')}
                onOpenAIChat={() => setIsAIChatOpen(true)}
              />
            </PageTransition>
          ) : activeTab === 'scan' ? (
            <PageTransition key="scan" viewKey="scan">
              <ScanQRView
                checkpoints={checkpoints}
                onValidateCheckpoint={handleValidateCheckpoint}
              />
            </PageTransition>
          ) : activeTab === 'map' ? (
            <PageTransition key="map" viewKey="map">
              <TrekMapView
                checkpoints={checkpoints}
                onSelectCheckpoint={(id) => {
                  setSelectedCheckpointId(id);
                  setActiveTab('home');
                }}
              />
            </PageTransition>
          ) : activeTab === 'catalog' ? (
            <PageTransition key="catalog" viewKey="catalog">
              <ODDCatalogView
                checkpoints={checkpoints}
                onSelectCheckpoint={(id) => {
                  setSelectedCheckpointId(id);
                  setActiveTab('home');
                }}
              />
            </PageTransition>
          ) : activeTab === 'leaderboard' ? (
            <PageTransition key="leaderboard" viewKey="leaderboard">
              <LeaderboardView currentParticipant={participant} />
            </PageTransition>
          ) : activeTab === 'quiz' ? (
            <PageTransition key="quiz" viewKey="quiz">
              <CheckpointDetailView
                checkpoint={currentCheckpoint}
                trekProgressPercent={trekProgressPercent}
                onLaunchQuiz={handleLaunchQuiz}
                onSelectCheckpoint={(id) => setSelectedCheckpointId(id)}
                allCheckpoints={checkpoints}
              />
            </PageTransition>
          ) : activeTab === 'admin' ? (
            <PageTransition key="admin" viewKey="admin">
              <AdminDashboardView
                checkpoints={checkpoints}
                participant={participant}
                isOnline={isOnline}
                onTriggerSync={triggerManualSync}
              />
            </PageTransition>
          ) : activeTab === 'progress' ? (
            <PageTransition key="progress" viewKey="progress">
              <ProgressMapView
                checkpoints={checkpoints}
                onSelectCheckpoint={(id) => {
                  setSelectedCheckpointId(id);
                  setActiveTab('home');
                }}
                xp={participant?.xp || 1250}
                isOnline={isOnline}
                onTriggerSync={triggerManualSync}
              />
            </PageTransition>
          ) : (
            /* Default 'home' view: Checkpoint Detail View (ODD 3) */
            <PageTransition key="home-default" viewKey="home-default">
              <CheckpointDetailView
                checkpoint={currentCheckpoint}
                trekProgressPercent={trekProgressPercent}
                onLaunchQuiz={handleLaunchQuiz}
                onSelectCheckpoint={(id) => setSelectedCheckpointId(id)}
                allCheckpoints={checkpoints}
              />
            </PageTransition>
          )}
        </AnimatePresence>
      </main>

      {/* Bottom Navigation (Hidden during Onboarding, Registration & Visitor Mode) */}
      {!hideBottomNav && <BottomNav activeTab={activeTab} onTabChange={handleTabChange} currentRole={currentRole} />}

      {/* Floating AI Assistant Trigger Button & Chatbot Modal (hidden during Onboarding) */}
      {activeTab !== 'onboarding' && (
        <AIFloatingButton
          isOpen={isAIChatOpen}
          onClick={() => setIsAIChatOpen(true)}
        />
      )}
      <AIChatModal
        isOpen={isAIChatOpen}
        onClose={() => setIsAIChatOpen(false)}
      />
    </div>
  );
}
