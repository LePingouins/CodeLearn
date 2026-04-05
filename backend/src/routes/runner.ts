import { Router, Response } from "express";
import { PrismaClient } from "@prisma/client";
import { z } from "zod";
import { authenticate, AuthRequest } from "../middleware/auth";

const router = Router();
const prisma = new PrismaClient();

const RUNNER_URLS: Record<string, string> = {
  python: "http://codelearn-python-runner:8080/run",
  javascript: "http://codelearn-js-runner:8080/run",
  java: "http://codelearn-java-runner:8080/run",
  cpp: "http://codelearn-cpp-runner:8080/run",
  csharp: "http://codelearn-csharp-runner:8080/run",
};

const executeSchema = z.object({
  code: z.string().max(10000),
  language: z.enum(["python", "javascript", "java", "cpp", "csharp"]),
  exerciseId: z.string().optional(),
});

// POST /api/runner/execute — run code in isolated container
router.post("/execute", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const parsed = executeSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.errors[0].message });
      return;
    }

    const { code, language, exerciseId } = parsed.data;
    const runnerUrl = RUNNER_URLS[language];

    if (!runnerUrl) {
      res.status(400).json({ error: `Unsupported language: ${language}` });
      return;
    }

    // Call the language runner
    let runResult: { output: string; error?: string; exitCode: number };

    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 15000); // 15s timeout

      const response = await fetch(runnerUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
        signal: controller.signal,
      });

      clearTimeout(timeout);
      runResult = (await response.json()) as typeof runResult;
    } catch (fetchError: any) {
      if (fetchError.name === "AbortError") {
        res.status(408).json({ error: "Code execution timed out (15s limit)" });
        return;
      }
      console.error("Runner fetch error:", fetchError);
      res
        .status(503)
        .json({ error: "Code execution service unavailable. Is the runner container running?" });
      return;
    }

    // If there's an exerciseId, check against expected output
    let correct = false;
    if (exerciseId) {
      const exercise = await prisma.exercise.findUnique({
        where: { id: exerciseId },
      });
      if (exercise) {
        const actualOutput = (runResult.output || "").trim();
        const expectedOutput = exercise.answer.trim();
        correct = actualOutput === expectedOutput;

        // Save submission
        await prisma.exerciseSubmission.create({
          data: {
            userId: req.userId!,
            exerciseId,
            code,
            output: runResult.output,
            correct,
          },
        });
      }
    }

    res.json({
      output: runResult.output,
      error: runResult.error,
      exitCode: runResult.exitCode,
      correct: exerciseId ? correct : undefined,
    });
  } catch (error) {
    console.error("Runner error:", error);
    res.status(500).json({ error: "Code execution failed" });
  }
});

export default router;
