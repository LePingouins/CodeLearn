import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import prisma from "../lib/prisma";

// ── Startup enforcement ───────────────────────────────────────────────────────
function requireEnv(key: string): string {
  const val = process.env[key];
  if (!val) {
    throw new Error(
      `[auth] Required environment variable "${key}" is not set. Refusing to start.`
    );
  }
  const insecureDefaults = [
    "super_secret_jwt_key_change_in_production",
    "dev_jwt_secret",
    "secret",
    "changeme",
  ];
  if (insecureDefaults.includes(val)) {
    console.warn(
      `[auth] WARNING: ${key} is set to an insecure default. ` +
        `Change it before deploying to production.`
    );
  }
  return val;
}

export const JWT_SECRET = requireEnv("JWT_SECRET");

// ── Per-process streak cache ──────────────────────────────────────────────────
// Maps userId → UTC day number. Prevents 2 DB hits per request for a check
// that only needs to run once per user per calendar day.
const streakCache = new Map<string, number>();

// ── Types ─────────────────────────────────────────────────────────────────────
export interface AuthRequest extends Request {
  userId?: string;
}

// ── Middleware ────────────────────────────────────────────────────────────────
export async function authenticate(
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> {
  // Cookie (production via Nginx same-origin) takes precedence over
  // the Authorization header (dev / API clients / Postman).
  const cookieHeader = req.headers.cookie;
  let cookieToken: string | undefined;
  if (cookieHeader) {
    const match = cookieHeader.match(/(?:^|;\s*)codelearn_token=([^;]+)/);
    cookieToken = match ? decodeURIComponent(match[1]) : undefined;
  }

  const authHeader = req.headers.authorization;
  const headerToken = authHeader?.startsWith("Bearer ")
    ? authHeader.substring(7)
    : undefined;

  const token = cookieToken ?? headerToken;
  if (!token) {
    res.status(401).json({ error: "No token provided" });
    return;
  }

  // Verify signature + expiry
  let decoded: { userId: string; exp?: number };
  try {
    decoded = jwt.verify(token, JWT_SECRET) as typeof decoded;
  } catch {
    res.status(401).json({ error: "Invalid or expired token" });
    return;
  }

  // Server-side revocation check (logout / stolen-token invalidation)
  try {
    const revoked = await prisma.revokedToken.findUnique({
      where: { token },
      select: { id: true },
    });
    if (revoked) {
      res.status(401).json({ error: "Token has been revoked. Please log in again." });
      return;
    }
  } catch {
    // DB temporarily unavailable — fail open to avoid total outage
    console.error("[auth] Could not check token revocation; continuing");
  }

  req.userId = decoded.userId;

  // Streak update — non-blocking, never delays the response
  setImmediate(() => maybeUpdateStreak(decoded.userId));

  next();
}

// ── Streak helper ─────────────────────────────────────────────────────────────
async function maybeUpdateStreak(userId: string): Promise<void> {
  const today = Math.floor(Date.now() / 86_400_000); // UTC day number
  if (streakCache.get(userId) === today) return;

  streakCache.set(userId, today); // optimistic reserve; rolled back on failure

  try {
    const todayStart = new Date();
    todayStart.setUTCHours(0, 0, 0, 0);

    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { streak: true, lastActiveDate: true },
    });
    if (!user) return;

    const lastActive = user.lastActiveDate
      ? new Date(new Date(user.lastActiveDate).setUTCHours(0, 0, 0, 0))
      : null;

    if (lastActive && lastActive.getTime() === todayStart.getTime()) return;

    const yesterday = new Date(todayStart);
    yesterday.setUTCDate(yesterday.getUTCDate() - 1);

    const newStreak =
      lastActive && lastActive.getTime() === yesterday.getTime()
        ? user.streak + 1
        : 1;

    await prisma.user.update({
      where: { id: userId },
      data: { streak: newStreak, lastActiveDate: todayStart },
    });
  } catch (err) {
    streakCache.delete(userId); // retry on next request
    console.error("[auth] Streak update failed:", err);
  }
}
