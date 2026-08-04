import React from 'react';
import { Shield, HelpCircle, ArrowRight, CheckCircle2 } from 'lucide-react';
import { CheckpointRecord } from '../offline/database';

interface CheckpointDetailViewProps {
  checkpoint: CheckpointRecord;
  trekProgressPercent: number;
  onLaunchQuiz: (checkpointId: number) => void;
  onSelectCheckpoint?: (id: number) => void;
  allCheckpoints?: CheckpointRecord[];
}

export const CheckpointDetailView: React.FC<CheckpointDetailViewProps> = ({
  checkpoint,
  trekProgressPercent,
  onLaunchQuiz,
  onSelectCheckpoint,
  allCheckpoints = [],
}) => {
  return (
    <div className="max-w-md mx-auto px-4 py-4 space-y-4">
      {/* Trek Progress Bar matching Screenshot 1 */}
      <div className="bg-white rounded-xl p-4 border border-[#e2e2e2] shadow-xs">
        <div className="flex items-center justify-between text-xs font-bold mb-2">
          <span className="text-[#1b1b1b]">Progression du Trek</span>
          <span className="text-[#006097]">{trekProgressPercent}%</span>
        </div>
        <div className="w-full bg-[#f3f3f3] h-2.5 rounded-full overflow-hidden">
          <div
            className="bg-[#006097] h-full rounded-full transition-all duration-500"
            style={{ width: `${trekProgressPercent}%` }}
          />
        </div>
      </div>

      {/* Hero Checkpoint Card matching Screenshot 1 */}
      <div className="relative rounded-3xl overflow-hidden shadow-lg border border-[#e2e2e2] h-72 flex flex-col justify-end p-6 text-white">
        <img
          src={checkpoint.imageUrl}
          alt={checkpoint.title}
          className="absolute inset-0 w-full h-full object-cover brightness-[0.65]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

        <div className="relative z-10 space-y-2">
          <div className="inline-flex items-center space-x-1.5 bg-[#7e5300] text-white text-xs font-extrabold px-3 py-1 rounded-lg uppercase tracking-wider">
            <Shield className="w-3.5 h-3.5 fill-current" />
            <span>ODD {checkpoint.oddNumber}</span>
          </div>

          <h1 className="text-2xl font-extrabold text-white leading-tight">
            {checkpoint.title}
          </h1>

          <p className="text-xs text-white/90 leading-relaxed line-clamp-2">
            {checkpoint.subtitle || checkpoint.description}
          </p>
        </div>
      </div>

      {/* Pourquoi c'est important ? Card matching Screenshot 1 */}
      <div className="bg-white rounded-3xl p-6 border border-[#e2e2e2] border-l-4 border-l-[#00875a] shadow-sm space-y-4">
        <h2 className="text-xl font-extrabold text-[#1b1b1b] leading-tight">
          Pourquoi c'est important ?
        </h2>

        <p className="text-sm text-[#404851] leading-relaxed">
          {checkpoint.whyImportant}
        </p>

        {/* Le saviez-vous ? Callout Box */}
        <div className="bg-[#f3f3f3] rounded-2xl p-4 flex items-start space-x-3">
          <div className="w-10 h-10 rounded-xl bg-[#00875a]/20 text-[#00875a] flex items-center justify-center shrink-0">
            🌱
          </div>
          <div className="space-y-1">
            <h4 className="text-xs font-extrabold text-[#1b1b1b]">
              Le saviez-vous ?
            </h4>
            <p className="text-xs text-[#404851] leading-snug">
              {checkpoint.fact}
            </p>
          </div>
        </div>
      </div>

      {/* Prêt à tester ? Quiz Box matching Screenshot 1 */}
      <div className="bg-white rounded-3xl p-6 border border-[#e2e2e2] shadow-sm text-center space-y-4">
        <div className="w-16 h-16 rounded-full border-2 border-dashed border-[#006097] bg-[#e6f3fa] text-[#006097] flex items-center justify-center mx-auto text-xl">
          <HelpCircle className="w-8 h-8" />
        </div>

        <div className="space-y-1">
          <h2 className="text-xl font-extrabold text-[#1b1b1b]">
            Prêt à tester ?
          </h2>
          <p className="text-xs text-[#404851] px-4">
            Gagnez {checkpoint.xpReward || 50} XP en répondant correctement au quiz de ce checkpoint.
          </p>
        </div>

        <button
          onClick={() => onLaunchQuiz(checkpoint.id)}
          className="w-full bg-[#006097] hover:bg-[#007abd] text-white font-extrabold py-3.5 px-6 rounded-2xl flex items-center justify-center space-x-2 shadow-md transition-all active:scale-[0.98]"
        >
          <span>Lancer le Quiz</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>

      {/* Checkpoint selector carousel for exploring ODDs */}
      {allCheckpoints.length > 0 && onSelectCheckpoint && (
        <div className="pt-2">
          <h3 className="text-xs font-extrabold text-[#404851] uppercase tracking-wider mb-2">
            Autres Checkpoints du Trek
          </h3>
          <div className="flex space-x-2 overflow-x-auto pb-2 scrollbar-none">
            {allCheckpoints.map((cp) => (
              <button
                key={cp.id}
                onClick={() => onSelectCheckpoint(cp.id)}
                className={`px-3 py-2 rounded-xl text-xs font-bold border shrink-0 flex items-center space-x-1.5 transition-all ${
                  cp.id === checkpoint.id
                    ? 'bg-[#006097] text-white border-[#006097]'
                    : cp.isCompleted
                    ? 'bg-[#e6f7f0] text-[#00875a] border-[#00875a]'
                    : 'bg-white text-[#1b1b1b] border-[#e2e2e2]'
                }`}
              >
                {cp.isCompleted && <CheckCircle2 className="w-3.5 h-3.5 text-[#00875a]" />}
                <span>ODD {cp.oddNumber}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
