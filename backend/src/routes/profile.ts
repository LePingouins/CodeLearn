import { Router, Response } from "express";
import { PrismaClient } from "@prisma/client";
import { authenticate, AuthRequest } from "../middleware/auth";

const router = Router();
const prisma = new PrismaClient();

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

export default router;
