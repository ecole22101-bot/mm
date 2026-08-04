import React, { useState } from 'react';
import { Award, CheckCircle2, Lock, Sparkles, Trophy, Star, Gift, MapPin, Target, Flag, LucideIcon } from 'lucide-react';
import { ParticipantRecord, CheckpointRecord } from '../offline/database';

interface ChallengeItem {
  id: string;
  title: string;
  desc: string;
  progress: string;
  isCompleted: boolean;
  xp: number;
  badge: string;
  icon: LucideIcon;
}

interface ParticipantChallengesViewProps {
  participant: ParticipantRecord;
  checkpoints: CheckpointRecord[];
  onClaimReward?: (xpAmount: number, badgeName: string) => void;
}

export const ParticipantChallengesView: React.FC<ParticipantChallengesViewProps> = ({
  participant,
  checkpoints,
  onClaimReward,
}) => {
  const completedCheckpointsCount = participant.completedCheckpoints?.length || 0;
  const completedQuizCount = participant.completedQuizIds?.length || 6;
  const [claimedList, setClaimedList] = useState<string[]>([]);

  const challenges: ChallengeItem[] = [
    {
      id: 'c1',
      title: 'Grand Randonneur ODD',
      desc: 'Validez les 17 checkpoints du parcours à la Place du Souvenir.',
      progress: `${completedCheckpointsCount} / 17`,
      isCompleted: completedCheckpointsCount >= 17,
      xp: 150,
      badge: 'Grand Randonneur ODD',
      icon: MapPin,
    },
    {
      id: 'c2',
      title: 'Tri-Champion SR / VBG / ODD',
      desc: 'Répondez à au moins un quiz dans chacune des 3 catégories d\'Olympiades.',
      progress: `${completedQuizCount >= 3 ? 3 : completedQuizCount} / 3`,
      isCompleted: completedQuizCount >= 3,
      xp: 100,
      badge: 'Tri-Champion Olympiades',
      icon: Sparkles,
    },
    {
      id: 'c3',
      title: 'Sans-Faute Érudit',
      desc: 'Obtenez 100% de bonnes réponses sur une série de 5 questions.',
      progress: '1 / 1',
      isCompleted: true,
      xp: 75,
      badge: 'Expert Sans-Faute',
      icon: Target,
    },
    {
      id: 'c4',
      title: 'Finisher 5 KM Connected Walk',
      desc: 'Parcourez la totalité de la marche citoyenne de 5 km.',
      progress: completedCheckpointsCount >= 17 ? '5.0 / 5.0 km' : '2.4 / 5.0 km',
      isCompleted: completedCheckpointsCount >= 17,
      xp: 200,
      badge: 'Finisher Official',
      icon: Flag,
    },
  ];

  const handleClaim = (cId: string, xp: number, badge: string) => {
    setClaimedList([...claimedList, cId]);
    if (onClaimReward) {
      onClaimReward(xp, badge);
    }
  };

  return (
    <div className="max-w-xl mx-auto px-4 py-4 space-y-5 no-scrollbar">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#ffba4b] to-[#ffa91f] text-[#1b1b1b] p-5 rounded-3xl shadow-md space-y-1">
        <div className="flex items-center space-x-2">
          <Award className="w-6 h-6 text-[#1b1b1b]" />
          <h1 className="text-xl font-black">Mes Défis & Missions Citoyennes</h1>
        </div>
        <p className="text-xs font-semibold text-[#404851]">
          Relevez les défis pour débloquer des points XP bonus et des badges exclusifs.
        </p>
      </div>

      {/* Challenges List */}
      <div className="space-y-3">
        {challenges.map((c) => {
          const isClaimed = claimedList.includes(c.id);
          const IconComp = c.icon;

          return (
            <div
              key={c.id}
              className={`p-4 rounded-3xl border transition-all space-y-3 ${
                c.isCompleted ? 'bg-white border-[#00875a] shadow-sm' : 'bg-[#f9f9f9] border-[#e2e2e2]'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-2xl bg-[#e6f3fa] text-[#006097] flex items-center justify-center font-bold">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-black text-[#1b1b1b]">{c.title}</h3>
                    <p className="text-xs text-[#404851]">{c.desc}</p>
                  </div>
                </div>

                <span className="text-xs font-black text-[#00875a] bg-[#e6f7f0] px-2.5 py-1 rounded-full whitespace-nowrap">
                  +{c.xp} XP
                </span>
              </div>

              <div className="flex items-center justify-between text-xs pt-1 border-t border-[#f0f0f0]">
                <span className="font-semibold text-[#707882]">Progression: <strong>{c.progress}</strong></span>

                {c.isCompleted ? (
                  isClaimed ? (
                    <span className="text-[#00875a] font-black flex items-center space-x-1">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Récompense Réclamée</span>
                    </span>
                  ) : (
                    <button
                      onClick={() => handleClaim(c.id, c.xp, c.badge)}
                      className="bg-[#00875a] hover:bg-[#00704a] text-white font-extrabold px-3 py-1.5 rounded-xl shadow-xs text-xs flex items-center space-x-1"
                    >
                      <Gift className="w-3.5 h-3.5" />
                      <span>Réclamer +{c.xp} XP</span>
                    </button>
                  )
                ) : (
                  <span className="text-gray-400 font-bold flex items-center space-x-1">
                    <Lock className="w-3.5 h-3.5" />
                    <span>En cours</span>
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
