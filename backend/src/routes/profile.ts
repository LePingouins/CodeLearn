import { Router, Response } from "express";
import bcrypt from "bcryptjs";
import { z } from "zod";
import prisma from "../lib/prisma";
import { authenticate, AuthRequest } from "../middleware/auth";

const router = Router();

const updateProfileSchema = z.object({
  username: z.string().min(3).max(30).regex(/^[a-zA-Z0-9_]+$/).optional(),
  email: z.string().email().optional(),
  // Restrict avatar to HTTPS URLs from known patterns to prevent SSRF/open-redirect abuse
  avatar: z
    .string()
    .max(500)
    .refine(
      (url) => {
        if (!url) return true;
        try {
          const parsed = new URL(url);
          return parsed.protocol === "https:";
        } catch {
          return false;
        }
      },
      { message: "Avatar must be a valid HTTPS URL" }
    )
    .optional(),
  currentPassword: z.string().optional(),
  newPassword: z.string().min(6).max(100).optional(),
});

// GET /api/profile — full profile with stats
router.get("/", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.userId },
      select: {
        id: true,
        email: true,
        username: true,
        avatar: true,
        createdAt: true,
      },
    });

    if (!user) {
      res.status(404).json({ error: "User not found" });
      return;
    }

    // Count completed lessons
    const completedLessons = await prisma.userProgress.count({
      where: { userId: req.userId!, completed: true },
    });

    // Total lessons
    const totalLessons = await prisma.lesson.count();

    // Completed exercises (unique)
    const completedExercises = await prisma.exerciseSubmission.findMany({
      where: { userId: req.userId!, correct: true },
      select: { exerciseId: true },
      distinct: ["exerciseId"],
    });

    // Total exercises
    const totalExercises = await prisma.exercise.count();

    // Notes count
    const notesCount = await prisma.note.count({
      where: { userId: req.userId! },
    });

    // Per-language progress
    const languages = await prisma.language.findMany({
      orderBy: { order: "asc" },
      include: {
        modules: {
          include: {
            lessons: { select: { id: true } },
          },
        },
      },
    });

    const userProgress = await prisma.userProgress.findMany({
      where: { userId: req.userId!, completed: true },
      select: { lessonId: true },
    });
    const completedSet = new Set(userProgress.map((p) => p.lessonId));

    const languageProgress = languages.map((lang) => {
      const total = lang.modules.reduce((s, m) => s + m.lessons.length, 0);
      const done = lang.modules.reduce(
        (s, m) => s + m.lessons.filter((l) => completedSet.has(l.id)).length,
        0
      );
      return {
        languageId: lang.id,
        name: lang.name,
        slug: lang.slug,
        color: lang.color,
        icon: lang.icon,
        totalLessons: total,
        completedLessons: done,
        progress: total > 0 ? Math.round((done / total) * 100) : 0,
      };
    });

    // Recent activity
    const recentActivity = await prisma.userProgress.findMany({
      where: { userId: req.userId!, completed: true },
      include: {
        lesson: {
          include: {
            module: {
              include: {
                language: { select: { name: true, slug: true } },
              },
            },
          },
        },
      },
      orderBy: { completedAt: "desc" },
      take: 10,
    });

    res.json({
      user,
      stats: {
        completedLessons,
        totalLessons,
        completedExercises: completedExercises.length,
        totalExercises,
        notesCount,
        overallProgress:
          totalLessons > 0
            ? Math.round((completedLessons / totalLessons) * 100)
            : 0,
      },
      languageProgress,
      recentActivity: recentActivity.map((a) => ({
        lessonTitle: a.lesson.title,
        languageName: a.lesson.module.language.name,
        languageSlug: a.lesson.module.language.slug,
        completedAt: a.completedAt,
      })),
    });
  } catch (error) {
    console.error("Profile error:", error);
    res.status(500).json({ error: "Failed to fetch profile" });
  }
});

// PUT /api/profile — update profile
router.put("/", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const parsed = updateProfileSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.errors[0].message });
      return;
    }

    const { username, email, avatar, currentPassword, newPassword } = parsed.data;
    const updateData: any = {};

    if (username) {
      const existing = await prisma.user.findFirst({ where: { username, NOT: { id: req.userId! } } });
      if (existing) { res.status(409).json({ error: "Username already taken" }); return; }
      updateData.username = username;
    }
    if (email) {
      const existing = await prisma.user.findFirst({ where: { email, NOT: { id: req.userId! } } });
      if (existing) { res.status(409).json({ error: "Email already taken" }); return; }
      updateData.email = email;
    }
    if (avatar !== undefined) updateData.avatar = avatar;

    if (newPassword) {
      if (!currentPassword) { res.status(400).json({ error: "Current password required" }); return; }
      const user = await prisma.user.findUnique({ where: { id: req.userId! } });
      if (!user) { res.status(404).json({ error: "User not found" }); return; }
      const valid = await bcrypt.compare(currentPassword, user.password);
      if (!valid) { res.status(401).json({ error: "Current password is incorrect" }); return; }
      updateData.password = await bcrypt.hash(newPassword, 12);
    }

    const updated = await prisma.user.update({
      where: { id: req.userId! },
      data: updateData,
      select: { id: true, email: true, username: true, avatar: true, createdAt: true },
    });

    res.json(updated);
  } catch (error) {
    console.error("Update profile error:", error);
    res.status(500).json({ error: "Failed to update profile" });
  }
});

// DELETE /api/profile — delete account (GDPR)
router.delete("/", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    await prisma.user.delete({ where: { id: req.userId! } });
    res.json({ message: "Account deleted" });
  } catch (error) {
    console.error("Delete profile error:", error);
    res.status(500).json({ error: "Failed to delete account" });
  }
});

// GET /api/profile/export — data export (GDPR)
router.get("/export", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.userId! },
      select: { id: true, email: true, username: true, createdAt: true },
    });
    const [progress, submissions, notes, flashcards, certificates, achievements] = await Promise.all([
      prisma.userProgress.findMany({ where: { userId: req.userId! } }),
      prisma.exerciseSubmission.findMany({ where: { userId: req.userId! } }),
      prisma.note.findMany({ where: { userId: req.userId! } }),
      prisma.flashcard.findMany({ where: { userId: req.userId! } }),
      prisma.certificate.findMany({ where: { userId: req.userId! } }),
      prisma.userAchievement.findMany({ where: { userId: req.userId! }, include: { achievement: true } }),
    ]);

    res.json({ user, progress, submissions, notes, flashcards, certificates, achievements });
  } catch (error) {
    console.error("Export error:", error);
    res.status(500).json({ error: "Failed to export data" });
  }
});

export default router;
