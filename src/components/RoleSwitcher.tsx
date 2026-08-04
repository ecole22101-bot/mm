import React from 'react';
import { User, UserCheck, ShieldCheck, Zap, Footprints, Sparkles, Shield } from 'lucide-react';

export type UserRole = 'visitor' | 'participant' | 'volunteer' | 'event_admin' | 'super_admin';

interface RoleSwitcherProps {
  currentRole: UserRole;
  onSelectRole: (role: UserRole) => void;
}

export const RoleSwitcher: React.FC<RoleSwitcherProps> = ({ currentRole, onSelectRole }) => {
  const roles = [
    { id: 'visitor' as UserRole, label: '1. Visiteur (Public)', icon: User, bg: 'bg-slate-100 text-slate-800 border-slate-300' },
    { id: 'participant' as UserRole, label: '2. Participant', icon: Footprints, bg: 'bg-blue-100 text-blue-900 border-blue-300' },
    { id: 'volunteer' as UserRole, label: '3. Bénévole / Terrain', icon: UserCheck, bg: 'bg-emerald-100 text-emerald-900 border-emerald-300' },
    { id: 'event_admin' as UserRole, label: '4. Admin Événement', icon: ShieldCheck, bg: 'bg-amber-100 text-amber-900 border-amber-300' },
    { id: 'super_admin' as UserRole, label: '5. Super Admin', icon: Zap, bg: 'bg-purple-100 text-purple-900 border-purple-300' },
  ];

  return (
    <div className="bg-[#1b1b1b] text-white px-4 py-2 border-b border-gray-800 shadow-md">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
        <div className="flex items-center space-x-2">
          <span className="text-xs font-black uppercase text-[#ffba4b] tracking-wider flex items-center space-x-1">
            <Sparkles className="w-3.5 h-3.5 text-[#ffba4b]" />
            <span>Sélecteur de Rôle (RBAC 5 Profils) :</span>
          </span>
        </div>

        <div className="flex items-center flex-wrap gap-1.5 justify-center sm:justify-end">
          {roles.map((r) => {
            const isSelected = currentRole === r.id;
            const Icon = r.icon;
            return (
              <button
                key={r.id}
                onClick={() => onSelectRole(r.id)}
                className={`px-3 py-1 rounded-xl text-xs font-black transition-all flex items-center space-x-1.5 border ${
                  isSelected
                    ? `${r.bg} ring-2 ring-white scale-105 shadow-md`
                    : 'bg-white/10 text-gray-300 border-white/10 hover:bg-white/20'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{r.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
