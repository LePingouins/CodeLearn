// In Docker (behind Nginx) NEXT_PUBLIC_API_URL="/api" — same-origin, cookies work.
// In local dev (direct ports) set NEXT_PUBLIC_API_URL=http://localhost:4000/api
// in frontend/.env.local OR add BACKEND_URL=http://localhost:4000 to use
// the Next.js dev-server proxy defined in next.config.js.
const API_URL = process.env.NEXT_PUBLIC_API_URL || "/api";

async function request<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string>),
  };

  const res = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
    // Sends the httpOnly session cookie on every request.
    // Works when the frontend and backend share an origin (via Nginx or
    // Next.js' built-in rewrite proxy in dev).
    credentials: "include",
  });

  if (res.status === 401) {
    if (typeof window !== "undefined") {
      const path = window.location.pathname;
      const isPublic =
        path === "/login" ||
        path === "/register" ||
        path === "/" ||
        path.startsWith("/certificates/verify");
      if (!isPublic) {
        window.location.href = "/login";
      }
    }
    throw new Error("Unauthorized");
  }

  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.error || `Request failed: ${res.status}`);
  }

  return res.json();
}

// Auth
export const api = {
  login: (email: string, password: string) =>
    request<{ user: any }>("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }),

  register: (email: string, username: string, password: string, role: "student" | "teacher" = "student") =>
    request<{ user: any }>("/auth/register", {
      method: "POST",
      body: JSON.stringify({ email, username, password, role }),
    }),

  logout: () =>
    request<{ message: string }>("/auth/logout", { method: "POST" }),

  getMe: () => request<{ user: any }>("/auth/me"),

  // Languages
  getLanguages: () => request<any[]>("/languages"),
  getLanguage: (slug: string) => request<any>(`/languages/${slug}`),

  // Lessons
  getLesson: (id: string) => request<any>(`/lessons/${id}`),

  // Exercises
  submitExercise: (exerciseId: string, answer?: string, code?: string) =>
    request<any>("/exercises/submit", {
      method: "POST",
      body: JSON.stringify({ exerciseId, answer, code }),
    }),

  // Code execution
  executeCode: (code: string, language: string, exerciseId?: string) =>
    request<any>("/runner/execute", {
      method: "POST",
      body: JSON.stringify({ code, language, exerciseId }),
    }),

  // Progress
  completeLesson: (lessonId: string) =>
    request<any>("/progress/complete", {
      method: "POST",
      body: JSON.stringify({ lessonId }),
    }),
  trackTime: (lessonId: string, seconds: number) =>
    request<any>("/progress/track-time", {
      method: "POST",
      body: JSON.stringify({ lessonId, seconds }),
    }),

  getProgress: () => request<any>("/progress"),

  // Notes
  getNotes: () => request<any[]>("/notes"),
  getNotesByLanguage: (languageId: string) =>
    request<any[]>(`/notes/language/${languageId}`),
  createNote: (languageId: string, title: string, content: string) =>
    request<any>("/notes", {
      method: "POST",
      body: JSON.stringify({ languageId, title, content }),
    }),
  updateNote: (id: string, title: string, content: string) =>
    request<any>(`/notes/${id}`, {
      method: "PUT",
      body: JSON.stringify({ title, content }),
    }),
  deleteNote: (id: string) =>
    request<any>(`/notes/${id}`, { method: "DELETE" }),

  // Profile
  getProfile: () => request<any>("/profile"),
  updateProfile: (data: { username?: string; email?: string; avatar?: string; currentPassword?: string; newPassword?: string }) =>
    request<any>("/profile", { method: "PUT", body: JSON.stringify(data) }),
  deleteAccount: () => request<any>("/profile", { method: "DELETE" }),
  exportData: () => request<any>("/profile/export"),

  // Bookmarks (server-side)
  getBookmarks: () => request<any[]>("/bookmarks"),
  toggleBookmark: (lessonId: string) =>
    request<any>("/bookmarks", { method: "POST", body: JSON.stringify({ lessonId }) }),
  clearBookmarks: () => request<any>("/bookmarks", { method: "DELETE" }),

  // Flashcards
  getFlashcards: () => request<any[]>("/flashcards"),
  getDueFlashcards: () => request<any[]>("/flashcards/due"),
  createFlashcard: (languageId: string, front: string, back: string) =>
    request<any>("/flashcards", { method: "POST", body: JSON.stringify({ languageId, front, back }) }),
  reviewFlashcard: (flashcardId: string, rating: number) =>
    request<any>("/flashcards/review", { method: "POST", body: JSON.stringify({ flashcardId, rating }) }),
  deleteFlashcard: (id: string) =>
    request<any>(`/flashcards/${id}`, { method: "DELETE" }),

  // Classrooms
  getClassrooms: () => request<any>("/classrooms"),
  createClassroom: (name: string, description?: string) =>
    request<any>("/classrooms", { method: "POST", body: JSON.stringify({ name, description }) }),
  joinClassroom: (inviteCode: string) =>
    request<any>("/classrooms/join", { method: "POST", body: JSON.stringify({ inviteCode }) }),
  getClassroom: (id: string) => request<any>(`/classrooms/${id}`),
  createAssignment: (classroomId: string, title: string, exerciseIds: string[], description?: string, dueDate?: string) =>
    request<any>("/classrooms/assignments", { method: "POST", body: JSON.stringify({ classroomId, title, description, exerciseIds, dueDate }) }),
  submitAssignment: (assignmentId: string) =>
    request<any>(`/classrooms/assignments/${assignmentId}/submit`, { method: "POST" }),
  assignLesson: (classroomId: string, lessonId: string, title?: string, note?: string, dueDate?: string) =>
    request<any>("/classrooms/assign-lesson", { method: "POST", body: JSON.stringify({ classroomId, lessonId, title, note, dueDate }) }),
  getStudentProgress: (classroomId: string) =>
    request<any>(`/classrooms/${classroomId}/students/progress`),
  getGradeBulletin: (classroomId: string) =>
    request<any>(`/classrooms/${classroomId}/grades`),
  removeStudent: (classroomId: string, userId: string) =>
    request<any>(`/classrooms/${classroomId}/members/${userId}`, { method: "DELETE" }),

  // Exams
  getExams: (languageId?: string) => request<any[]>(`/exams${languageId ? `?languageId=${languageId}` : ""}`),
  getExam: (id: string) => request<any>(`/exams/${id}`),
  startExam: (id: string) => request<any>(`/exams/${id}/start`, { method: "POST" }),
  submitExam: (id: string, answers: { exerciseId: string; answer: string }[]) =>
    request<any>(`/exams/${id}/submit`, { method: "POST", body: JSON.stringify({ answers }) }),
  getExamAttempts: (examId: string) => request<any[]>(`/exams/${examId}/attempts`),
  createExam: (data: {
    languageId: string;
    classroomId?: string;
    title: string;
    description?: string;
    timeLimit: number;
    passThreshold: number;
    isPractice: boolean;
    questions: {
      type: string;
      prompt: string;
      description?: string;
      options?: string[];
      answer: string;
      starterCode?: string;
      language?: string;
      difficulty?: string;
      points?: number;
    }[];
  }) => request<any>("/exams/create", { method: "POST", body: JSON.stringify(data) }),
  deleteExam: (id: string) => request<any>(`/exams/${id}`, { method: "DELETE" }),

  // Certificates
  getCertificates: () => request<any[]>("/certificates"),
  verifyCertificate: (publicId: string) => request<any>(`/certificates/verify/${publicId}`),

  // Achievements
  getAchievements: () => request<any[]>("/achievements"),
  checkAchievements: () => request<any>("/achievements/check", { method: "POST" }),

  // Notifications
  getNotifications: () => request<any[]>("/notifications"),
  getUnreadCount: () => request<{ count: number }>("/notifications/unread-count"),
  markNotificationsRead: (ids?: string[]) =>
    request<any>("/notifications/read", { method: "POST", body: JSON.stringify({ ids }) }),

  // Study Sessions
  startStudySession: (duration?: number, type?: string) =>
    request<any>("/study-sessions/start", { method: "POST", body: JSON.stringify({ duration, type }) }),
  endStudySession: (id: string) =>
    request<any>(`/study-sessions/${id}/end`, { method: "POST" }),
  getStudyStats: () => request<any>("/study-sessions/stats"),

  // Daily Challenge
  getDailyChallenge: () => request<any>("/daily-challenge"),
};
