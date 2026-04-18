"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { useLocale } from "@/context/LocaleContext";
import { GraduationCap, Eye, EyeOff } from "lucide-react";

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"student" | "teacher">("student");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const submittingRef = useRef(false);
  const { register } = useAuth();
  const { t } = useLocale();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submittingRef.current) return;
    submittingRef.current = true;
    setError("");

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      submittingRef.current = false;
      return;
    }

    setLoading(true);
    try {
      await register(email, username, password, role);
      router.push("/dashboard");
    } catch (err: any) {
      setError(err.message || "Registration failed");
    } finally {
      setLoading(false);
      submittingRef.current = false;
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-surface-950 px-4">
      <div className="w-full max-w-md">
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-600">
            <GraduationCap className="h-6 w-6 text-white" />
          </div>
          <span className="text-xl font-bold text-white">CodeLearn</span>
        </div>

        <div className="card">
          <h1 className="text-2xl font-bold text-white mb-1">
            {t("auth.register")}
          </h1>
          <p className="text-sm text-surface-400 mb-6">
            Start your programming journey today
          </p>

          {error && (
            <div className="mb-4 rounded-lg bg-red-500/10 border border-red-500/20 px-4 py-3 text-sm text-red-400">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Role selector */}
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setRole("student")}
                className={`flex flex-col items-center gap-2 rounded-xl border-2 p-4 transition-colors ${
                  role === "student"
                    ? "border-brand-500 bg-brand-500/10 text-white"
                    : "border-surface-700 bg-surface-800 text-surface-400 hover:border-surface-600"
                }`}
              >
                <span className="text-2xl">🎓</span>
                <span className="text-sm font-medium">I'm a Student</span>
                <span className="text-xs text-center opacity-70">Learn programming</span>
              </button>
              <button
                type="button"
                onClick={() => setRole("teacher")}
                className={`flex flex-col items-center gap-2 rounded-xl border-2 p-4 transition-colors ${
                  role === "teacher"
                    ? "border-brand-500 bg-brand-500/10 text-white"
                    : "border-surface-700 bg-surface-800 text-surface-400 hover:border-surface-600"
                }`}
              >
                <span className="text-2xl">📚</span>
                <span className="text-sm font-medium">I'm a Teacher</span>
                <span className="text-xs text-center opacity-70">Manage classrooms</span>
              </button>
            </div>

            <div>
              <label className="label">{t("auth.username")}</label>
              <input
                type="text"
                className="input"
                placeholder="johndoe"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                minLength={3}
                pattern="^[a-zA-Z0-9_]+$"
                title="Letters, numbers, and underscores only"
              />
            </div>

            <div>
              <label className="label">{t("auth.email")}</label>
              <input
                type="email"
                className="input"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="label">{t("auth.password")}</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  className="input pr-10"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={6}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-surface-500 hover:text-surface-300"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
              <p className="mt-1 text-xs text-surface-500">
                At least 6 characters
              </p>
            </div>

            <button
              type="submit"
              className="btn-primary w-full"
              disabled={loading}
            >
              {loading ? "..." : t("auth.registerBtn")}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-surface-400">
            {t("auth.hasAccount")}{" "}
            <Link
              href="/login"
              className="font-medium text-brand-400 hover:text-brand-300"
            >
              {t("auth.signIn")}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
