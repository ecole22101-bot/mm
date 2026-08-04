import Dexie, { Table } from 'dexie';

export interface ParticipantRecord {
  id: string;
  fullName: string;
  age: number | string;
  region: string;
  youthStructure: string;
  idCode: string;
  xp: number;
  badges: string[];
  completedCheckpoints: number[];
  registeredAt: string;
  synced: boolean;
  avatarUrl?: string;
  teamName?: string;
  clubName?: string;
  completedQuizIds?: string[];
  completedChallengeIds?: string[];
  notifications?: {
    id: string;
    title: string;
    body: string;
    date: string;
    read: boolean;
    type: 'info' | 'success' | 'alert';
  }[];
}

export interface CheckpointRecord {
  id: number;
  oddNumber: number;
  title: string;
  subtitle: string;
  description: string;
  whyImportant: string;
  fact: string;
  imageUrl: string;
  xpReward: number;
  isCompleted: boolean;
  completedAt?: string;
  lat?: number;
  lng?: number;
}

export interface QuizQuestionRecord {
  id: string;
  checkpointId: number;
  oddNumber: number;
  question: string;
  subText: string;
  options: { id: string; text: string }[];
  correctAnswerId: string;
  xpReward: number;
  completed?: boolean;
  userAnswerId?: string;
}

export interface SyncQueueItem {
  id?: number;
  type: 'CHECKPOINT_SCAN' | 'QUIZ_SUBMIT' | 'PARTICIPANT_REGISTER' | 'XP_UPDATE';
  data: any;
  status: 'PENDING' | 'SENDING' | 'SUCCESS' | 'FAILED';
  createdAt: string;
  error?: string;
}

export class ConnectedWalkDatabase extends Dexie {
  participants!: Table<ParticipantRecord, string>;
  checkpoints!: Table<CheckpointRecord, number>;
  quizzes!: Table<QuizQuestionRecord, string>;
  sync_queue!: Table<SyncQueueItem, number>;

  constructor() {
    super('UNFPA_Connected_Walk_DB');
    this.version(1).stores({
      participants: 'id, idCode, synced',
      checkpoints: 'id, oddNumber, isCompleted',
      quizzes: 'id, checkpointId, oddNumber',
      sync_queue: '++id, type, status, createdAt',
    });
  }
}

export const db = new ConnectedWalkDatabase();
