import { Router, Response } from "express";
import { PrismaClient } from "@prisma/client";
import { z } from "zod";
import { authenticate, AuthRequest } from "../middleware/auth";

const router = Router();
const prisma = new PrismaClient();

// ═══════════════════════════════════════════════════════════════════════
//  EXAM CREATOR (Teacher)
// ═══════════════════════════════════════════════════════════════════════

const createExamSchema = z.object({
  languageId: z.string(),
  classroomId: z.string().optional(),
  title: z.string().min(2).max(200),
  description: z.string().max(2000).optional(),
  timeLimit: z.number().min(1).max(300),
  passThreshold: z.number().min(0).max(100).default(70),
  isPractice: z.boolean().default(false),
  questions: z.array(z.object({
    type: z.enum(["quiz", "code", "fill-blank", "output-predict"]),
    prompt: z.string().min(1),
    description: z.string().optional(),
    options: z.any().optional(),
    answer: z.string().min(1),
    starterCode: z.string().optional(),
    language: z.string().optional(),
    difficulty: z.enum(["easy", "medium", "hard"]).default("medium"),
    points: z.number().min(1).default(1),
  })).min(1),
});

// POST /api/exams/create — teacher creates a custom exam
router.post("/create", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    // Verify teacher role
    const user = await prisma.user.findUnique({ where: { id: req.userId! } });
    if (!user || (user.role !== "teacher" && user.role !== "admin")) {
      res.status(403).json({ error: "Only teachers can create exams" });
      return;
    }

    const parsed = createExamSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.errors[0].message });
      return;
    }

    const { languageId, classroomId, title, description, timeLimit, passThreshold, isPractice, questions } = parsed.data;

    // If classroom scoped, verify teacher owns it
    if (classroomId) {
      const classroom = await prisma.classroom.findFirst({
        where: { id: classroomId, teacherId: req.userId! },
      });
      if (!classroom) {
        res.status(403).json({ error: "You don't own this classroom" });
        return;
      }
    }

    // Create exercises first, then link them to exam questions
    const exam = await prisma.exam.create({
      data: {
        languageId,
        creatorId: req.userId!,
        classroomId: classroomId || null,
        title,
        description,
        timeLimit,
        passThreshold,
        isPractice,
      },
    });

    // Create each exercise and link as exam question
    for (let i = 0; i < questions.length; i++) {
      const q = questions[i];

      // Create a standalone exercise for this question
      // Find a lesson to attach to (first lesson of the language)
      const firstLesson = await prisma.lesson.findFirst({
        where: { module: { languageId } },
        orderBy: { order: "asc" },
      });

      if (!firstLesson) {
        // Cleanup and error
        await prisma.exam.delete({ where: { id: exam.id } });
        res.status(400).json({ error: `No lessons found for this language. Cannot create exam questions.` });
        return;
      }

      const exercise = await prisma.exercise.create({
        data: {
          lessonId: firstLesson.id,
          type: q.type,
          prompt: q.prompt,
          description: q.description,
          options: q.options,
          answer: q.answer,
          starterCode: q.starterCode,
          language: q.language,
          difficulty: q.difficulty,
          order: 9000 + i, // high order so they don't interfere with lesson exercises
        },
      });

      await prisma.examQuestion.create({
        data: {
          examId: exam.id,
          exerciseId: exercise.id,
          order: i,
          points: q.points,
        },
      });
    }

    // Notify classroom students if scoped
    if (classroomId) {
      const members = await prisma.classroomMember.findMany({
        where: { classroomId },
        select: { userId: true },
      });
      if (members.length > 0) {
        await prisma.notification.createMany({
          data: members.map((m: { userId: string }) => ({
            userId: m.userId,
            type: "exam_available",
            title: "New Exam Available",
            message: `Your teacher created a new exam: "${title}". Good luck!`,
          })),
        });
      }
    }

    const fullExam = await prisma.exam.findUnique({
      where: { id: exam.id },
      include: {
        questions: { orderBy: { order: "asc" }, include: { exercise: true } },
        language: { select: { name: true, slug: true, color: true } },
      },
    });

    res.status(201).json(fullExam);
  } catch (error) {
    console.error("Create exam error:", error);
    res.status(500).json({ error: "Failed to create exam" });
  }
});

// DELETE /api/exams/:id — delete a teacher-created exam
router.delete("/:id", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const exam = await prisma.exam.findUnique({ where: { id: req.params.id } });
    if (!exam) {
      res.status(404).json({ error: "Exam not found" });
      return;
    }
    if (exam.creatorId !== req.userId!) {
      res.status(403).json({ error: "Only the creator can delete this exam" });
      return;
    }

    await prisma.exam.delete({ where: { id: req.params.id } });
    res.json({ message: "Exam deleted" });
  } catch (error) {
    console.error("Delete exam error:", error);
    res.status(500).json({ error: "Failed to delete exam" });
  }
});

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
