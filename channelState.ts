import { pgTable, integer, serial } from "drizzle-orm/pg-core";

export const channelStateTable = pgTable("channel_state", {
  id: serial("id").primaryKey(),
  postCount: integer("post_count").notNull().default(0),
});

export type ChannelState = typeof channelStateTable.$inferSelect;
