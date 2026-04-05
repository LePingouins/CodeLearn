const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api";

function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("codelearn_token");
}

async function request<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const token = getToken();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string>),
  };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const res = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (res.status === 401) {
    if (typeof window !== "undefined") {
      localStorage.removeItem("codelearn_token");
      window.location.href = "/login";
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
    request<{ token: string; user: any }>("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }),

  register: (email: string, username: string, password: string) =>
    request<{ token: string; user: any }>("/auth/register", {
      method: "POST",
      body: JSON.stringify({ email, username, password }),
    }),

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
};
