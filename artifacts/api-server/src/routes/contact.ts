import { Router, type IRouter } from "express";
import { db, contactMessagesTable, insertContactMessageSchema } from "@workspace/db";
import { desc } from "drizzle-orm";

const router: IRouter = Router();

router.post("/contact", async (req, res) => {
  const parsed = insertContactMessageSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid request: name, email and message are required" });
    return;
  }

  const [row] = await db
    .insert(contactMessagesTable)
    .values(parsed.data)
    .returning();

  res.json({
    success: true,
    message: "Thank you! We'll get back to you soon.",
    id: row.id,
  });
});

router.get("/contact", async (_req, res) => {
  const messages = await db
    .select()
    .from(contactMessagesTable)
    .orderBy(desc(contactMessagesTable.createdAt));
  res.json(messages);
});

export default router;
