import { Router, Response } from "express";
import { PrismaClient } from "@prisma/client";
import { authenticate, AuthRequest } from "../middleware/auth";

const router = Router();
const prisma = new PrismaClient();

// POST /api/bookmarks — toggle bookmark
router.post("/", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { lessonId } = req.body;
    if (!lessonId) {
      res.status(400).json({ error: "lessonId is required" });
      return;
    }

    const existing = await prisma.bookmark.findUnique({
      where: { userId_lessonId: { userId: req.userId!, lessonId } },
    });

    if (existing) {
      await prisma.bookmark.delete({ where: { id: existing.id } });
      res.json({ bookmarked: false });
    } else {
      await prisma.bookmark.create({
        data: { userId: req.userId!, lessonId },
      });
      res.json({ bookmarked: true });
    }
  } catch (error) {
    console.error("Bookmark toggle error:", error);
    res.status(500).json({ error: "Failed to toggle bookmark" });
  }
});

// GET /api/bookmarks — user's bookmarks
router.get("/", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const bookmarks = await prisma.bookmark.findMany({
      where: { userId: req.userId! },
      include: {
        lesson: {
          include: {
            module: {
              include: {
                language: { select: { name: true, slug: true, color: true, icon: true } },
              },
            },
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    res.json(bookmarks.map((b: any) => ({
      id: b.id,
      lessonId: b.lessonId,
      lessonTitle: b.lesson.title,
      languageName: b.lesson.module.language.name,
      languageSlug: b.lesson.module.language.slug,
      languageColor: b.lesson.module.language.color,
      languageIcon: b.lesson.module.language.icon,
      createdAt: b.createdAt,
    })));
  } catch (error) {
    console.error("Bookmarks error:", error);
    res.status(500).json({ error: "Failed to fetch bookmarks" });
  }
});

// DELETE /api/bookmarks — clear all bookmarks
router.delete("/", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    await prisma.bookmark.deleteMany({ where: { userId: req.userId! } });
    res.json({ message: "All bookmarks cleared" });
  } catch (error) {
    console.error("Clear bookmarks error:", error);
    res.status(500).json({ error: "Failed to clear bookmarks" });
  }
});

export default router;
