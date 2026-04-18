import { Router, Response } from "express";
import { z } from "zod";
import crypto from "crypto";
import prisma from "../lib/prisma";
import { authenticate, AuthRequest } from "../middleware/auth";

const router = Router();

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

const assignLessonSchema = z.object({
  classroomId: z.string(),
  lessonId: z.string(),
  title: z.string().max(200).optional(),
  note: z.string().max(2000).optional(),
  dueDate: z.string().optional(),
});

// Helper: check if user is teacher of classroom
async function isTeacher(classroomId: string, userId: string): Promise<boolean> {
  const classroom = await prisma.classroom.findFirst({
    where: { id: classroomId, teacherId: userId },
  });
  return !!classroom;
}

// POST /api/classrooms — create a classroom (teacher/admin only)
router.post("/", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    // Only teachers and admins can own classrooms
    const requestingUser = await prisma.user.findUnique({
      where: { id: req.userId! },
      select: { role: true },
    });
    if (!requestingUser || (requestingUser.role !== "teacher" && requestingUser.role !== "admin")) {
      res.status(403).json({ error: "Only teachers and admins can create classrooms" });
      return;
    }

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
        lessonAssignments: {
          orderBy: { createdAt: "desc" },
          include: {
            lesson: {
              select: {
                id: true,
                title: true,
                type: true,
                module: {
                  select: {
                    title: true,
                    language: { select: { name: true, slug: true, color: true } },
                  },
                },
              },
            },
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
    const isTeacherUser = classroom.teacher.id === req.userId;
    if (!isMember && !isTeacherUser) {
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

// POST /api/classrooms/assignments/:id/grade — teacher adds feedback / adjusts score
router.post("/assignments/:id/grade", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { studentId, score, feedback } = req.body;
    if (!studentId) {
      res.status(400).json({ error: "studentId is required" });
      return;
    }

    const assignment = await prisma.assignment.findUnique({
      where: { id: req.params.id },
      select: { classroomId: true },
    });
    if (!assignment) {
      res.status(404).json({ error: "Assignment not found" });
      return;
    }

    if (!(await isTeacher(assignment.classroomId, req.userId!))) {
      res.status(403).json({ error: "Only the teacher can grade submissions" });
      return;
    }

    const updatedSchema = {
      ...(typeof score === "number" && { score }),
      ...(typeof feedback === "string" && { feedback }),
      gradedAt: new Date(),
    };

    const sub = await prisma.assignmentSubmission.upsert({
      where: { assignmentId_userId: { assignmentId: req.params.id, userId: studentId } },
      update: updatedSchema,
      create: {
        assignmentId: req.params.id,
        userId: studentId,
        score: score ?? null,
        feedback: feedback ?? null,
        gradedAt: new Date(),
      },
    });

    res.json(sub);
  } catch (error) {
    console.error("Grade assignment error:", error);
    res.status(500).json({ error: "Failed to grade assignment" });
  }
});

// ═══════════════════════════════════════════════════════════════════════
//  TEACHER: Assign Lessons
// ═══════════════════════════════════════════════════════════════════════

// POST /api/classrooms/assign-lesson — assign a lesson to classroom students
router.post("/assign-lesson", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const parsed = assignLessonSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.errors[0].message });
      return;
    }

    const { classroomId, lessonId, title, note, dueDate } = parsed.data;

    if (!(await isTeacher(classroomId, req.userId!))) {
      res.status(403).json({ error: "Only the teacher can assign lessons" });
      return;
    }

    const lesson = await prisma.lesson.findUnique({
      where: { id: lessonId },
      include: { module: { include: { language: true } } },
    });
    if (!lesson) {
      res.status(404).json({ error: "Lesson not found" });
      return;
    }

    const assignment = await prisma.lessonAssignment.create({
      data: {
        classroomId,
        lessonId,
        title,
        note,
        dueDate: dueDate ? new Date(dueDate) : undefined,
      },
    });

    // Notify all students in the classroom
    const members = await prisma.classroomMember.findMany({
      where: { classroomId },
      select: { userId: true },
    });

    if (members.length > 0) {
      await prisma.notification.createMany({
        data: members.map((m: { userId: string }) => ({
          userId: m.userId,
          type: "lesson_assigned",
          title: "New Lesson Assigned",
          message: `Your teacher assigned "${lesson.title}" from ${lesson.module.language.name}. ${note ? `Note: ${note}` : ""}`,
        })),
      });
    }

    res.status(201).json(assignment);
  } catch (error) {
    console.error("Assign lesson error:", error);
    res.status(500).json({ error: "Failed to assign lesson" });
  }
});

