export interface User {
  id: string;
  email: string;
  username: string;
  avatar?: string;
  role?: string;
  xp?: number;
  level?: number;
  streak?: number;
  createdAt: string;
}

export interface Language {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  color: string;
  difficulty: string;
  useCases: string[];
  strengths: string[];
  totalLessons: number;
  completedLessons: number;
  progress: number;
}

export interface LanguageDetail extends Language {
  modules: Module[];
}

export interface Module {
  id: string;
  title: string;
  description?: string;
  order: number;
  lessons: LessonSummary[];
}

export interface LessonSummary {
  id: string;
  title: string;
  order: number;
  type: string;
  exerciseCount: number;
  completed: boolean;
}

export interface Lesson {
  id: string;
  title: string;
  content: string;
  type: string;
  completed: boolean;
  exercises: Exercise[];
  module: {
    id: string;
    title: string;
    language: {
      id: string;
      name: string;
      slug: string;
      color: string;
    };
    lessons: { id: string; title: string; order: number }[];
  };
}

export interface Exercise {
  id: string;
  type: "quiz" | "code" | "fill-blank" | "output-predict";
  prompt: string;
  description?: string;
  options?: string;
  answer?: string;
  starterCode?: string;
  language?: string;
  difficulty: string;
  submissions: Submission[];
}

export interface Submission {
  id: string;
  code?: string;
  answer?: string;
  output?: string;
  correct: boolean;
  submittedAt: string;
}

export interface Note {
  id: string;
  languageId: string;
  title: string;
  content: string;
  updatedAt: string;
  createdAt: string;
  language?: {
    name: string;
    slug: string;
    color: string;
  };
}

export interface Profile {
  user: User;
  stats: {
    completedLessons: number;
    totalLessons: number;
    completedExercises: number;
    totalExercises: number;
    notesCount: number;
    overallProgress: number;
  };
  languageProgress: {
    languageId: string;
    name: string;
    slug: string;
    color: string;
    icon: string;
    totalLessons: number;
    completedLessons: number;
    progress: number;
  }[];
  recentActivity: {
    lessonTitle: string;
    languageName: string;
    languageSlug: string;
    completedAt: string;
  }[];
}

export interface RunResult {
  output: string;
  error?: string;
  exitCode: number;
  correct?: boolean;
}

// ═══════════════════════════════════════════════════════════════════════
//  NEW FEATURE TYPES
// ═══════════════════════════════════════════════════════════════════════

export interface Flashcard {
  id: string;
  languageId: string;
  front: string;
  back: string;
  interval: number;
  easeFactor: number;
  nextReview: string;
  language?: { name: string; slug: string; color: string };
}

export interface Classroom {
  id: string;
  name: string;
  description?: string;
  inviteCode: string;
  teacher?: { id: string; username: string };
  _count?: { members: number; assignments: number };
  members?: ClassroomMember[];
  assignments?: Assignment[];
}

export interface ClassroomMember {
  id: string;
  user: { id: string; username: string; avatar?: string };
  joinedAt: string;
}

export interface Assignment {
  id: string;
  title: string;
  description?: string;
  dueDate?: string;
  exercises: { exercise: Exercise }[];
  _count?: { submissions: number };
}

export interface Exam {
  id: string;
  title: string;
  description?: string;
  timeLimit: number;
  passThreshold: number;
  isPractice: boolean;
  language?: { name: string; slug: string; color: string };
  questions?: ExamQuestion[];
  _count?: { questions: number; attempts: number };
  bestAttempt?: { score: number; passed: boolean } | null;
}

export interface ExamQuestion {
  id: string;
  order: number;
  points: number;
  exercise: Exercise;
}

export interface ExamAttempt {
  id: string;
  score?: number;
  passed?: boolean;
  startedAt: string;
  finishedAt?: string;
  answers?: { exerciseId: string; answer: string; correct: boolean }[];
}

export interface Certificate {
  id: string;
  title: string;
  issueDate: string;
  publicId: string;
}

export interface Achievement {
  id: string;
  key: string;
  title: string;
  description: string;
  icon: string;
  xpReward: number;
  earned: boolean;
  earnedAt?: string;
}

export interface Notification {
  id: string;
  type: string;
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
}

export interface StudySessionStats {
  totalMinutes: number;
  totalSessions: number;
  weekMinutes: number;
  weekSessions: number;
}

export interface BookmarkItem {
  id: string;
  lessonId: string;
  lessonTitle: string;
  languageName: string;
  languageSlug: string;
  languageColor: string;
  languageIcon: string;
  createdAt: string;
}

export interface DailyChallenge {
  id: string;
  date: string;
  title: string;
  prompt: string;
  language: string;
  answer: string;
  difficulty: string;
}
