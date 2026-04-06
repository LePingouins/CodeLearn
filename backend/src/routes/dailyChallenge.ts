import { Router, Response } from "express";
import { PrismaClient } from "@prisma/client";
import { authenticate, AuthRequest } from "../middleware/auth";

const router = Router();
const prisma = new PrismaClient();

// GET /api/daily-challenge — today's challenge
router.get("/", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let challenge = await prisma.dailyChallenge.findUnique({
      where: { date: today },
    });

    if (!challenge) {
      // Auto-generate from exercise pool
      const exercises = await prisma.exercise.findMany({
        where: { type: { in: ["code", "output-predict"] } },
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

    res.json(challenge);
  } catch (error) {
    console.error("Daily challenge error:", error);
    res.status(500).json({ error: "Failed to fetch daily challenge" });
  }
});

export default router;
