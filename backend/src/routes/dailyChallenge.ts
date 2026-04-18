import { Router, Response } from "express";
import prisma from "../lib/prisma";
import { authenticate, AuthRequest } from "../middleware/auth";

const router = Router();

// GET /api/daily-challenge — today's challenge
router.get("/", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const today = new Date();
    today.setUTCHours(0, 0, 0, 0);

    let challenge = await prisma.dailyChallenge.findUnique({
      where: { date: today },
    });

    if (!challenge) {
      // Auto-generate from exercise pool
      const exercises = await prisma.exercise.findMany({
        where: { type: { in: ["code", "output-predict"] } },
        include: {
          lesson: {
            include: {
              module: { include: { language: { select: { name: true, slug: true } } } },
            },
          },
        },
      });

      if (exercises.length > 0) {
        // Deterministic selection based on date
        const dayNum = Math.floor(today.getTime() / 86400000);
        const exercise = exercises[dayNum % exercises.length];

        challenge = await prisma.dailyChallenge.create({
          data: {
            date: today,
            exerciseId: exercise.id,
            title: `Daily Challenge — ${today.toLocaleDateString("en-US", { month: "long", day: "numeric" })}`,
            prompt: exercise.prompt,
            language: exercise.language || "python",
            answer: exercise.answer,
            difficulty: exercise.difficulty,
          },
        });
      } else {
        res.json(null);
        return;
      }
    }

    // Enrich response with navigation info (lesson + language slug)
    let lessonId: string | null = null;
    let languageSlug: string | null = null;
    if (challenge.exerciseId) {
      const exercise = await prisma.exercise.findUnique({
        where: { id: challenge.exerciseId },
        include: {
          lesson: {
            include: {
              module: { include: { language: { select: { slug: true } } } },
            },
          },
        },
      });
      if (exercise) {
        lessonId = exercise.lessonId;
        languageSlug = exercise.lesson.module.language.slug;
      }
    }

    // Strip answer from client response to prevent cheating
    const { answer: _answer, ...safeChallenge } = challenge as any;
    res.json({ ...safeChallenge, lessonId, languageSlug });
  } catch (error) {
    console.error("Daily challenge error:", error);
    res.status(500).json({ error: "Failed to fetch daily challenge" });
  }
});

export default router;
