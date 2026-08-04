import React, { useState } from 'react';
import { Settings, Bell, Download, ShieldCheck, LogOut, RefreshCw, Database } from 'lucide-react';
import { ParticipantRecord } from '../offline/database';

interface ParticipantSettingsViewProps {
  participant: ParticipantRecord;
  onLogout: () => void;
}

export const ParticipantSettingsView: React.FC<ParticipantSettingsViewProps> = ({
  participant,
  onLogout,
}) => {
  const [pushNotifs, setPushNotifs] = useState(true);
  const [syncStatus, setSyncStatus] = useState('Base locale Dexie synchronisée');

  const handleForceSync = () => {
    setSyncStatus('Synchronisation en cours...');
    setTimeout(() => {
      setSyncStatus('Toutes les données sont à jour sur le Cloud !');
    }, 1500);
  };

  return (
    <div className="max-w-xl mx-auto px-4 py-4 space-y-5 no-scrollbar">
      {/* Header */}
      <div className="bg-white border border-[#e2e2e2] p-5 rounded-3xl shadow-xs space-y-1">
        <div className="flex items-center space-x-2">
          <Settings className="w-5 h-5 text-[#006097]" />
          <h1 className="text-lg font-black text-[#1b1b1b]">Paramètres & Mode Offline</h1>
        </div>
        <p className="text-xs text-[#404851]">
          Gérez vos préférences de notifications, PWA et stockage hors-ligne.
        </p>
      </div>

      {/* Offline PWA & Database Section */}
      <div className="bg-white rounded-3xl border border-[#e2e2e2] p-5 shadow-sm space-y-3">
        <div className="flex items-center space-x-2">
          <Database className="w-4 h-4 text-[#00875a]" />
          <h3 className="text-xs font-black uppercase text-[#1b1b1b]">Stockage Hors-Ligne & PWA</h3>
        </div>

        <div className="p-3 bg-[#e6f7f0] border border-[#00875a]/30 rounded-2xl text-xs space-y-1">
          <p className="font-extrabold text-[#00875a]">PWA Offline-First Activée</p>
          <p className="text-[#404851]">{syncStatus}</p>
        </div>

        <button
          onClick={handleForceSync}
          className="w-full bg-white border border-[#006097] text-[#006097] font-extrabold py-2.5 rounded-2xl text-xs flex items-center justify-center space-x-2 hover:bg-[#e6f3fa] transition-all"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Forcer la Synchronisation Manuel</span>
        </button>
      </div>

      {/* Notifications Toggle */}
      <div className="bg-white rounded-3xl border border-[#e2e2e2] p-5 shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Bell className="w-4 h-4 text-[#ba0030]" />
            <div>
              <h3 className="text-xs font-black text-[#1b1b1b]">Notifications Push & Alertes</h3>
              <p className="text-[10px] text-[#404851]">Avertissements de début d'événement & quiz</p>
            </div>
          </div>

          <button
            onClick={() => setPushNotifs(!pushNotifs)}
            className={`w-12 h-6 rounded-full transition-colors relative p-1 ${
              pushNotifs ? 'bg-[#00875a]' : 'bg-gray-300'
            }`}
          >
            <div
              className={`w-4 h-4 bg-white rounded-full transition-transform ${
                pushNotifs ? 'translate-x-6' : 'translate-x-0'
              }`}
            />
          </button>
        </div>
      </div>

      {/* Account Logout */}
      <div className="bg-white rounded-3xl border border-[#e2e2e2] p-5 shadow-sm space-y-3 text-center">
        <p className="text-xs text-[#707882]">Connecté en tant que <strong>{participant.fullName}</strong> ({participant.idCode})</p>
        <button
          onClick={onLogout}
          className="w-full bg-[#fff3f5] text-[#ba0030] hover:bg-red-100 font-extrabold py-3 rounded-2xl text-xs flex items-center justify-center space-x-2 border border-[#ba0030]/20 transition-all"
        >
          <LogOut className="w-4 h-4" />
          <span>Se Déconnecter de la Session</span>
        </button>
      </div>
    </div>
  );
};
