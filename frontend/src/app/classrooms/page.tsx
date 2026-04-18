"use client";

import { useEffect, useState } from "react";
import AppShell from "@/components/layout/AppShell";
import { api } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import { School, Plus, UserPlus, Users, BookOpen } from "lucide-react";

export default function ClassroomsPage() {
  const { user } = useAuth();
  const [data, setData] = useState<{ owned: any[]; joined: any[] }>({ owned: [], joined: [] });
  const [loading, setLoading] = useState(true);
  const [showCreate, setShowCreate] = useState(false);
  const [showJoin, setShowJoin] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [inviteCode, setInviteCode] = useState("");

  const isTeacherOrAdmin = user?.role === "teacher" || user?.role === "admin";

  useEffect(() => {
    api.getClassrooms().then(setData).catch(console.error).finally(() => setLoading(false));
  }, []);

  const handleCreate = async () => {
    if (!name.trim()) return;
    try {
      await api.createClassroom(name, description);
      const updated = await api.getClassrooms();
      setData(updated);
      setShowCreate(false);
      setName("");
      setDescription("");
    } catch (err) { console.error(err); }
  };

  const handleJoin = async () => {
    if (!inviteCode.trim()) return;
    try {
      await api.joinClassroom(inviteCode);
      const updated = await api.getClassrooms();
      setData(updated);
      setShowJoin(false);
      setInviteCode("");
    } catch (err: any) {
      alert(err.message || "Failed to join");
    }
  };

  const ClassroomCard = ({ room, isOwner }: { room: any; isOwner: boolean }) => (
    <a href={`/classrooms/${room.id}`} className="card hover:border-brand-500/50 transition-colors block">
      <h3 className="text-white font-semibold mb-1">{room.name}</h3>
      {room.description && <p className="text-surface-400 text-sm mb-3">{room.description}</p>}
      <div className="flex items-center gap-4 text-xs text-surface-500">
        <span className="flex items-center gap-1"><Users className="h-3.5 w-3.5" />{room._count?.members || 0} students</span>
        <span className="flex items-center gap-1"><BookOpen className="h-3.5 w-3.5" />{room._count?.assignments || 0} assignments</span>
      </div>
      {isOwner && room.inviteCode && (
        <p className="text-xs text-surface-500 mt-2">Invite code: <span className="text-brand-400 font-mono">{room.inviteCode}</span></p>
      )}
      {!isOwner && room.teacher && (
        <p className="text-xs text-surface-500 mt-2">Teacher: {room.teacher.username}</p>
      )}
    </a>
  );

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">Classrooms</h1>
            <p className="text-surface-400 mt-1">Create or join a classroom for assignments</p>
          </div>
          <div className="flex gap-3">
            <button onClick={() => setShowJoin(true)} className="btn-secondary flex items-center gap-2">
              <UserPlus className="h-4 w-4" /> Join
            </button>
            {isTeacherOrAdmin && (
              <button onClick={() => setShowCreate(true)} className="btn-primary flex items-center gap-2">
                <Plus className="h-4 w-4" /> Create
              </button>
            )}
          </div>
        </div>

        {(showCreate || showJoin) && (
          <div className="card max-w-md space-y-4">
            <h2 className="text-lg font-semibold text-white">{showCreate ? "Create Classroom" : "Join Classroom"}</h2>
            {showCreate ? (
              <>
                <input placeholder="Classroom name" value={name} onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-lg bg-surface-800 border border-surface-700 px-3 py-2 text-white" />
                <input placeholder="Description (optional)" value={description} onChange={(e) => setDescription(e.target.value)}
                  className="w-full rounded-lg bg-surface-800 border border-surface-700 px-3 py-2 text-white" />
                <div className="flex gap-3">
                  <button onClick={handleCreate} className="btn-primary">Create</button>
                  <button onClick={() => setShowCreate(false)} className="btn-secondary">Cancel</button>
                </div>
              </>
            ) : (
              <>
                <input placeholder="Enter invite code" value={inviteCode} onChange={(e) => setInviteCode(e.target.value)}
                  className="w-full rounded-lg bg-surface-800 border border-surface-700 px-3 py-2 text-white font-mono" />
                <div className="flex gap-3">
                  <button onClick={handleJoin} className="btn-primary">Join</button>
                  <button onClick={() => setShowJoin(false)} className="btn-secondary">Cancel</button>
                </div>
              </>
            )}
          </div>
        )}

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-surface-700 border-t-brand-500" />
          </div>
        ) : (
          <>
            {data.owned.length > 0 && (
              <div>
                <h2 className="text-lg font-semibold text-white mb-3">My Classrooms (Teacher)</h2>
                <div className="grid gap-4 md:grid-cols-2">{data.owned.map((r) => <ClassroomCard key={r.id} room={r} isOwner />)}</div>
              </div>
            )}
            {data.joined.length > 0 && (
              <div>
                <h2 className="text-lg font-semibold text-white mb-3">Joined Classrooms</h2>
                <div className="grid gap-4 md:grid-cols-2">{data.joined.map((r) => <ClassroomCard key={r.id} room={r} isOwner={false} />)}</div>
              </div>
            )}
            {data.owned.length === 0 && data.joined.length === 0 && (
              <div className="card text-center py-12">
                <School className="h-12 w-12 text-surface-600 mx-auto mb-4" />
                <p className="text-surface-400">
                  {isTeacherOrAdmin
                    ? "No classrooms yet. Create one and share the invite code with your students!"
                    : "No classrooms yet. Ask your teacher for an invite code to join!"}
                </p>
              </div>
            )}
          </>
        )}
      </div>
    </AppShell>
  );
}
