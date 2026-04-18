import { Router, Response } from "express";
import { z } from "zod";
import prisma from "../lib/prisma";
import { authenticate, AuthRequest } from "../middleware/auth";

const router = Router();

const createSchema = z.object({
  languageId: z.string(),
  front: z.string().min(1).max(2000),
  back: z.string().min(1).max(2000),
});

const reviewSchema = z.object({
  flashcardId: z.string(),
  rating: z.number().min(1).max(5),
});

// GET /api/flashcards — all flashcards for user (own + premade that have no user copy yet)
router.get("/", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    // Find premade cards the user has already cloned (to exclude the originals)
    const clonedPremadeIds = await prisma.flashcard
      .findMany({
        where: { userId: req.userId!, sourcePremadeId: { not: null } },
        select: { sourcePremadeId: true },
      })
      .then((rows) => rows.map((r) => r.sourcePremadeId as string));

    const flashcards = await prisma.flashcard.findMany({
      where: {
        OR: [
          { userId: req.userId! },
          // Include premade cards only when the user has not yet cloned them
          { isPremade: true, id: { notIn: clonedPremadeIds } },
        ],
      },
      include: { language: { select: { name: true, slug: true, color: true } } },
      orderBy: { nextReview: "asc" },
    });
    res.json(flashcards);
  } catch (error) {
    console.error("Flashcards error:", error);
    res.status(500).json({ error: "Failed to fetch flashcards" });
  }
});

// GET /api/flashcards/due — flashcards due for review
router.get("/due", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const clonedPremadeIds = await prisma.flashcard
      .findMany({
        where: { userId: req.userId!, sourcePremadeId: { not: null } },
        select: { sourcePremadeId: true },
      })
      .then((rows) => rows.map((r) => r.sourcePremadeId as string));

    const flashcards = await prisma.flashcard.findMany({
      where: {
        OR: [
          { userId: req.userId! },
          { isPremade: true, id: { notIn: clonedPremadeIds } },
        ],
        nextReview: { lte: new Date() },
      },
      include: { language: { select: { name: true, slug: true, color: true } } },
      orderBy: { nextReview: "asc" },
      take: 20,
    });
    res.json(flashcards);
  } catch (error) {
    console.error("Due flashcards error:", error);
    res.status(500).json({ error: "Failed to fetch due flashcards" });
  }
});

// POST /api/flashcards — create flashcard
router.post("/", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const parsed = createSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.errors[0].message });
      return;
    }

    const flashcard = await prisma.flashcard.create({
      data: { userId: req.userId!, ...parsed.data },
    });
    res.status(201).json(flashcard);
  } catch (error) {
    console.error("Create flashcard error:", error);
    res.status(500).json({ error: "Failed to create flashcard" });
  }
});

// POST /api/flashcards/review — SM-2 spaced repetition review
router.post("/review", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const parsed = reviewSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.errors[0].message });
      return;
    }

    const { flashcardId, rating } = parsed.data;

    // Look up the card without userId filter so premade cards are found too
    const sourceCard = await prisma.flashcard.findUnique({
      where: { id: flashcardId },
    });
    if (!sourceCard) {
      res.status(404).json({ error: "Flashcard not found" });
      return;
    }

    // Verify the user can review this card (own it or it's premade)
    if (!sourceCard.isPremade && sourceCard.userId !== req.userId) {
      res.status(403).json({ error: "Access denied" });
      return;
    }

    // For premade cards: find or create a user-specific copy so SM-2
    // progress is tracked per-user rather than shared across everyone.
    let card = sourceCard;
    if (sourceCard.isPremade) {
      const existing = await prisma.flashcard.findFirst({
        where: { userId: req.userId!, sourcePremadeId: sourceCard.id },
      });
      if (existing) {
        card = existing;
      } else {
        card = await prisma.flashcard.create({
          data: {
            userId: req.userId!,
            languageId: sourceCard.languageId,
            front: sourceCard.front,
            back: sourceCard.back,
            isPremade: false,
            sourcePremadeId: sourceCard.id,
            // Inherit current SM-2 state from the premade template
            interval: sourceCard.interval,
            easeFactor: sourceCard.easeFactor,
            nextReview: sourceCard.nextReview,
          },
        });
      }
    }

    // SM-2 algorithm
    let { interval, easeFactor } = card;    const q = rating; // quality 1-5

    if (q < 3) {
      // Failed — reset interval
      interval = 1;
    } else {
      if (interval === 1) {
        interval = 1;
      } else if (interval <= 2) {
        interval = 6;
      } else {
        interval = Math.round(interval * easeFactor);
      }
    }

    easeFactor = easeFactor + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02));
    if (easeFactor < 1.3) easeFactor = 1.3;

    const nextReview = new Date();
    nextReview.setDate(nextReview.getDate() + interval);

    const [updated] = await Promise.all([
      prisma.flashcard.update({
        where: { id: card.id },
        data: { interval, easeFactor, nextReview },
      }),
      prisma.flashcardReview.create({
        data: { userId: req.userId!, flashcardId: card.id, rating },
      }),
    ]);

    res.json(updated);
  } catch (error) {
    console.error("Review error:", error);
    res.status(500).json({ error: "Failed to review flashcard" });
  }
});

// DELETE /api/flashcards/:id
router.delete("/:id", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const card = await prisma.flashcard.findFirst({
      where: { id: req.params.id, userId: req.userId! },
    });
    if (!card) {
      res.status(404).json({ error: "Flashcard not found" });
      return;
    }
    await prisma.flashcard.delete({ where: { id: req.params.id } });
    res.json({ message: "Flashcard deleted" });
  } catch (error) {
    console.error("Delete flashcard error:", error);
    res.status(500).json({ error: "Failed to delete flashcard" });
  }
});

export default router;
