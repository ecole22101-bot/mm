import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { X, Star, Heart, CheckCircle2, AlertCircle, ArrowRight, Award, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { QuizQuestionRecord } from '../offline/database';
import { AnimatedCounter } from '../components/motion-ui/AnimatedCounter';
import { StaggerContainer, StaggerItem } from '../components/motion-ui/StaggerContainer';

interface QuizOlympiqueViewProps {
  quiz: QuizQuestionRecord;
  onClose: () => void;
  onSubmitAnswer: (quizId: string, selectedOptionId: string) => Promise<{ isCorrect: boolean; xpEarned: number }>;
}

export const QuizOlympiqueView: React.FC<QuizOlympiqueViewProps> = ({
  quiz,
  onClose,
  onSubmitAnswer,
}) => {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [isCorrect, setIsCorrect] = useState<boolean>(false);
  const [xpEarned, setXpEarned] = useState<number>(0);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const handleSelectOption = (id: string) => {
    if (isSubmitted) return;
    setSelectedOption(id);
  };

  const handleSubmit = async () => {
    if (!selectedOption || isSubmitted || isSubmitting) return;

    setIsSubmitting(true);
    const result = await onSubmitAnswer(quiz.id, selectedOption);

    setIsSubmitted(true);
    setIsCorrect(result.isCorrect);
    setXpEarned(result.xpEarned);
    setIsSubmitting(false);

    if (result.isCorrect) {
      // Trigger festive celebratory confetti explosion
      confetti({
        particleCount: 90,
        spread: 75,
        origin: { y: 0.6 },
        colors: ['#006097', '#ffba4b', '#00875a', '#ba0030'],
      });
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-4 space-y-4">
      {/* Quiz Top Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl p-4 border border-[#e2e2e2] shadow-sm relative overflow-hidden"
      >
        <div className="olympic-gradient-bar absolute top-0 left-0 right-0 h-1" />

        <div className="flex items-center justify-between pt-1">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-[#f3f3f3] text-[#1b1b1b] flex items-center justify-center hover:bg-[#e2e2e2] transition-colors"
          >
            <X className="w-5 h-5" />
          </motion.button>

          <h2 className="text-lg font-extrabold text-[#006097] tracking-tight flex items-center space-x-1.5">
            <Sparkles className="w-4 h-4 text-[#ffba4b]" />
            <span>Quiz Olympique</span>
          </h2>

          <div className="bg-[#e6f3fa] border border-[#006097]/30 text-[#006097] px-3 py-1 rounded-full text-xs font-extrabold flex items-center space-x-1">
            <Star className="w-3.5 h-3.5 fill-current text-[#ffba4b]" />
            <span>+{quiz.xpReward || 20} XP</span>
          </div>
        </div>
      </motion.div>

      {/* Main Question Box */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="bg-white rounded-3xl p-6 border border-[#e2e2e2] shadow-sm text-center space-y-3"
      >
        <motion.div
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-14 h-14 rounded-full bg-[#006097] text-white flex items-center justify-center mx-auto shadow-md"
        >
          <Heart className="w-7 h-7 fill-current text-white" />
        </motion.div>

        <h1 className="text-xl font-extrabold text-[#1b1b1b] leading-tight">
          {quiz.question}
        </h1>

        <p className="text-xs text-[#404851]">
          {quiz.subText}
        </p>
      </motion.div>

      {/* Choice Options List */}
      <StaggerContainer className="space-y-3">
        {quiz.options.map((option) => {
          const isSelected = selectedOption === option.id;
          const isCorrectOption = option.id === quiz.correctAnswerId;

          let cardStyle = "bg-white border-[#e2e2e2] text-[#1b1b1b]";
          let badgeStyle = "bg-[#e2e2e2] text-[#1b1b1b]";

          if (isSubmitted) {
            if (isCorrectOption) {
              cardStyle = "bg-[#e6f7f0] border-2 border-[#00875a] text-[#00875a]";
              badgeStyle = "bg-[#00875a] text-white";
            } else if (isSelected && !isCorrect) {
              cardStyle = "bg-[#ffdad6] border-2 border-[#ba0030] text-[#ba0030]";
              badgeStyle = "bg-[#ba0030] text-white";
            }
          } else if (isSelected) {
            cardStyle = "bg-[#e6f3fa] border-2 border-[#006097] text-[#006097] shadow-sm";
            badgeStyle = "bg-[#006097] text-white";
          }

          return (
            <StaggerItem
              key={option.id}
              onClick={() => handleSelectOption(option.id)}
            >
              <div
                className={`w-full p-4 rounded-2xl border text-left flex items-center space-x-3 transition-all cursor-pointer ${cardStyle}`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center font-extrabold text-xs shrink-0 ${badgeStyle}`}
                >
                  {option.id}
                </div>
                <span className="text-sm font-semibold leading-snug flex-1">
                  {option.text}
                </span>
                {isSubmitted && isCorrectOption && (
                  <CheckCircle2 className="w-5 h-5 text-[#00875a] shrink-0" />
                )}
                {isSubmitted && isSelected && !isCorrect && (
                  <AlertCircle className="w-5 h-5 text-[#ba0030] shrink-0" />
                )}
              </div>
            </StaggerItem>
          );
        })}
      </StaggerContainer>

      {/* Submit / Result Action Footer */}
      <AnimatePresence mode="wait">
        {!isSubmitted ? (
          <motion.div
            key="submit-btn"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.button
              whileHover={selectedOption ? { scale: 1.02 } : {}}
              whileTap={selectedOption ? { scale: 0.98 } : {}}
              onClick={handleSubmit}
              disabled={!selectedOption || isSubmitting}
              className={`w-full font-extrabold py-3.5 px-6 rounded-2xl flex items-center justify-center space-x-2 shadow-md transition-all ${
                selectedOption
                  ? 'bg-[#006097] hover:bg-[#007abd] text-white cursor-pointer'
                  : 'bg-[#e2e2e2] text-[#707882] cursor-not-allowed'
              }`}
            >
              <span>{isSubmitting ? 'Validation...' : 'Valider ma réponse'}</span>
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </motion.div>
        ) : (
          <motion.div
            key="result-card"
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="bg-white rounded-2xl p-5 border border-[#e2e2e2] text-center space-y-3 shadow-lg"
          >
            {isCorrect ? (
              <div className="space-y-1">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', damping: 12 }}
                  className="w-12 h-12 rounded-full bg-[#e6f7f0] text-[#00875a] flex items-center justify-center mx-auto text-2xl"
                >
                  <CheckCircle2 className="w-8 h-8" />
                </motion.div>
                <h3 className="text-lg font-extrabold text-[#00875a]">
                  Excellente réponse ! +<AnimatedCounter value={xpEarned} /> XP
                </h3>
                <p className="text-xs text-[#404851]">
                  Votre résultat a été enregistré localement et sera synchronisé.
                </p>
              </div>
            ) : (
              <div className="space-y-1">
                <div className="w-12 h-12 rounded-full bg-[#ffdad6] text-[#ba0030] flex items-center justify-center mx-auto">
                  <AlertCircle className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-extrabold text-[#ba0030]">
                  Réponse incorrecte
                </h3>
                <p className="text-xs text-[#404851]">
                  La bonne réponse était l'option <strong className="text-[#006097]">{quiz.correctAnswerId}</strong>. Continuez d'explorer les checkpoints !
                </p>
              </div>
            )}

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onClose}
              className="w-full bg-[#1b1b1b] hover:bg-black text-white font-extrabold py-3 px-4 rounded-xl text-xs uppercase tracking-wider"
            >
              Continuer la randonnée
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