// ═══════════════════════════════════════════════════════════════════════
//  TEACHER: Student Progress Tracking
// ═══════════════════════════════════════════════════════════════════════

// GET /api/classrooms/:id/students/progress — see who completed what + time spent
router.get("/:id/students/progress", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    if (!(await isTeacher(req.params.id, req.userId!))) {
      res.status(403).json({ error: "Only the teacher can view student progress" });
      return;
    }

    const members = await prisma.classroomMember.findMany({
      where: { classroomId: req.params.id },
      include: { user: { select: { id: true, username: true, avatar: true, xp: true, level: true } } },
    });

    // Get all lesson assignments for this classroom
    const lessonAssignments = await prisma.lessonAssignment.findMany({
      where: { classroomId: req.params.id },
      include: { lesson: { select: { id: true, title: true } } },
    });

    const studentIds = members.map((m: any) => m.user.id);
    const assignedLessonIds = lessonAssignments.map((la: any) => la.lessonId);

    // Get progress for all students on assigned lessons
    const progressData = await prisma.userProgress.findMany({
      where: {
        userId: { in: studentIds },
        lessonId: { in: assignedLessonIds.length > 0 ? assignedLessonIds : undefined },
      },
      select: {
        userId: true,
        lessonId: true,
        completed: true,
        completedAt: true,
        timeSpent: true,
      },
    });

    // Get assignment submissions
    const assignmentSubs = await prisma.assignmentSubmission.findMany({
      where: {
        userId: { in: studentIds },
        assignment: { classroomId: req.params.id },
      },
      include: { assignment: { select: { id: true, title: true } } },
    });

    // Get exam attempts for classroom exams
    const classroomExams = await prisma.exam.findMany({
      where: { classroomId: req.params.id },
      select: { id: true, title: true },
    });
    const examAttempts = classroomExams.length > 0
      ? await prisma.examAttempt.findMany({
          where: {
            userId: { in: studentIds },
            examId: { in: classroomExams.map((e: any) => e.id) },
          },
          select: { userId: true, examId: true, score: true, passed: true, finishedAt: true },
        })
      : [];

    // Build student reports
    const students = members.map((m: any) => {
      const studentProgress = progressData.filter((p: any) => p.userId === m.user.id);
      const completedLessonIds = studentProgress.filter((p: any) => p.completed).map((p: any) => p.lessonId);
      const totalTimeSpent = studentProgress.reduce((sum: number, p: any) => sum + (p.timeSpent || 0), 0);

      const studentAssignmentSubs = assignmentSubs.filter((s: any) => s.userId === m.user.id);
      const studentExamAttempts = examAttempts.filter((a: any) => a.userId === m.user.id);

      return {
        student: m.user,
        joinedAt: m.joinedAt,
        lessonProgress: lessonAssignments.map((la: any) => {
          const prog = studentProgress.find((p: any) => p.lessonId === la.lessonId);
          return {
            lessonId: la.lessonId,
            lessonTitle: la.lesson.title,
            completed: prog?.completed ?? false,
            completedAt: prog?.completedAt ?? null,
            timeSpent: prog?.timeSpent ?? 0,
          };
        }),
        completedCount: completedLessonIds.length,
        totalAssigned: assignedLessonIds.length,
        totalTimeSpent,
        assignmentScores: studentAssignmentSubs.map((s: any) => ({
          assignmentId: s.assignmentId,
          assignmentTitle: s.assignment.title,
          score: s.score,
          submittedAt: s.submittedAt,
        })),
        examScores: studentExamAttempts.map((a: any) => ({
          examId: a.examId,
          examTitle: classroomExams.find((e: any) => e.id === a.examId)?.title,
          score: a.score,
          passed: a.passed,
          finishedAt: a.finishedAt,
        })),
      };
    });

    res.json({ students, lessonAssignments, classroomExams });
  } catch (error) {
    console.error("Student progress error:", error);
    res.status(500).json({ error: "Failed to fetch student progress" });
  }
});

