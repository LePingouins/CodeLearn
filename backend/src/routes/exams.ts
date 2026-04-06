import { Router, Response } from "express";
import { PrismaClient } from "@prisma/client";
import { z } from "zod";
import { authenticate, AuthRequest } from "../middleware/auth";

const router = Router();
const prisma = new PrismaClient();

// GET /api/exams — list exams (optionally by language)
router.get("/", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { languageId } = req.query;
    const where = languageId ? { languageId: String(languageId) } : {};

    const exams = await prisma.exam.findMany({
      where,
      include: {
        language: { select: { name: true, slug: true, color: true } },
        _count: { select: { questions: true, attempts: true } },
      },
      orderBy: { createdAt: "asc" },
    });

    // Add user's best attempt
    const attempts = await prisma.examAttempt.findMany({
      where: { userId: req.userId! },
      orderBy: { score: "desc" },
    });

    const bestAttempts = new Map<string, { score: number; passed: boolean }>();
    for (const a of attempts) {
      if (!bestAttempts.has(a.examId) && a.score != null) {
        bestAttempts.set(a.examId, { score: a.score, passed: a.passed ?? false });
      }
    }

    const result = exams.map((e: any) => ({
      ...e,
      bestAttempt: bestAttempts.get(e.id) ?? null,
    }));

    res.json(result);
  } catch (error) {
    console.error("Exams error:", error);
    res.status(500).json({ error: "Failed to fetch exams" });
  }
});

// GET /api/exams/:id — start/view an exam
router.get("/:id", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const exam = await prisma.exam.findUnique({
      where: { id: req.params.id },
      include: {
        language: { select: { name: true, slug: true, color: true } },
        questions: {
          orderBy: { order: "asc" },
          include: {
            exercise: {
              select: {
                id: true,
                type: true,
                prompt: true,
                options: true,
                starterCode: true,
                language: true,
                difficulty: true,
              },
            },
          },
        },
      },
    });

    if (!exam) {
      res.status(404).json({ error: "Exam not found" });
      return;
    }

    res.json(exam);
  } catch (error) {
    console.error("Exam detail error:", error);
    res.status(500).json({ error: "Failed to fetch exam" });
  }
});

// POST /api/exams/:id/start — start an exam attempt
router.post("/:id/start", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const exam = await prisma.exam.findUnique({ where: { id: req.params.id } });
    if (!exam) {
      res.status(404).json({ error: "Exam not found" });
      return;
    }

    const attempt = await prisma.examAttempt.create({
      data: {
        examId: exam.id,
        userId: req.userId!,
      },
    });

    res.status(201).json(attempt);
  } catch (error) {
    console.error("Start exam error:", error);
    res.status(500).json({ error: "Failed to start exam" });
  }
});

const submitExamSchema = z.object({
  answers: z.array(z.object({
    exerciseId: z.string(),
    answer: z.string(),
  })),
});

// POST /api/exams/:id/submit — submit exam answers
router.post("/:id/submit", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const parsed = submitExamSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.errors[0].message });
      return;
    }

    const exam = await prisma.exam.findUnique({
      where: { id: req.params.id },
      include: { questions: { include: { exercise: true } } },
    });
    if (!exam) {
      res.status(404).json({ error: "Exam not found" });
      return;
    }

    // Grade answers
    const { answers } = parsed.data;
    let totalPoints = 0;
    let earnedPoints = 0;

    const gradedAnswers = exam.questions.map((q: any) => {
      totalPoints += q.points;
      const userAnswer = answers.find((a) => a.exerciseId === q.exerciseId);
      const correct = userAnswer
        ? userAnswer.answer.trim().toLowerCase() === q.exercise.answer.trim().toLowerCase()
        : false;
      if (correct) earnedPoints += q.points;
      return {
        exerciseId: q.exerciseId,
        answer: userAnswer?.answer ?? "",
        correct,
      };
    });

    const score = totalPoints > 0 ? (earnedPoints / totalPoints) * 100 : 0;
    const passed = score >= exam.passThreshold;

    // Find existing attempt or create
    const attempt = await prisma.examAttempt.findFirst({
      where: { examId: exam.id, userId: req.userId!, finishedAt: null },
      orderBy: { startedAt: "desc" },
    });

    const result = attempt
      ? await prisma.examAttempt.update({
          where: { id: attempt.id },
          data: { score, passed, finishedAt: new Date(), answers: gradedAnswers },
        })
      : await prisma.examAttempt.create({
          data: {
            examId: exam.id,
            userId: req.userId!,
            score,
            passed,
            finishedAt: new Date(),
            answers: gradedAnswers,
          },
        });

    // Issue certificate if passed and non-practice
    if (passed && !exam.isPractice) {
      const existingCert = await prisma.certificate.findFirst({
        where: { userId: req.userId!, title: { contains: exam.title } },
      });
      if (!existingCert) {
        await prisma.certificate.create({
          data: {
            userId: req.userId!,
            title: `${exam.title} — Passed`,
            score,
          },
        });
      }
    }

    // Award XP
    if (passed) {
      await prisma.user.update({
        where: { id: req.userId! },
        data: { xp: { increment: Math.round(score) } },
      });
    }

    res.json({ ...result, totalPoints, earnedPoints });
  } catch (error) {
    console.error("Submit exam error:", error);
    res.status(500).json({ error: "Failed to submit exam" });
  }
});

// GET /api/exams/:id/attempts — user's attempts for an exam
router.get("/:id/attempts", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const attempts = await prisma.examAttempt.findMany({
      where: { examId: req.params.id, userId: req.userId! },
      orderBy: { startedAt: "desc" },
    });
    res.json(attempts);
  } catch (error) {
    console.error("Exam attempts error:", error);
    res.status(500).json({ error: "Failed to fetch attempts" });
  }
});

export default router;
