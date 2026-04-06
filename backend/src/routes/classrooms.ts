import { Router, Response } from "express";
import { PrismaClient } from "@prisma/client";
import { z } from "zod";
import crypto from "crypto";
import { authenticate, AuthRequest } from "../middleware/auth";

const router = Router();
const prisma = new PrismaClient();

const createClassSchema = z.object({
  name: z.string().min(2).max(100),
  description: z.string().max(500).optional(),
});

const createAssignmentSchema = z.object({
  classroomId: z.string(),
  title: z.string().min(2).max(200),
  description: z.string().max(2000).optional(),
  exerciseIds: z.array(z.string()).min(1),
  dueDate: z.string().optional(),
});

// POST /api/classrooms — create a classroom (teacher only)
router.post("/", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const parsed = createClassSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.errors[0].message });
      return;
    }

    const inviteCode = crypto.randomBytes(4).toString("hex").toUpperCase();

    const classroom = await prisma.classroom.create({
      data: {
        teacherId: req.userId!,
        name: parsed.data.name,
        description: parsed.data.description,
        inviteCode,
      },
    });

    res.status(201).json(classroom);
  } catch (error) {
    console.error("Create classroom error:", error);
    res.status(500).json({ error: "Failed to create classroom" });
  }
});

// GET /api/classrooms — list user's classrooms
router.get("/", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const [owned, joined] = await Promise.all([
      prisma.classroom.findMany({
        where: { teacherId: req.userId! },
        include: { _count: { select: { members: true, assignments: true } } },
        orderBy: { createdAt: "desc" },
      }),
      prisma.classroomMember.findMany({
        where: { userId: req.userId! },
        include: {
          classroom: {
            include: {
              teacher: { select: { username: true } },
              _count: { select: { members: true, assignments: true } },
            },
          },
        },
      }),
    ]);

    res.json({
      owned,
      joined: joined.map((m: any) => m.classroom),
    });
  } catch (error) {
    console.error("List classrooms error:", error);
    res.status(500).json({ error: "Failed to fetch classrooms" });
  }
});

// POST /api/classrooms/join — join via invite code
router.post("/join", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { inviteCode } = req.body;
    if (!inviteCode) {
      res.status(400).json({ error: "Invite code is required" });
      return;
    }

    const classroom = await prisma.classroom.findUnique({
      where: { inviteCode: inviteCode.toUpperCase() },
    });
    if (!classroom) {
      res.status(404).json({ error: "Invalid invite code" });
      return;
    }

    if (classroom.teacherId === req.userId) {
      res.status(400).json({ error: "You are the teacher of this classroom" });
      return;
    }

    const existing = await prisma.classroomMember.findUnique({
      where: { classroomId_userId: { classroomId: classroom.id, userId: req.userId! } },
    });
    if (existing) {
      res.status(400).json({ error: "Already joined" });
      return;
    }

    await prisma.classroomMember.create({
      data: { classroomId: classroom.id, userId: req.userId! },
    });

    res.json({ message: "Joined classroom", classroom });
  } catch (error) {
    console.error("Join classroom error:", error);
    res.status(500).json({ error: "Failed to join classroom" });
  }
});

// GET /api/classrooms/:id — classroom detail
router.get("/:id", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const classroom = await prisma.classroom.findUnique({
      where: { id: req.params.id },
      include: {
        teacher: { select: { id: true, username: true } },
        members: {
          include: { user: { select: { id: true, username: true, avatar: true } } },
        },
        assignments: {
          orderBy: { createdAt: "desc" },
          include: {
            exercises: { include: { exercise: true } },
            _count: { select: { submissions: true } },
          },
        },
      },
    });

    if (!classroom) {
      res.status(404).json({ error: "Classroom not found" });
      return;
    }

    // Verify access
    const isMember = classroom.members.some((m: any) => m.user.id === req.userId);
    const isTeacher = classroom.teacher.id === req.userId;
    if (!isMember && !isTeacher) {
      res.status(403).json({ error: "Access denied" });
      return;
    }

    res.json(classroom);
  } catch (error) {
    console.error("Classroom detail error:", error);
    res.status(500).json({ error: "Failed to fetch classroom" });
  }
});

// POST /api/classrooms/assignments — create an assignment
router.post("/assignments", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const parsed = createAssignmentSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.errors[0].message });
      return;
    }

    const { classroomId, title, description, exerciseIds, dueDate } = parsed.data;

    // Verify teacher owns the classroom
    const classroom = await prisma.classroom.findFirst({
      where: { id: classroomId, teacherId: req.userId! },
    });
    if (!classroom) {
      res.status(403).json({ error: "Only the teacher can create assignments" });
      return;
    }

    const assignment = await prisma.assignment.create({
      data: {
        classroomId,
        title,
        description,
        dueDate: dueDate ? new Date(dueDate) : undefined,
        exercises: {
          create: exerciseIds.map((exerciseId, i) => ({
            exerciseId,
            order: i,
          })),
        },
      },
      include: { exercises: true },
    });

    res.status(201).json(assignment);
  } catch (error) {
    console.error("Create assignment error:", error);
    res.status(500).json({ error: "Failed to create assignment" });
  }
});

// POST /api/classrooms/assignments/:id/submit — submit an assignment
router.post("/assignments/:id/submit", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const assignment = await prisma.assignment.findUnique({
      where: { id: req.params.id },
      include: { exercises: { include: { exercise: true } } },
    });
    if (!assignment) {
      res.status(404).json({ error: "Assignment not found" });
      return;
    }

    // Calculate score from user's exercise submissions
    const exerciseIds = assignment.exercises.map((ae: any) => ae.exerciseId);
    const submissions = await prisma.exerciseSubmission.findMany({
      where: {
        userId: req.userId!,
        exerciseId: { in: exerciseIds },
        correct: true,
      },
      distinct: ["exerciseId"],
    });

    const score = exerciseIds.length > 0
      ? (submissions.length / exerciseIds.length) * 100
      : 0;

    const sub = await prisma.assignmentSubmission.upsert({
      where: {
        assignmentId_userId: { assignmentId: req.params.id, userId: req.userId! },
      },
      update: { score, submittedAt: new Date() },
      create: {
        assignmentId: req.params.id,
        userId: req.userId!,
        score,
      },
    });

    res.json(sub);
  } catch (error) {
    console.error("Submit assignment error:", error);
    res.status(500).json({ error: "Failed to submit assignment" });
  }
});

export default router;
