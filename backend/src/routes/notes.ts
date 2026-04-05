import { Router, Response } from "express";
import { PrismaClient } from "@prisma/client";
import { z } from "zod";
import { authenticate, AuthRequest } from "../middleware/auth";

const router = Router();
const prisma = new PrismaClient();

const noteSchema = z.object({
  languageId: z.string(),
  title: z.string().max(200).optional(),
  content: z.string().max(50000),
});

// GET /api/notes — all notes for user
router.get("/", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const notes = await prisma.note.findMany({
      where: { userId: req.userId! },
      include: {
        language: { select: { name: true, slug: true, color: true } },
      },
      orderBy: { updatedAt: "desc" },
    });
    res.json(notes);
  } catch (error) {
    console.error("Notes error:", error);
    res.status(500).json({ error: "Failed to fetch notes" });
  }
});

// GET /api/notes/language/:languageId — notes for a specific language
router.get(
  "/language/:languageId",
  authenticate,
  async (req: AuthRequest, res: Response) => {
    try {
      const notes = await prisma.note.findMany({
        where: { userId: req.userId!, languageId: req.params.languageId },
        orderBy: { updatedAt: "desc" },
      });
      res.json(notes);
    } catch (error) {
      console.error("Notes by language error:", error);
      res.status(500).json({ error: "Failed to fetch notes" });
    }
  }
);

// POST /api/notes — create or update a note
router.post("/", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const parsed = noteSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.errors[0].message });
      return;
    }

    const { languageId, title, content } = parsed.data;

    const note = await prisma.note.create({
      data: {
        userId: req.userId!,
        languageId,
        title: title || "Untitled Note",
        content,
      },
    });

    res.status(201).json(note);
  } catch (error) {
    console.error("Create note error:", error);
    res.status(500).json({ error: "Failed to create note" });
  }
});

// PUT /api/notes/:id — update a note
router.put("/:id", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const note = await prisma.note.findFirst({
      where: { id: req.params.id, userId: req.userId! },
    });
    if (!note) {
      res.status(404).json({ error: "Note not found" });
      return;
    }

    const updated = await prisma.note.update({
      where: { id: req.params.id },
      data: {
        title: req.body.title ?? note.title,
        content: req.body.content ?? note.content,
      },
    });

    res.json(updated);
  } catch (error) {
    console.error("Update note error:", error);
    res.status(500).json({ error: "Failed to update note" });
  }
});

// DELETE /api/notes/:id
router.delete("/:id", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const note = await prisma.note.findFirst({
      where: { id: req.params.id, userId: req.userId! },
    });
    if (!note) {
      res.status(404).json({ error: "Note not found" });
      return;
    }

    await prisma.note.delete({ where: { id: req.params.id } });
    res.json({ message: "Note deleted" });
  } catch (error) {
    console.error("Delete note error:", error);
    res.status(500).json({ error: "Failed to delete note" });
  }
});

export default router;
