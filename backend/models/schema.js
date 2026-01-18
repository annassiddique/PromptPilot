import {
  pgTable,
  uuid,
  text,
  boolean,
  timestamp,
} from "drizzle-orm/pg-core";

export const creations = pgTable("creations", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: text("user_id").notNull(),
  prompt: text("prompt").notNull(),
  content: text("content").notNull(),
  type: text("type").notNull(),
  publish: boolean("publish").default(false),
  likes: text("likes").array().default([]),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});
