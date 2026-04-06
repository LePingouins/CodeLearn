import { Router, Response } from "express";
import { PrismaClient } from "@prisma/client";
import { authenticate, AuthRequest } from "../middleware/auth";

const router = Router();
const prisma = new PrismaClient();

// GET /api/certificates — user's certificates
router.get("/", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const certs = await prisma.certificate.findMany({
      where: { userId: req.userId! },
      orderBy: { issueDate: "desc" },
    });
    res.json(certs);
  } catch (error) {
    console.error("Certificates error:", error);
    res.status(500).json({ error: "Failed to fetch certificates" });
  }
});

// GET /api/certificates/verify/:publicId — public verification (no auth)
router.get("/verify/:publicId", async (req, res) => {
  try {
    const cert = await prisma.certificate.findUnique({
      where: { publicId: req.params.publicId },
      include: { user: { select: { username: true } } },
    });
    if (!cert) {
      res.status(404).json({ error: "Certificate not found" });
      return;
    }
    res.json({
      title: cert.title,
      username: cert.user.username,
      score: cert.score,
      issueDate: cert.issueDate,
      publicId: cert.publicId,
    });
  } catch (error) {
    console.error("Verify cert error:", error);
    res.status(500).json({ error: "Failed to verify certificate" });
  }
});

export default router;
