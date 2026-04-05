import { Router, Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import { authenticate, AuthRequest } from "../middleware/auth";

const router = Router();
const prisma = new PrismaClient();

// GET /api/languages — list all languages with user progress
router.get("/", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const languages = await prisma.language.findMany({
      orderBy: { order: "asc" },
      include: {
        modules: {
          orderBy: { order: "asc" },
          include: {
            lessons: {
              orderBy: { order: "asc" },
              select: { id: true },
            },
          },
        },
      },
    });

    // Get user progress
    const progress = await prisma.userProgress.findMany({
      where: { userId: req.userId!, completed: true },
      select: { lessonId: true },
    });
    const completedLessonIds = new Set(progress.map((p) => p.lessonId));

    const result = languages.map((lang) => {
      const totalLessons = lang.modules.reduce(
        (sum, m) => sum + m.lessons.length,
        0
      );
      const completedLessons = lang.modules.reduce(
        (sum, m) =>
          sum + m.lessons.filter((l) => completedLessonIds.has(l.id)).length,
        0
      );

      return {
        id: lang.id,
        name: lang.name,
        slug: lang.slug,
        description: lang.description,
        icon: lang.icon,
        color: lang.color,
        difficulty: lang.difficulty,
        useCases: lang.useCases,
        strengths: lang.strengths,
        totalLessons,
        completedLessons,
        progress: totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0,
      };
    });

    res.json(result);
  } catch (error) {
    console.error("Languages error:", error);
    res.status(500).json({ error: "Failed to fetch languages" });
  }
});

// GET /api/languages/:slug — full language detail with modules & lessons
router.get("/:slug", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const language = await prisma.language.findUnique({
      where: { slug: req.params.slug },
      include: {
        modules: {
          orderBy: { order: "asc" },
          include: {
            lessons: {
              orderBy: { order: "asc" },
              select: {
                id: true,
                title: true,
                order: true,
                type: true,
                _count: { select: { exercises: true } },
              },
            },
          },
        },
      },
    });

    if (!language) {
      res.status(404).json({ error: "Language not found" });
      return;
    }

    // Get user progress for this language's lessons
    const lessonIds = language.modules.flatMap((m) =>
      m.lessons.map((l) => l.id)
    );
    const progress = await prisma.userProgress.findMany({
      where: {
        userId: req.userId!,
        lessonId: { in: lessonIds },
        completed: true,
      },
      select: { lessonId: true },
    });
    const completedSet = new Set(progress.map((p) => p.lessonId));

    const result = {
      ...language,
      modules: language.modules.map((m) => ({
        ...m,
        lessons: m.lessons.map((l) => ({
          ...l,
          exerciseCount: l._count.exercises,
          completed: completedSet.has(l.id),
          _count: undefined,
        })),
      })),
    };

    res.json(result);
  } catch (error) {
    console.error("Language detail error:", error);
    res.status(500).json({ error: "Failed to fetch language" });
  }
});

export default router;
