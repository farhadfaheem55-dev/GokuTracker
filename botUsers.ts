import { pgTable, bigint, text, timestamp } from "drizzle-orm/pg-core";

export const botUsersTable = pgTable("bot_users", {
  telegramId: bigint("telegram_id", { mode: "number" }).primaryKey(),
  username: text("username"),
  firstName: text("first_name"),
  joinedAt: timestamp("joined_at", { withTimezone: true }).defaultNow().notNull(),
});

export type BotUser = typeof botUsersTable.$inferSelect;