// ═══════════════════════════════════════════════════════════════════════
//  TEACHER: Grade Bulletin
// ═══════════════════════════════════════════════════════════════════════

// GET /api/classrooms/:id/grades — predefined template of all grades
router.get("/:id/grades", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    if (!(await isTeacher(req.params.id, req.userId!))) {
      res.status(403).json({ error: "Only the teacher can view grades" });
      return;
    }

    const classroom = await prisma.classroom.findUnique({
      where: { id: req.params.id },
      select: { name: true },
    });

    const members = await prisma.classroomMember.findMany({
      where: { classroomId: req.params.id },
      include: { user: { select: { id: true, username: true } } },
    });

    const studentIds = members.map((m: any) => m.user.id);

    // Get all assignments with submissions
    const assignments = await prisma.assignment.findMany({
      where: { classroomId: req.params.id },
      select: { id: true, title: true },
      orderBy: { createdAt: "asc" },
    });

    const assignmentSubs = await prisma.assignmentSubmission.findMany({
      where: { assignmentId: { in: assignments.map((a: any) => a.id) }, userId: { in: studentIds } },
    });

    // Get classroom exams with attempts
    const exams = await prisma.exam.findMany({
      where: { classroomId: req.params.id },
      select: { id: true, title: true },
      orderBy: { createdAt: "asc" },
    });

    const examAttempts = exams.length > 0
      ? await prisma.examAttempt.findMany({
          where: {
            examId: { in: exams.map((e: any) => e.id) },
            userId: { in: studentIds },
            finishedAt: { not: null },
          },
          orderBy: { score: "desc" },
        })
      : [];

    // Build bulletin rows
    const bulletin = members.map((m: any) => {
      const studentId = m.user.id;

      // Assignment grades
      const assignmentGrades = assignments.map((a: any) => {
        const sub = assignmentSubs.find((s: any) => s.assignmentId === a.id && s.userId === studentId);
        return { assignmentId: a.id, title: a.title, score: sub?.score ?? null, submitted: !!sub };
      });

      // Exam grades (best attempt)
      const examGrades = exams.map((e: any) => {
        const best = examAttempts.find((a: any) => a.examId === e.id && a.userId === studentId);
        return { examId: e.id, title: e.title, score: best?.score ?? null, passed: best?.passed ?? null };
      });

      // Compute overall average
      const allScores = [
        ...assignmentGrades.filter((g: any) => g.score !== null).map((g: any) => g.score),
        ...examGrades.filter((g: any) => g.score !== null).map((g: any) => g.score),
      ];
      const average = allScores.length > 0
        ? allScores.reduce((sum: number, s: number) => sum + s, 0) / allScores.length
        : null;

      return {
        student: m.user,
        assignmentGrades,
        examGrades,
        average,
      };
    });

    res.json({
      classroomName: classroom?.name,
      assignments: assignments.map((a: any) => ({ id: a.id, title: a.title })),
      exams: exams.map((e: any) => ({ id: e.id, title: e.title })),
      bulletin,
    });
  } catch (error) {
    console.error("Grades error:", error);
    res.status(500).json({ error: "Failed to fetch grades" });
  }
});

// DELETE /api/classrooms/:id/members/:userId — teacher removes a student
router.delete("/:id/members/:userId", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    if (!(await isTeacher(req.params.id, req.userId!))) {
      res.status(403).json({ error: "Only the teacher can remove members" });
      return;
    }

    await prisma.classroomMember.deleteMany({
      where: { classroomId: req.params.id, userId: req.params.userId },
    });

    res.json({ message: "Member removed" });
  } catch (error) {
    console.error("Remove member error:", error);
    res.status(500).json({ error: "Failed to remove member" });
  }
});

export default router;
