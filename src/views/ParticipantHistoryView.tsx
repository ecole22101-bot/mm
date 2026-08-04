import React from 'react';
import { Clock, CheckCircle2, Award, Sparkles, MapPin } from 'lucide-react';
import { ParticipantRecord, CheckpointRecord } from '../offline/database';

interface ParticipantHistoryViewProps {
  participant: ParticipantRecord;
  checkpoints: CheckpointRecord[];
}

export const ParticipantHistoryView: React.FC<ParticipantHistoryViewProps> = ({
  participant,
  checkpoints,
}) => {
  const completedIds = participant.completedCheckpoints || [1, 2, 3];

  const historyEvents = [
    { type: 'CHECKPOINT', title: 'Checkpoint #3 Validé : Bonne Santé & Bien-Être (ODD 3)', xp: '+50 XP', time: 'Aujourd\'hui 10:15' },
    { type: 'QUIZ', title: 'Quiz Santé Reproductive réussi (Score 100%)', xp: '+25 XP', time: 'Aujourd\'hui 09:40' },
    { type: 'CHECKPOINT', title: 'Checkpoint #2 Validé : Faim "Zéro" (ODD 2)', xp: '+50 XP', time: 'Aujourd\'hui 09:10' },
    { type: 'CHECKPOINT', title: 'Checkpoint #1 Validé : Pas de Pauvreté (ODD 1)', xp: '+50 XP', time: 'Aujourd\'hui 08:35' },
    { type: 'BADGE', title: 'Badge Numérique "Inscrit ODD Trek" Débloqué', xp: 'Badge', time: 'Aujourd\'hui 08:00' },
  ];

  return (
    <div className="max-w-xl mx-auto px-4 py-4 space-y-5 no-scrollbar">
      {/* Header */}
      <div className="bg-white border border-[#e2e2e2] p-5 rounded-3xl shadow-xs space-y-1">
        <div className="flex items-center space-x-2">
          <Clock className="w-5 h-5 text-[#006097]" />
          <h1 className="text-lg font-black text-[#1b1b1b]">Historique des Activités</h1>
        </div>
        <p className="text-xs text-[#404851]">
          Consultez l'historique complet de vos checkpoints validés, quiz réalisés et badges accumulés.
        </p>
      </div>

      {/* Timeline Events */}
      <div className="bg-white rounded-3xl border border-[#e2e2e2] p-5 shadow-sm space-y-4">
        <div className="space-y-3 relative border-l-2 border-[#006097]/30 ml-3 pl-4">
          {historyEvents.map((ev, idx) => (
            <div key={idx} className="relative space-y-0.5">
              <div className="absolute -left-[23px] top-1.5 w-3.5 h-3.5 rounded-full bg-[#006097] border-2 border-white shadow-xs" />
              <div className="bg-[#f9f9f9] border border-[#e2e2e2] p-3.5 rounded-2xl flex items-center justify-between">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-[10px] font-black bg-[#e6f3fa] text-[#006097] px-2 py-0.5 rounded-md uppercase">
                      {ev.type}
                    </span>
                    <span className="text-[10px] text-[#707882]">{ev.time}</span>
                  </div>
                  <h4 className="text-xs font-black text-[#1b1b1b] mt-1">{ev.title}</h4>
                </div>
                <span className="text-xs font-black text-[#00875a] bg-[#e6f7f0] px-2.5 py-1 rounded-full whitespace-nowrap">
                  {ev.xp}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
