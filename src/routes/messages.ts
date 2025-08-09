import { Router } from "express";
import { prisma } from "../lib/prisma";
import { messageSchema } from "../lib/validation";

const router = Router();

router.post("/", async (req, res) => {
  const parse = messageSchema.safeParse(req.body);
  if (!parse.success) {
    return res.status(400).json({
      error: "VALIDATION_ERROR",
      details: parse.error.flatten(),
    });
  }

  const { name, email, message } = parse.data;

  try {
    const saved = await prisma.message.create({
      data: { name, email, message },
      select: { id: true, createdAt: true },
    });

    return res.status(201).json({
      id: saved.id,
      createdAt: saved.createdAt,
      status: "OK",
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "INTERNAL_ERROR" });
  }
});

export default router;
