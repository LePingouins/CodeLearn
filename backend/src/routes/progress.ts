import { Router, Response } from "express";
import { PrismaClient } from "@prisma/client";
import { authenticate, AuthRequest } from "../middleware/auth";

const router = Router();
const prisma = new PrismaClient();

// POST /api/progress/complete — mark a lesson as completed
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

    const progress = await prisma.userProgress.upsert({
      where: {
        userId_lessonId: { userId: req.userId!, lessonId },
      },
      update: { completed: true, completedAt: new Date() },
      create: {
        userId: req.userId!,
        lessonId,
        completed: true,
        completedAt: new Date(),
      },
    });

    // Award XP
    await prisma.user.update({
      where: { id: req.userId! },
      data: { xp: { increment: 50 } },
    });

    res.json(progress);
  } catch (error) {
    console.error("Progress error:", error);
    res.status(500).json({ error: "Failed to update progress" });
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
