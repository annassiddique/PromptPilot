import { desc, eq } from "drizzle-orm";
import { db } from "../config/db";
import { creations, creations, creations } from "../models/schema";

export const getUserCreations = async (req, res) => {
  try {
    const { userId } = req.auth();
    const userCreations = await db
      .select()
      .from(creations)
      .where(eq(creations.userId, userId))
      .orderBy(desc(creations.createdAt));

    res.json({ success: true, userCreations });
  } catch (error) {
    res.status(500).json({ success: false, message: "Something went wrong" });
  }
};

export const getPublishedCreations = async (req, res) => {
  try {
    const creations = await db
      .select()
      .from(creations)
      .where(eq(creations.publish, true))
      .orderBy(desc(creations.createdAt));

    res.json({ success: true, creations });
  } catch (error) {
    res.status(500).json({ success: false, message: "Something went wrong" });
  }
};

export const toggleLikeCreation = async (req, res) => {
  try {
    const { userId } = req.auth();
    const { id } = req.body;
    const creations = await db
      .select()
      .from(creations)
      .where(eq(creations.publish, true))
      .orderBy(desc(creations.createdAt));

    res.json({ success: true, creations });
  } catch (error) {
    res.status(500).json({ success: false, message: "Something went wrong" });
  }
};
