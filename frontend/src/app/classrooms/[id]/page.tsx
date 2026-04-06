"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import AppShell from "@/components/layout/AppShell";
import { api } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import {
  Users, BookOpen, CheckCircle2, Clock, Plus, Trash2,
  BarChart3, FileText, GraduationCap, X, Send, Eye, Award,
} from "lucide-react";

type Tab = "assignments" | "lesson-assignments" | "students" | "grades" | "exam-creator";

export default function ClassroomDetailPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const [classroom, setClassroom] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<Tab>("assignments");
  const [studentProgress, setStudentProgress] = useState<any>(null);
  const [grades, setGrades] = useState<any>(null);

  // Assign lesson modal
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [languages, setLanguages] = useState<any[]>([]);
  const [selectedLang, setSelectedLang] = useState("");
  const [langLessons, setLangLessons] = useState<any[]>([]);
  const [assignLessonId, setAssignLessonId] = useState("");
  const [assignNote, setAssignNote] = useState("");
  const [assignDue, setAssignDue] = useState("");

  // Exam creator state
  const [examTitle, setExamTitle] = useState("");
  const [examDesc, setExamDesc] = useState("");
  const [examTimeLimit, setExamTimeLimit] = useState(15);
  const [examPassThreshold, setExamPassThreshold] = useState(70);
  const [examLangId, setExamLangId] = useState("");
  const [examQuestions, setExamQuestions] = useState<any[]>([
    { type: "quiz", prompt: "", options: ["", "", "", ""], answer: "", difficulty: "medium", points: 1 },
  ]);

  const isTeacher = classroom?.teacher?.id === user?.id;

  useEffect(() => {
    loadClassroom();
  }, [id]);

  async function loadClassroom() {
    try {
      const data = await api.getClassroom(id as string);
      setClassroom(data);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  }

  async function loadStudentProgress() {
    try {
      const data = await api.getStudentProgress(id as string);
      setStudentProgress(data);
    } catch (e) { console.error(e); }
  }

  async function loadGrades() {
    try {
      const data = await api.getGradeBulletin(id as string);
      setGrades(data);
    } catch (e) { console.error(e); }
  }

  async function loadLanguages() {
    if (languages.length > 0) return;
    const data = await api.getLanguages();
    setLanguages(data);
  }

  async function handleAssignLesson() {
    if (!assignLessonId) return;
    await api.assignLesson(id as string, assignLessonId, undefined, assignNote || undefined, assignDue || undefined);
    setShowAssignModal(false);
    setAssignLessonId(""); setAssignNote(""); setAssignDue("");
    loadClassroom();
  }

  async function handleCreateExam() {
    if (!examTitle || !examLangId || examQuestions.some((q: any) => !q.prompt || !q.answer)) return;
    await api.createExam({
      languageId: examLangId,
      classroomId: id as string,
      title: examTitle,
      description: examDesc || undefined,
      timeLimit: examTimeLimit,
      passThreshold: examPassThreshold,
      isPractice: false,
      questions: examQuestions,
    });
    setExamTitle(""); setExamDesc(""); setExamQuestions([
      { type: "quiz", prompt: "", options: ["", "", "", ""], answer: "", difficulty: "medium", points: 1 },
    ]);
    alert("Exam created and students notified!");
  }

  async function handleRemoveStudent(userId: string) {
    if (!confirm("Remove this student?")) return;
    await api.removeStudent(id as string, userId);
    loadClassroom();
  }

  function addQuestion() {
    setExamQuestions([...examQuestions, { type: "quiz", prompt: "", options: ["", "", "", ""], answer: "", difficulty: "medium", points: 1 }]);
  }

  function updateQuestion(index: number, field: string, value: any) {
    const updated = [...examQuestions];
    updated[index] = { ...updated[index], [field]: value };
    setExamQuestions(updated);
  }

  function removeQuestion(index: number) {
    if (examQuestions.length <= 1) return;
    setExamQuestions(examQuestions.filter((_: any, i: number) => i !== index));
  }

  if (loading) return (
    <AppShell>
      <div className="flex justify-center py-20">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-surface-700 border-t-brand-500" />
      </div>
    </AppShell>
  );

  if (!classroom) return <AppShell><p className="text-surface-400">Classroom not found.</p></AppShell>;

  const tabs: { key: Tab; label: string; icon: any; teacherOnly?: boolean }[] = [
    { key: "assignments", label: "Assignments", icon: BookOpen },
    { key: "lesson-assignments", label: "Lessons", icon: FileText },
    ...(isTeacher ? [
      { key: "students" as Tab, label: "Student Progress", icon: BarChart3, teacherOnly: true },
      { key: "grades" as Tab, label: "Grade Bulletin", icon: Award, teacherOnly: true },
      { key: "exam-creator" as Tab, label: "Exam Creator", icon: GraduationCap, teacherOnly: true },
    ] : []),
  ];

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">{classroom.name}</h1>
            {classroom.description && <p className="text-surface-400 mt-1">{classroom.description}</p>}
            <p className="text-surface-500 text-sm mt-1">
              Teacher: {classroom.teacher?.username} · Invite: <span className="text-brand-400 font-mono">{classroom.inviteCode}</span>
              · {classroom.members?.length || 0} students
            </p>
          </div>
          {isTeacher && (
            <button onClick={() => { setShowAssignModal(true); loadLanguages(); }}
              className="btn-primary flex items-center gap-2 text-sm">
              <Plus className="h-4 w-4" /> Assign Lesson
            </button>
          )}
        </div>

        {/* Tabs */}
        <div className="flex gap-1 border-b border-surface-800 overflow-x-auto">
          {tabs.map((t) => (
            <button key={t.key} onClick={() => {
              setTab(t.key);
              if (t.key === "students") loadStudentProgress();
              if (t.key === "grades") loadGrades();
              if (t.key === "exam-creator") loadLanguages();
            }}
              className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
                tab === t.key ? "border-brand-500 text-brand-400" : "border-transparent text-surface-400 hover:text-surface-200"
              }`}>
              <t.icon className="h-4 w-4" /> {t.label}
            </button>
          ))}
        </div>

        {/* Assignments */}
        {tab === "assignments" && (
          <div className="space-y-4">
            {classroom.assignments?.length === 0 ? (
              <div className="card text-center py-8">
                <BookOpen className="h-10 w-10 text-surface-600 mx-auto mb-3" />
                <p className="text-surface-400">No assignments yet.</p>
              </div>
            ) : (
              classroom.assignments?.map((a: any) => (
                <div key={a.id} className="card">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-white font-medium">{a.title}</h3>
                      {a.description && <p className="text-surface-400 text-sm mt-1">{a.description}</p>}
                    </div>
                    {a.dueDate && (
                      <span className="flex items-center gap-1 text-xs text-surface-500">
                        <Clock className="h-3.5 w-3.5" />
                        Due {new Date(a.dueDate).toLocaleDateString()}
                      </span>
                    )}
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-xs text-surface-500">{a.exercises?.length || 0} exercises · {a._count?.submissions || 0} submissions</span>
                    {!isTeacher && (
                      <button onClick={() => api.submitAssignment(a.id).then(() => loadClassroom())}
                        className="text-sm text-brand-400 hover:text-brand-300">Submit</button>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Lesson Assignments */}
        {tab === "lesson-assignments" && (
          <div className="space-y-4">
            {(!classroom.lessonAssignments || classroom.lessonAssignments.length === 0) ? (
              <div className="card text-center py-8">
                <FileText className="h-10 w-10 text-surface-600 mx-auto mb-3" />
                <p className="text-surface-400">No lessons assigned yet.</p>
              </div>
            ) : (
              classroom.lessonAssignments.map((la: any) => (
                <div key={la.id} className="card">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-white font-medium">{la.lesson?.title}</h3>
                      <p className="text-surface-500 text-sm">
                        {la.lesson?.module?.language?.name} · {la.lesson?.module?.title}
                      </p>
                      {la.note && <p className="text-surface-400 text-sm mt-1 italic">"{la.note}"</p>}
                    </div>
                    <div className="text-right">
                      {la.dueDate && (
                        <span className="flex items-center gap-1 text-xs text-surface-500">
                          <Clock className="h-3.5 w-3.5" />
                          Due {new Date(la.dueDate).toLocaleDateString()}
                        </span>
                      )}
                      <span className="text-xs text-surface-600">{new Date(la.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                  {!isTeacher && (
                    <a href={`/languages/${la.lesson?.module?.language?.slug}/lessons/${la.lessonId}`}
                      className="mt-3 inline-block text-sm text-brand-400 hover:text-brand-300">
                      Go to Lesson →
                    </a>
                  )}
                </div>
              ))
            )}
          </div>
        )}

        {/* Student Progress (Teacher only) */}
        {tab === "students" && isTeacher && (
          <div className="space-y-4">
            {!studentProgress ? (
              <div className="flex justify-center py-12">
                <div className="h-6 w-6 animate-spin rounded-full border-4 border-surface-700 border-t-brand-500" />
              </div>
            ) : studentProgress.students?.length === 0 ? (
              <div className="card text-center py-8">
                <Users className="h-10 w-10 text-surface-600 mx-auto mb-3" />
                <p className="text-surface-400">No students enrolled yet.</p>
              </div>
            ) : (
              studentProgress.students.map((s: any) => (
                <div key={s.student.id} className="card">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-600 text-sm font-semibold text-white">
                        {s.student.username?.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <h3 className="text-white font-medium">{s.student.username}</h3>
                        <p className="text-surface-500 text-xs">
                          Level {s.student.level} · {s.student.xp} XP · Joined {new Date(s.joinedAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <p className="text-brand-400 text-sm font-medium">{s.completedCount}/{s.totalAssigned} lessons</p>
                        <p className="text-surface-500 text-xs">{Math.round(s.totalTimeSpent / 60)} min total</p>
                      </div>
                      <button onClick={() => handleRemoveStudent(s.student.id)}
                        className="text-red-500 hover:text-red-400 p-1" title="Remove student">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  {/* Lesson progress */}
                  {s.lessonProgress?.length > 0 && (
                    <div className="space-y-1.5 mt-2">
                      {s.lessonProgress.map((lp: any) => (
                        <div key={lp.lessonId} className="flex items-center justify-between text-sm">
                          <div className="flex items-center gap-2">
                            {lp.completed ? (
                              <CheckCircle2 className="h-4 w-4 text-green-500" />
                            ) : (
                              <Clock className="h-4 w-4 text-surface-500" />
                            )}
                            <span className={lp.completed ? "text-surface-300" : "text-surface-500"}>
                              {lp.lessonTitle}
                            </span>
                          </div>
                          <span className="text-surface-500 text-xs">
                            {lp.completed && lp.completedAt ? new Date(lp.completedAt).toLocaleDateString() : "Not completed"}
                            {lp.timeSpent > 0 && ` · ${Math.round(lp.timeSpent / 60)}m`}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Assignment scores */}
                  {s.assignmentScores?.length > 0 && (
                    <div className="mt-3 pt-3 border-t border-surface-800">
                      <p className="text-surface-500 text-xs mb-1">Assignment Scores:</p>
                      {s.assignmentScores.map((as2: any) => (
                        <div key={as2.assignmentId} className="flex justify-between text-sm">
                          <span className="text-surface-400">{as2.assignmentTitle}</span>
                          <span className={as2.score >= 70 ? "text-green-400" : "text-red-400"}>{as2.score?.toFixed(0)}%</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Exam scores */}
                  {s.examScores?.length > 0 && (
                    <div className="mt-3 pt-3 border-t border-surface-800">
                      <p className="text-surface-500 text-xs mb-1">Exam Scores:</p>
                      {s.examScores.map((es: any) => (
                        <div key={es.examId} className="flex justify-between text-sm">
                          <span className="text-surface-400">{es.examTitle}</span>
                          <span className={es.passed ? "text-green-400" : "text-red-400"}>
                            {es.score?.toFixed(0)}% {es.passed ? "✓" : "✗"}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        )}

        {/* Grade Bulletin (Teacher only) */}
        {tab === "grades" && isTeacher && (
          <div className="space-y-4">
            {!grades ? (
              <div className="flex justify-center py-12">
                <div className="h-6 w-6 animate-spin rounded-full border-4 border-surface-700 border-t-brand-500" />
              </div>
            ) : (
              <div className="overflow-x-auto">
                <h2 className="text-lg font-semibold text-white mb-3">
                  {grades.classroomName} — Grade Bulletin
                </h2>
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-surface-700">
                      <th className="text-left text-surface-400 py-2 px-3 sticky left-0 bg-surface-950">Student</th>
                      {grades.assignments?.map((a: any) => (
                        <th key={a.id} className="text-center text-surface-400 py-2 px-3 min-w-[80px]">{a.title}</th>
                      ))}
                      {grades.exams?.map((e: any) => (
                        <th key={e.id} className="text-center text-surface-400 py-2 px-3 min-w-[80px]">{e.title}</th>
                      ))}
                      <th className="text-center text-surface-400 py-2 px-3 font-bold">Average</th>
                    </tr>
                  </thead>
                  <tbody>
                    {grades.bulletin?.map((row: any) => (
                      <tr key={row.student.id} className="border-b border-surface-800 hover:bg-surface-900/50">
                        <td className="text-white py-2 px-3 sticky left-0 bg-surface-950">{row.student.username}</td>
                        {row.assignmentGrades?.map((g: any) => (
                          <td key={g.assignmentId} className={`text-center py-2 px-3 ${
                            g.score === null ? "text-surface-600" : g.score >= 70 ? "text-green-400" : "text-red-400"
                          }`}>
                            {g.score !== null ? `${g.score.toFixed(0)}%` : "—"}
                          </td>
                        ))}
                        {row.examGrades?.map((g: any) => (
                          <td key={g.examId} className={`text-center py-2 px-3 ${
                            g.score === null ? "text-surface-600" : g.passed ? "text-green-400" : "text-red-400"
                          }`}>
                            {g.score !== null ? `${g.score.toFixed(0)}%` : "—"}
                          </td>
                        ))}
                        <td className={`text-center py-2 px-3 font-bold ${
                          row.average === null ? "text-surface-600" : row.average >= 70 ? "text-green-400" : "text-red-400"
                        }`}>
                          {row.average !== null ? `${row.average.toFixed(1)}%` : "—"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {grades.bulletin?.length === 0 && (
                  <p className="text-surface-400 text-center py-8">No students in this classroom yet.</p>
                )}
              </div>
            )}
          </div>
        )}

        {/* Exam Creator (Teacher only) */}
        {tab === "exam-creator" && isTeacher && (
          <div className="space-y-6 max-w-3xl">
            <div>
              <h2 className="text-lg font-semibold text-white">Create New Exam</h2>
              <p className="text-surface-400 text-sm">Build a custom exam for your students. They'll be notified automatically.</p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="text-surface-400 text-sm block mb-1">Exam Title *</label>
                <input value={examTitle} onChange={(e) => setExamTitle(e.target.value)}
                  className="input w-full" placeholder="e.g. JavaScript Midterm" />
              </div>
              <div>
                <label className="text-surface-400 text-sm block mb-1">Language *</label>
                <select value={examLangId} onChange={(e) => setExamLangId(e.target.value)}
                  className="input w-full">
                  <option value="">Select language...</option>
                  {languages.map((l: any) => (
                    <option key={l.id} value={l.id}>{l.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-surface-400 text-sm block mb-1">Time Limit (minutes)</label>
                <input type="number" value={examTimeLimit} onChange={(e) => setExamTimeLimit(Number(e.target.value))}
                  className="input w-full" min={1} max={300} />
              </div>
              <div>
                <label className="text-surface-400 text-sm block mb-1">Pass Threshold (%)</label>
                <input type="number" value={examPassThreshold} onChange={(e) => setExamPassThreshold(Number(e.target.value))}
                  className="input w-full" min={0} max={100} />
              </div>
              <div className="sm:col-span-2">
                <label className="text-surface-400 text-sm block mb-1">Description (optional)</label>
                <textarea value={examDesc} onChange={(e) => setExamDesc(e.target.value)}
                  className="input w-full" rows={2} placeholder="Brief description of the exam..." />
              </div>
            </div>

            {/* Questions */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-white font-medium">Questions ({examQuestions.length})</h3>
                <button onClick={addQuestion} className="text-sm text-brand-400 hover:text-brand-300 flex items-center gap-1">
                  <Plus className="h-4 w-4" /> Add Question
                </button>
              </div>

              {examQuestions.map((q: any, i: number) => (
                <div key={i} className="card space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-surface-400 text-sm font-medium">Question {i + 1}</span>
                    <div className="flex items-center gap-2">
                      <select value={q.type} onChange={(e) => updateQuestion(i, "type", e.target.value)}
                        className="input text-xs py-1 px-2">
                        <option value="quiz">Multiple Choice</option>
                        <option value="fill-blank">Fill in the Blank</option>
                        <option value="output-predict">Predict Output</option>
                        <option value="code">Code</option>
                      </select>
                      <select value={q.difficulty} onChange={(e) => updateQuestion(i, "difficulty", e.target.value)}
                        className="input text-xs py-1 px-2">
                        <option value="easy">Easy</option>
                        <option value="medium">Medium</option>
                        <option value="hard">Hard</option>
                      </select>
                      <input type="number" value={q.points} onChange={(e) => updateQuestion(i, "points", Number(e.target.value))}
                        className="input text-xs py-1 px-2 w-16" min={1} placeholder="Pts" />
                      <button onClick={() => removeQuestion(i)} className="text-red-500 hover:text-red-400">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="text-surface-500 text-xs block mb-1">Question Prompt *</label>
                    <textarea value={q.prompt} onChange={(e) => updateQuestion(i, "prompt", e.target.value)}
                      className="input w-full" rows={2} placeholder="Enter the question..." />
                  </div>

                  {q.type === "quiz" && (
                    <div>
                      <label className="text-surface-500 text-xs block mb-1">Options (one per field)</label>
                      <div className="grid grid-cols-2 gap-2">
                        {(q.options || ["", "", "", ""]).map((opt: string, j: number) => (
                          <input key={j} value={opt} onChange={(e) => {
                            const opts = [...(q.options || ["", "", "", ""])];
                            opts[j] = e.target.value;
                            updateQuestion(i, "options", opts);
                          }} className="input" placeholder={`Option ${j + 1}`} />
                        ))}
                      </div>
                    </div>
                  )}

                  {q.type === "code" && (
                    <div>
                      <label className="text-surface-500 text-xs block mb-1">Starter Code (optional)</label>
                      <textarea value={q.starterCode || ""} onChange={(e) => updateQuestion(i, "starterCode", e.target.value)}
                        className="input w-full font-mono text-xs" rows={3} placeholder="// starter code..." />
                    </div>
                  )}

                  <div>
                    <label className="text-surface-500 text-xs block mb-1">Correct Answer *</label>
                    <input value={q.answer} onChange={(e) => updateQuestion(i, "answer", e.target.value)}
                      className="input w-full" placeholder="The correct answer" />
                  </div>
                </div>
              ))}
            </div>

            <button onClick={handleCreateExam}
              disabled={!examTitle || !examLangId || examQuestions.some((q: any) => !q.prompt || !q.answer)}
              className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50">
              <GraduationCap className="h-5 w-5" /> Create Exam & Notify Students
            </button>
          </div>
        )}

        {/* Members sidebar for non-teacher tabs */}
        {(tab === "assignments" || tab === "lesson-assignments") && (
          <div>
            <h2 className="text-lg font-semibold text-white mb-3">
              Members ({classroom.members?.length || 0})
            </h2>
            <div className="card divide-y divide-surface-800">
              {classroom.members?.map((m: any) => (
                <div key={m.id} className="flex items-center justify-between py-2 first:pt-0 last:pb-0">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-600 text-xs font-semibold text-white">
                      {m.user.username?.charAt(0).toUpperCase()}
                    </div>
                    <span className="text-surface-300 text-sm">{m.user.username}</span>
                  </div>
                  {isTeacher && (
                    <button onClick={() => handleRemoveStudent(m.user.id)}
                      className="text-red-500/60 hover:text-red-400 p-1" title="Remove">
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Assign Lesson Modal */}
      {showAssignModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-surface-900 rounded-xl p-6 w-full max-w-md space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-white">Assign a Lesson</h2>
              <button onClick={() => setShowAssignModal(false)} className="text-surface-400 hover:text-white">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div>
              <label className="text-surface-400 text-sm block mb-1">Language</label>
              <select value={selectedLang} onChange={async (e) => {
                setSelectedLang(e.target.value);
                if (e.target.value) {
                  const lang = await api.getLanguage(e.target.value);
                  const lessons: any[] = [];
                  lang.modules?.forEach((m: any) =>
                    m.lessons?.forEach((l: any) => lessons.push({ id: l.id, title: `${m.title} > ${l.title}` }))
                  );
                  setLangLessons(lessons);
                } else {
                  setLangLessons([]);
                }
              }} className="input w-full">
                <option value="">Select language...</option>
                {languages.map((l: any) => (
                  <option key={l.slug} value={l.slug}>{l.name}</option>
                ))}
              </select>
            </div>

            {langLessons.length > 0 && (
              <div>
                <label className="text-surface-400 text-sm block mb-1">Lesson</label>
                <select value={assignLessonId} onChange={(e) => setAssignLessonId(e.target.value)}
                  className="input w-full">
                  <option value="">Select lesson...</option>
                  {langLessons.map((l: any) => (
                    <option key={l.id} value={l.id}>{l.title}</option>
                  ))}
                </select>
              </div>
            )}

            <div>
              <label className="text-surface-400 text-sm block mb-1">Note to Students (optional)</label>
              <input value={assignNote} onChange={(e) => setAssignNote(e.target.value)}
                className="input w-full" placeholder="e.g. Focus on the exercises" />
            </div>

            <div>
              <label className="text-surface-400 text-sm block mb-1">Due Date (optional)</label>
              <input type="date" value={assignDue} onChange={(e) => setAssignDue(e.target.value)}
                className="input w-full" />
            </div>

            <button onClick={handleAssignLesson} disabled={!assignLessonId}
              className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50">
              <Send className="h-4 w-4" /> Assign & Notify Students
            </button>
          </div>
        </div>
      )}
    </AppShell>
  );
}
