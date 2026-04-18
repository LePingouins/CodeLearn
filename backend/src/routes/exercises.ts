import { Router, Response } from "express";
import { z } from "zod";
import prisma from "../lib/prisma";
import { authenticate, AuthRequest } from "../middleware/auth";

const router = Router();

const submitSchema = z.object({
  exerciseId: z.string(),
  answer: z.string().optional(),
  code: z.string().optional(),
});

// POST /api/exercises/submit — submit an exercise answer
router.post("/submit", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const parsed = submitSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.errors[0].message });
      return;
    }

    const { exerciseId, answer, code } = parsed.data;

    const exercise = await prisma.exercise.findUnique({
      where: { id: exerciseId },
    });
    if (!exercise) {
      res.status(404).json({ error: "Exercise not found" });
      return;
    }

    let correct = false;
    let output = "";

    if (exercise.type === "quiz" || exercise.type === "fill-blank" || exercise.type === "output-predict") {
      // Text-based checking: normalize and compare
      const userAnswer = (answer || "").trim().toLowerCase();
      const correctAnswer = exercise.answer.trim().toLowerCase();
      correct = userAnswer === correctAnswer;
      // Never expose the correct answer in the response — that defeats the purpose
      output = correct ? "Correct!" : "Incorrect — try again.";
    } else if (exercise.type === "code" && code) {
      // Code execution — delegate to runner
      // Return a placeholder; the /api/runner/execute endpoint handles this
      res.json({
        message: "Use /api/runner/execute for code exercises",
        exerciseId,
      });
      return;
    }

    const submission = await prisma.exerciseSubmission.create({
      data: {
        userId: req.userId!,
        exerciseId,
        answer,
        code,
        output,
        correct,
      },
    });

    res.json({ submission, correct, output });
  } catch (error) {
    console.error("Submit error:", error);
    res.status(500).json({ error: "Failed to submit answer" });
  }
});

export default router;
