import {
  getCheckpoints,
  getCheckpointById,
  validateCheckpointLocal,
  getCurrentParticipant,
  saveParticipant,
  getQuizForCheckpoint,
  submitQuizAnswerLocal,
} from '../../../offline/offline-storage';

export const offlineService = {
  getCheckpoints,
  getCheckpointById,
  validateCheckpoint: validateCheckpointLocal,
  getCurrentParticipant,
  saveParticipant,
  getQuizForCheckpoint,
  submitQuizAnswer: submitQuizAnswerLocal,
};
