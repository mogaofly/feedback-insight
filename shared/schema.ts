import { pgTable, text, serial, integer, timestamp, varchar } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const feedback = pgTable("feedback", {
  id: serial("id").primaryKey(),
  channel: varchar("channel", { length: 10 }).notNull(), // 'chat', 'voice', 'sms'
  customer: text("customer").notNull(),
  time: text("time").notNull(),
  message: text("message").notNull(),
  type: varchar("type", { length: 10 }).notNull(), // 'NPS', 'CSAT'
  score: integer("score").notNull(),
  topic: text("topic").notNull(),
  sentiment: varchar("sentiment", { length: 10 }).notNull(), // 'positive', 'neutral', 'negative'
  agent: text("agent").notNull(),
  ringGroup: text("ring_group").notNull(),
  contact: text("contact").notNull(),
  surveyChannel: varchar("survey_channel", { length: 10 }).notNull(),
  interactionChannel: varchar("interaction_channel", { length: 10 }).notNull(),
  createdAt: timestamp("created_at").defaultNow()
});

export const insertFeedbackSchema = createInsertSchema(feedback).omit({
  id: true,
  createdAt: true
});

export type InsertFeedback = z.infer<typeof insertFeedbackSchema>;
export type Feedback = typeof feedback.$inferSelect;

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
