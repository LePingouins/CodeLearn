export interface User {
  id: string;
  email: string;
  username: string;
  avatar?: string;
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
