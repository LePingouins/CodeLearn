"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import AppShell from "@/components/layout/AppShell";
import { api } from "@/lib/api";
import { Users, BookOpen, CheckCircle2, Clock } from "lucide-react";

export default function ClassroomDetailPage() {
  const { id } = useParams();
  const [classroom, setClassroom] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getClassroom(id as string).then(setClassroom).catch(console.error).finally(() => setLoading(false));
  }, [id]);

  if (loading) return (
    <AppShell>
      <div className="flex justify-center py-20">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-surface-700 border-t-brand-500" />
      </div>
    </AppShell>
  );

  if (!classroom) return <AppShell><p className="text-surface-400">Classroom not found.</p></AppShell>;

  return (
    <AppShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-white">{classroom.name}</h1>
          {classroom.description && <p className="text-surface-400 mt-1">{classroom.description}</p>}
          <p className="text-surface-500 text-sm mt-1">
            Teacher: {classroom.teacher?.username} · Invite: <span className="text-brand-400 font-mono">{classroom.inviteCode}</span>
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-lg font-semibold text-white">Assignments</h2>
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
                    <button onClick={() => api.submitAssignment(a.id).then(() => window.location.reload())}
                      className="text-sm text-brand-400 hover:text-brand-300">Submit</button>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-white">Members ({classroom.members?.length || 0})</h2>
            <div className="card divide-y divide-surface-800">
              {classroom.members?.map((m: any) => (
                <div key={m.id} className="flex items-center gap-3 py-2 first:pt-0 last:pb-0">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-600 text-xs font-semibold text-white">
                    {m.user.username?.charAt(0).toUpperCase()}
                  </div>
                  <span className="text-surface-300 text-sm">{m.user.username}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
