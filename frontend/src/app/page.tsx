"use client";

import Link from "next/link";
import {
  GraduationCap,
  Code2,
  BookOpen,
  Trophy,
  ArrowRight,
  Shield,
  Zap,
  Users,
} from "lucide-react";

const languages = [
  { name: "HTML", color: "#E34F26", icon: "🌐" },
  { name: "CSS", color: "#1572B6", icon: "🎨" },
  { name: "JavaScript", color: "#F7DF1E", icon: "⚡" },
  { name: "Python", color: "#3776AB", icon: "🐍" },
  { name: "Java", color: "#ED8B00", icon: "☕" },
  { name: "C#", color: "#239120", icon: "🔷" },
  { name: "C++", color: "#00599C", icon: "⚙️" },
];

const features = [
  {
    icon: BookOpen,
    title: "Structured Lessons",
    description:
      "Clear, modular lessons that take you from zero to confident in each language.",
  },
  {
    icon: Code2,
    title: "Hands-On Coding",
    description:
      "Write real code in an integrated editor with instant feedback and execution.",
  },
  {
    icon: Shield,
    title: "Isolated Execution",
    description:
      "Your code runs in secure Docker containers — safe, fast, and reliable.",
  },
  {
    icon: Trophy,
    title: "Track Progress",
    description:
      "Visual progress bars, completion tracking, and activity history.",
  },
  {
    icon: Zap,
    title: "Practice Exercises",
    description:
      "Quizzes, fill-in-the-blank, output prediction, and coding challenges.",
  },
  {
    icon: Users,
    title: "Personal Notes",
    description:
      "Take notes per language while you learn. Review them any time.",
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-surface-950">
      {/* Navbar */}
      <nav className="border-b border-surface-800/50 backdrop-blur-sm bg-surface-950/80 sticky top-0 z-50">
        <div className="mx-auto max-w-6xl flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-600">
              <GraduationCap className="h-5 w-5 text-white" />
            </div>
            <span className="text-lg font-bold text-white">CodeLearn</span>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login" className="btn-ghost">
              Sign In
            </Link>
            <Link href="/register" className="btn-primary">
              Get Started <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-600/5 to-transparent" />
        <div className="mx-auto max-w-6xl px-6 pt-20 pb-16 relative">
          <div className="text-center max-w-3xl mx-auto">
            <div className="badge bg-brand-600/10 text-brand-400 mb-6">
              7 Languages • Interactive Exercises • Real Code Execution
            </div>
            <h1 className="text-5xl font-extrabold tracking-tight text-white sm:text-6xl mb-6">
              Master Programming,{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-purple-400">
                One Lesson at a Time
              </span>
            </h1>
            <p className="text-lg text-surface-400 mb-10 max-w-2xl mx-auto">
              A modern learning platform with structured lessons, hands-on
              exercises, and secure code execution. Track your progress across
              multiple languages and build real skills.
            </p>
            <div className="flex items-center justify-center gap-4">
              <Link href="/register" className="btn-primary text-base px-8 py-3">
                Start Learning Free <ArrowRight className="h-5 w-5" />
              </Link>
              <Link href="/login" className="btn-secondary text-base px-8 py-3">
                Sign In
              </Link>
            </div>
          </div>

          {/* Language badges */}
          <div className="flex flex-wrap justify-center gap-3 mt-16">
            {languages.map((lang) => (
              <div
                key={lang.name}
                className="flex items-center gap-2 rounded-full border border-surface-800 bg-surface-900 px-4 py-2"
              >
                <span className="text-lg">{lang.icon}</span>
                <span className="text-sm font-medium text-surface-300">
                  {lang.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 border-t border-surface-800/50">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-white mb-4">
              Everything You Need to Learn Code
            </h2>
            <p className="text-surface-400 max-w-2xl mx-auto">
              Professional-grade tools and content designed to take you from
              complete beginner to confident programmer.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div key={feature.title} className="card">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-600/10 mb-4">
                    <Icon className="h-5 w-5 text-brand-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-surface-400">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 border-t border-surface-800/50">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Start Coding?
          </h2>
          <p className="text-surface-400 mb-8 max-w-lg mx-auto">
            Join CodeLearn and begin your programming journey today. It&apos;s
            free to get started.
          </p>
          <Link href="/register" className="btn-primary text-base px-8 py-3">
            Create Free Account <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-surface-800/50 py-8">
        <div className="mx-auto max-w-6xl px-6 text-center text-sm text-surface-500">
          © {new Date().getFullYear()} CodeLearn. Built for learners, by
          developers.
        </div>
      </footer>
    </div>
  );
}
