import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import prisma from "./lib/prisma";
import authRoutes from "./routes/auth";
import languageRoutes from "./routes/languages";
import lessonRoutes from "./routes/lessons";
import exerciseRoutes from "./routes/exercises";
import noteRoutes from "./routes/notes";
import progressRoutes from "./routes/progress";
import profileRoutes from "./routes/profile";
import runnerRoutes from "./routes/runner";
import flashcardRoutes from "./routes/flashcards";
import classroomRoutes from "./routes/classrooms";
import examRoutes from "./routes/exams";
import certificateRoutes from "./routes/certificates";
import achievementRoutes from "./routes/achievements";
import notificationRoutes from "./routes/notifications";
import studySessionRoutes from "./routes/studySessions";
import bookmarkRoutes from "./routes/bookmarks";
import dailyChallengeRoutes from "./routes/dailyChallenge";

const app = express();
const PORT = process.env.PORT || 4000;

// Trust Nginx reverse proxy — required for correct IP detection in rate limiters
app.set("trust proxy", 1);

// Middleware
app.use(helmet());
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:3000",
    credentials: true,
  })
);
app.use(express.json({ limit: "1mb" }));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 min
  max: 200,
  standardHeaders: true,
  legacyHeaders: false,
});
app.use(limiter);

// Code execution has stricter rate limiting
const codeLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 min
  max: 10,
  message: { error: "Too many code execution requests. Please wait." },
});

// Routes
// authLimiter is applied per-route inside auth.ts (login + register only)
app.use("/api/auth", authRoutes);
app.use("/api/languages", languageRoutes);
app.use("/api/lessons", lessonRoutes);
app.use("/api/exercises", exerciseRoutes);
app.use("/api/notes", noteRoutes);
app.use("/api/progress", progressRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/runner", codeLimiter, runnerRoutes);
app.use("/api/flashcards", flashcardRoutes);
app.use("/api/classrooms", classroomRoutes);
app.use("/api/exams", examRoutes);
app.use("/api/certificates", certificateRoutes);
app.use("/api/achievements", achievementRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/study-sessions", studySessionRoutes);
app.use("/api/bookmarks", bookmarkRoutes);
app.use("/api/daily-challenge", dailyChallengeRoutes);

// Health check
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Global error handler
app.use(
  (
    err: Error,
    _req: express.Request,
    res: express.Response,
    _next: express.NextFunction
  ) => {
    console.error("Unhandled error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
);

app.listen(PORT, () => {
  console.log(`🚀 CodeLearn API running on port ${PORT}`);
});

// Graceful shutdown
process.on("SIGTERM", async () => {
  await prisma.$disconnect();
  process.exit(0);
});
