import React, { useState } from 'react';
import { User, QrCode, ArrowRight, KeyRound, ShieldCheck, UserCheck, Radio, Settings } from 'lucide-react';
import { ParticipantRecord } from '../offline/database';
import { offlineService } from '../features/offline/services/offline.service';
import { UserRole } from '../components/RoleSwitcher';

interface LoginViewProps {
  onLoginSuccess: (participant: ParticipantRecord, role: UserRole) => void;
  onNavigateToRegister: () => void;
}

export const LoginView: React.FC<LoginViewProps> = ({
  onLoginSuccess,
  onNavigateToRegister,
}) => {
  const [selectedRole, setSelectedRole] = useState<UserRole>('participant');
  const [idCode, setIdCode] = useState('');
  const [fullName, setFullName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const roles = [
    {
      id: 'participant' as UserRole,
      label: 'Participant',
      desc: 'Jeune inscrit à l’événement (Accès badge, parcours, quiz, XP)',
      icon: '🏃',
      color: 'border-[#006097] bg-[#e6f3fa]',
    },
    {
      id: 'volunteer' as UserRole,
      label: 'Bénévole / Terrain',
      desc: 'Animateur terrain (Contrôle badges, validation checkpoints & urgences)',
      icon: '🦺',
      color: 'border-[#00875a] bg-[#e6f7f0]',
    },
    {
      id: 'event_admin' as UserRole,
      label: 'Admin Événement',
      desc: 'Organisateur (Supervision dashboard, participants & contenus)',
      icon: '🛡️',
      color: 'border-[#ffba4b] bg-[#fff8eb]',
    },
    {
      id: 'super_admin' as UserRole,
      label: 'Super Administrateur',
      desc: 'Responsable technique (Configuration globale, logs & sauvegardes)',
      icon: '⚡',
      color: 'border-[#1b1b1b] bg-[#f0f0f0]',
    },
  ];

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg('');

    try {
      const existing = await offlineService.getCurrentParticipant();
      
      let participant: ParticipantRecord;
      if (existing && (idCode.trim() === existing.idCode || fullName.trim().toLowerCase() === existing.fullName.toLowerCase())) {
        participant = existing;
      } else {
        const cleanName = fullName.trim() || 'Papa Malick';
        const code = idCode.trim().toUpperCase() || 'ODD-2026-00842';
        participant = {
          id: existing ? existing.id : 'participant-842',
          fullName: cleanName,
          age: 20,
          region: 'Dakar',
          youthStructure: 'Club Jeunesse ODD UNFPA',
          idCode: code,
          xp: existing ? existing.xp : 1250,
          badges: existing ? existing.badges : ['Badge Numérique ODD', 'Inscrit ODD Trek'],
          completedCheckpoints: existing ? existing.completedCheckpoints : [1, 2, 3],
          registeredAt: new Date().toISOString(),
          synced: true,
        };
        await offlineService.saveParticipant(participant);
      }

      setTimeout(() => {
        setIsSubmitting(false);
        onLoginSuccess(participant, selectedRole);
      }, 500);
    } catch (err) {
      console.error(err);
      setIsSubmitting(false);
      setErrorMsg('Erreur lors de la connexion. Veuillez réessayer.');
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-3 space-y-4 no-scrollbar overflow-hidden">
      {/* Top Header Logo */}
      <div className="flex items-center justify-center space-x-2 pt-1 pb-1">
        <div className="w-8 h-8 rounded-xl bg-[#006097] text-white flex items-center justify-center font-extrabold text-sm shadow-xs">
          🏆
        </div>
        <span className="text-xl font-extrabold text-[#006097] tracking-tight">
          UNFPA <span className="text-[#1b1b1b]">Connect</span>
        </span>
      </div>

      {/* Hero Header Banner */}
      <div className="relative rounded-2xl overflow-hidden border border-[#e2e2e2] shadow-xs bg-[#f4f8fa] h-28 flex items-center justify-center p-3">
        <img
          src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=800&auto=format&fit=crop"
          alt="UNFPA Connect Login"
          className="absolute inset-0 w-full h-full object-cover opacity-85"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/30" />

        <div className="absolute top-2.5 left-3 text-[10px] font-extrabold text-white bg-[#006097]/90 px-2.5 py-0.5 rounded-md backdrop-blur-xs">
          Authentification Unique
        </div>
        <div className="absolute top-2.5 right-3">
          <span className="bg-[#00875a] text-white text-[9px] font-extrabold px-2 py-0.5 rounded-full shadow-xs uppercase">
            Connexion
          </span>
        </div>

        <div className="relative z-10 text-center text-white space-y-0.5">
          <KeyRound className="w-6 h-6 text-[#ffba4b] mx-auto mb-1" />
          <p className="text-xs font-bold">Sélectionnez votre profil & identifiants</p>
        </div>
      </div>

      {/* Login Form Card */}
      <div className="bg-white rounded-2xl p-5 border border-[#e2e2e2] shadow-md space-y-4">
        <div className="text-center space-y-1">
          <h1 className="text-xl font-black text-[#1b1b1b] tracking-tight">Connexion à l'Espace Rôle</h1>
          <p className="text-[11px] text-[#404851] max-w-xs mx-auto leading-relaxed">
            Choisissez votre profil pour accéder à votre espace de travail.
          </p>
        </div>

        {errorMsg && (
          <div className="bg-red-50 border border-red-200 text-red-700 text-xs p-2.5 rounded-xl text-center font-semibold">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          {/* Mandatory Profile / Role Choice */}
          <div className="space-y-2">
            <label className="block text-[11px] font-extrabold text-[#1b1b1b] uppercase tracking-wider">
              1. Choisissez votre Profil (Obligatoire)
            </label>

            <div className="grid grid-cols-1 gap-2">
              {roles.map((r) => {
                const isSelected = selectedRole === r.id;
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setSelectedRole(r.id)}
                    className={`p-3 rounded-2xl text-left border-2 transition-all flex items-start space-x-3 ${
                      isSelected
                        ? `${r.color} shadow-sm ring-2 ring-[#006097]`
                        : 'border-[#e2e2e2] bg-white hover:bg-[#f9f9f9]'
                    }`}
                  >
                    <span className="text-xl flex-shrink-0 mt-0.5">{r.icon}</span>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-black text-[#1b1b1b]">{r.label}</span>
                        {isSelected && (
                          <span className="text-[10px] font-extrabold bg-[#006097] text-white px-2 py-0.5 rounded-full">
                            Sélectionné
                          </span>
                        )}
                      </div>
                      <p className="text-[10px] text-[#404851] leading-tight mt-0.5">{r.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Credentials Section */}
          <div className="space-y-3 pt-2 border-t border-[#f0f0f0]">
            <label className="block text-[11px] font-extrabold text-[#1b1b1b] uppercase tracking-wider">
              2. Vos Identifiants
            </label>

            {/* Identifiant Code ODD */}
            <div className="space-y-1">
              <label className="block text-[11px] font-extrabold text-[#1b1b1b]">
                Code d'accès / Identifiant
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#707882]">
                  <QrCode className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  value={idCode}
                  onChange={(e) => setIdCode(e.target.value)}
                  placeholder="Ex: ODD-2026-00842"
                  className="w-full pl-9 pr-3 py-2.5 bg-white border border-[#bfc7d2] rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#006097] focus:border-transparent transition-all uppercase"
                />
              </div>
            </div>

            {/* Nom complet */}
            <div className="space-y-1">
              <label className="block text-[11px] font-extrabold text-[#1b1b1b]">
                Nom complet (ou Prénom)
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#707882]">
                  <User className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Ex: Papa Malick Diallo"
                  className="w-full pl-9 pr-3 py-2.5 bg-white border border-[#bfc7d2] rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#006097] focus:border-transparent transition-all"
                />
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full mt-2 bg-[#006097] hover:bg-[#007abd] active:scale-[0.98] text-white font-extrabold py-3.5 px-5 rounded-2xl flex items-center justify-center space-x-2 shadow-md transition-all text-xs"
          >
            <span>{isSubmitting ? 'Connexion en cours...' : 'Accéder à mon espace'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="text-center pt-2 border-t border-[#f0f0f0]">
          <button
            type="button"
            onClick={onNavigateToRegister}
            className="text-[11px] font-bold text-[#404851] hover:text-[#006097]"
          >
            Nouveau participant ? <span className="text-[#006097] font-extrabold underline">S'inscrire</span>
          </button>
        </div>
      </div>
    </div>
  );
};

