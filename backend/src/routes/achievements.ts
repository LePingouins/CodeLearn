import { Router, Response } from "express";
import { PrismaClient } from "@prisma/client";
import { authenticate, AuthRequest } from "../middleware/auth";

const router = Router();
const prisma = new PrismaClient();

// GET /api/achievements — all achievement definitions
router.get("/", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const [achievements, userAchievements] = await Promise.all([
      prisma.achievement.findMany({ orderBy: { title: "asc" } }),
      prisma.userAchievement.findMany({
        where: { userId: req.userId! },
        select: { achievementId: true, earnedAt: true },
      }),
    ]);

    const earnedSet = new Map(userAchievements.map((ua: { achievementId: string; earnedAt: Date | null }) => [ua.achievementId, ua.earnedAt]));

    const result = achievements.map((a: any) => ({
      ...a,
      earned: earnedSet.has(a.id),
      earnedAt: earnedSet.get(a.id) ?? null,
    }));

    res.json(result);
  } catch (error) {
    console.error("Achievements error:", error);
    res.status(500).json({ error: "Failed to fetch achievements" });
  }
});

// POST /api/achievements/check — check & award any new achievements
router.post("/check", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.userId!;

    const [user, completedLessons, correctSubmissions, streakData, noteCount] = await Promise.all([
      prisma.user.findUnique({ where: { id: userId } }),
      prisma.userProgress.count({ where: { userId, completed: true } }),
      prisma.exerciseSubmission.findMany({
        where: { userId, correct: true },
        select: { exerciseId: true },
        distinct: ["exerciseId"],
      }),
      prisma.user.findUnique({ where: { id: userId }, select: { streak: true } }),
      prisma.note.count({ where: { userId } }),
    ]);

    if (!user) { res.status(404).json({ error: "User not found" }); return; }

    const achievements = await prisma.achievement.findMany();
    const existingAch = await prisma.userAchievement.findMany({
      where: { userId },
      select: { achievementId: true },
    });
    const existingSet = new Set(existingAch.map((a: { achievementId: string }) => a.achievementId));

    const newlyEarned: string[] = [];
    const streak = streakData?.streak ?? 0;
    const exerciseCount = correctSubmissions.length;

    for (const ach of achievements) {
      if (existingSet.has(ach.id)) continue;

      let earned = false;
      switch (ach.key) {
        case "first_lesson": earned = completedLessons >= 1; break;
        case "five_lessons": earned = completedLessons >= 5; break;
        case "ten_lessons": earned = completedLessons >= 10; break;
        case "fifty_lessons": earned = completedLessons >= 50; break;
        case "first_exercise": earned = exerciseCount >= 1; break;
        case "ten_exercises": earned = exerciseCount >= 10; break;
        case "fifty_exercises": earned = exerciseCount >= 50; break;
        case "hundred_exercises": earned = exerciseCount >= 100; break;
        case "streak_3": earned = streak >= 3; break;
        case "streak_7": earned = streak >= 7; break;
        case "streak_30": earned = streak >= 30; break;
        case "first_note": earned = noteCount >= 1; break;
        case "ten_notes": earned = noteCount >= 10; break;
      }

      if (earned) {
        newlyEarned.push(ach.id);
        await prisma.userAchievement.create({
          data: { userId, achievementId: ach.id },
        });
        if (ach.xpReward > 0) {
          await prisma.user.update({
            where: { id: userId },
            data: { xp: { increment: ach.xpReward } },
          });
        }
      }
    }

    const earned = await prisma.userAchievement.findMany({
      where: { userId },
      include: { achievement: true },
      orderBy: { earnedAt: "desc" },
    });

    res.json({ newlyEarned, achievements: earned });
  } catch (error) {
    console.error("Check achievements error:", error);
    res.status(500).json({ error: "Failed to check achievements" });
  }
});

export default router;
