import { Router, Response } from "express";
import { PrismaClient } from "@prisma/client";
import { z } from "zod";
import { authenticate, AuthRequest } from "../middleware/auth";

const router = Router();
const prisma = new PrismaClient();

// POST /api/study-sessions/start
router.post("/start", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { duration, type } = req.body;
    const session = await prisma.studySession.create({
      data: {
        userId: req.userId!,
        duration: duration || 25,
        type: type || "pomodoro",
      },
    });
    res.status(201).json(session);
  } catch (error) {
    console.error("Start session error:", error);
    res.status(500).json({ error: "Failed to start study session" });
  }
});

// POST /api/study-sessions/:id/end
router.post("/:id/end", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const session = await prisma.studySession.findFirst({
      where: { id: req.params.id, userId: req.userId! },
    });
    if (!session) {
      res.status(404).json({ error: "Session not found" });
      return;
    }

    const updated = await prisma.studySession.update({
      where: { id: req.params.id },
      data: { endedAt: new Date() },
    });

    res.json(updated);
  } catch (error) {
    console.error("End session error:", error);
    res.status(500).json({ error: "Failed to end session" });
  }
});

// GET /api/study-sessions/stats
router.get("/stats", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const sessions = await prisma.studySession.findMany({
      where: { userId: req.userId!, endedAt: { not: null } },
    });

    const totalMinutes = sessions.reduce((s: number, sess: any) => s + sess.duration, 0);
    const totalSessions = sessions.length;

    // This week
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    const thisWeek = sessions.filter((s: any) => s.startedAt >= weekAgo);
    const weekMinutes = thisWeek.reduce((s: number, sess: any) => s + sess.duration, 0);

    res.json({ totalMinutes, totalSessions, weekMinutes, weekSessions: thisWeek.length });
  } catch (error) {
    console.error("Study stats error:", error);
    res.status(500).json({ error: "Failed to fetch study stats" });
  }
});

export default router;
