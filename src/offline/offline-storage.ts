import { db, ParticipantRecord, CheckpointRecord, QuizQuestionRecord } from './database';
import { addToSyncQueue } from './sync.queue';

export async function getCurrentParticipant(): Promise<ParticipantRecord | null> {
  const list = await db.participants.toArray();
  return list.length > 0 ? list[0] : null;
}

export async function saveParticipant(participant: ParticipantRecord): Promise<void> {
  await db.participants.put(participant);
  await addToSyncQueue('PARTICIPANT_REGISTER', participant);
}

export async function getCheckpoints(): Promise<CheckpointRecord[]> {
  return await db.checkpoints.orderBy('oddNumber').toArray();
}

export async function getCheckpointById(id: number): Promise<CheckpointRecord | undefined> {
  return await db.checkpoints.get(id);
}

export async function validateCheckpointLocal(checkpointId: number): Promise<{ success: boolean; xpEarned: number; checkpoint?: CheckpointRecord }> {
  const checkpoint = await db.checkpoints.get(checkpointId);
  if (!checkpoint) {
    return { success: false, xpEarned: 0 };
  }

  let xpEarned = 0;
  if (!checkpoint.isCompleted) {
    checkpoint.isCompleted = true;
    checkpoint.completedAt = new Date().toISOString();
    await db.checkpoints.put(checkpoint);
    xpEarned = checkpoint.xpReward || 50;

    // Update participant XP
    const participant = await getCurrentParticipant();
    if (participant) {
      participant.xp = (participant.xp || 0) + xpEarned;
      if (!participant.completedCheckpoints.includes(checkpointId)) {
        participant.completedCheckpoints.push(checkpointId);
      }
      await db.participants.put(participant);
    }

    // Push action to sync queue for server push when online
    await addToSyncQueue('CHECKPOINT_SCAN', {
      participantId: participant?.id || 'unknown',
      checkpointId,
      timestamp: checkpoint.completedAt,
      xpEarned
    });
  }

  return { success: true, xpEarned, checkpoint };
}

export async function getQuizForCheckpoint(checkpointId: number): Promise<QuizQuestionRecord | undefined> {
  return await db.quizzes.where('checkpointId').equals(checkpointId).first();
}

export async function submitQuizAnswerLocal(quizId: string, selectedOptionId: string): Promise<{ isCorrect: boolean; xpEarned: number; correctAnswerId: string }> {
  const quiz = await db.quizzes.get(quizId);
  if (!quiz) {
    return { isCorrect: false, xpEarned: 0, correctAnswerId: '' };
  }

  const isCorrect = quiz.correctAnswerId === selectedOptionId;
  quiz.completed = true;
  quiz.userAnswerId = selectedOptionId;
  await db.quizzes.put(quiz);

  let xpEarned = 0;
  if (isCorrect) {
    xpEarned = quiz.xpReward || 50;
    const participant = await getCurrentParticipant();
    if (participant) {
      participant.xp = (participant.xp || 0) + xpEarned;
      await db.participants.put(participant);
    }
  }

  await addToSyncQueue('QUIZ_SUBMIT', {
    quizId,
    checkpointId: quiz.checkpointId,
    selectedOptionId,
    isCorrect,
    xpEarned,
    timestamp: new Date().toISOString()
  });

  return { isCorrect, xpEarned, correctAnswerId: quiz.correctAnswerId };
}
