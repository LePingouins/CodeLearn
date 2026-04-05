import { Router, Response } from "express";
import { PrismaClient } from "@prisma/client";
import { authenticate, AuthRequest } from "../middleware/auth";

const router = Router();
const prisma = new PrismaClient();

// GET /api/lessons/:id — get a lesson with content and exercises
router.get("/:id", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const lesson = await prisma.lesson.findUnique({
      where: { id: req.params.id },
      include: {
        exercises: { orderBy: { order: "asc" } },
        module: {
          include: {
            language: { select: { id: true, name: true, slug: true, color: true } },
            lessons: {
              orderBy: { order: "asc" },
              select: { id: true, title: true, order: true },
            },
          },
        },
      },
    });

    if (!lesson) {
      res.status(404).json({ error: "Lesson not found" });
      return;
    }

    // User progress
    const progress = await prisma.userProgress.findUnique({
      where: {
        userId_lessonId: { userId: req.userId!, lessonId: lesson.id },
      },
    });

    // User submissions for exercises in this lesson
    const submissions = await prisma.exerciseSubmission.findMany({
      where: {
        userId: req.userId!,
        exerciseId: { in: lesson.exercises.map((e) => e.id) },
      },
      orderBy: { submittedAt: "desc" },
    });

    const submissionMap = new Map<string, typeof submissions>();
    for (const sub of submissions) {
      if (!submissionMap.has(sub.exerciseId)) {
        submissionMap.set(sub.exerciseId, []);
      }
      submissionMap.get(sub.exerciseId)!.push(sub);
    }

    res.json({
      ...lesson,
      completed: progress?.completed ?? false,
      exercises: lesson.exercises.map((ex) => ({
        ...ex,
        submissions: submissionMap.get(ex.id)?.slice(0, 5) ?? [],
      })),
    });
  } catch (error) {
    console.error("Lesson error:", error);
    res.status(500).json({ error: "Failed to fetch lesson" });
  }
});

export default router;
