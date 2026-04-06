import { Router, Response } from "express";
import { PrismaClient } from "@prisma/client";
import { authenticate, AuthRequest } from "../middleware/auth";

const router = Router();
const prisma = new PrismaClient();

// POST /api/progress/complete — toggle lesson completion
router.post("/complete", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { lessonId } = req.body;
    if (!lessonId) {
      res.status(400).json({ error: "lessonId is required" });
      return;
    }

    const lesson = await prisma.lesson.findUnique({ where: { id: lessonId } });
    if (!lesson) {
      res.status(404).json({ error: "Lesson not found" });
      return;
    }

    // Check if already completed → toggle off
    const existing = await prisma.userProgress.findUnique({
      where: { userId_lessonId: { userId: req.userId!, lessonId } },
    });

    if (existing && existing.completed) {
      // Un-complete: remove completion and deduct XP
      const progress = await prisma.userProgress.update({
        where: { id: existing.id },
        data: { completed: false, completedAt: null },
      });

      await prisma.user.update({
        where: { id: req.userId! },
        data: { xp: { decrement: 50 } },
      });

      res.json({ ...progress, toggled: "uncompleted" });
      return;
    }

    // Mark as completed
    const progress = await prisma.userProgress.upsert({
      where: { userId_lessonId: { userId: req.userId!, lessonId } },
      update: { completed: true, completedAt: new Date() },
      create: {
        userId: req.userId!,
        lessonId,
        completed: true,
        completedAt: new Date(),
      },
    });

    await prisma.user.update({
      where: { id: req.userId! },
      data: { xp: { increment: 50 } },
    });

    res.json({ ...progress, toggled: "completed" });
  } catch (error) {
    console.error("Progress error:", error);
    res.status(500).json({ error: "Failed to update progress" });
  }
});

// POST /api/progress/track-time — track time spent on a lesson
router.post("/track-time", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { lessonId, seconds } = req.body;
    if (!lessonId || typeof seconds !== "number" || seconds < 0) {
      res.status(400).json({ error: "lessonId and seconds (number) are required" });
      return;
    }

    const progress = await prisma.userProgress.upsert({
      where: { userId_lessonId: { userId: req.userId!, lessonId } },
      update: { timeSpent: { increment: Math.min(seconds, 3600) } },
      create: { userId: req.userId!, lessonId, timeSpent: Math.min(seconds, 3600) },
    });

    res.json(progress);
  } catch (error) {
    console.error("Track time error:", error);
    res.status(500).json({ error: "Failed to track time" });
  }
});

// GET /api/progress — get user progress summary
router.get("/", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const completed = await prisma.userProgress.findMany({
      where: { userId: req.userId!, completed: true },
      include: {
        lesson: {
          include: {
            module: {
              include: {
                language: { select: { id: true, name: true, slug: true } },
              },
            },
          },
        },
      },
      orderBy: { completedAt: "desc" },
    });

    const submissions = await prisma.exerciseSubmission.findMany({
      where: { userId: req.userId!, correct: true },
      select: { exerciseId: true },
      distinct: ["exerciseId"],
    });

    res.json({
      completedLessons: completed.length,
      completedExercises: submissions.length,
      recentActivity: completed.slice(0, 10).map((p) => ({
        lessonId: p.lessonId,
        lessonTitle: p.lesson.title,
        languageName: p.lesson.module.language.name,
        languageSlug: p.lesson.module.language.slug,
        completedAt: p.completedAt,
      })),
    });
  } catch (error) {
    console.error("Progress summary error:", error);
    res.status(500).json({ error: "Failed to fetch progress" });
  }
});

export default router;
