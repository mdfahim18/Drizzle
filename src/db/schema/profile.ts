import { integer, pgTable, text, varchar } from "drizzle-orm/pg-core";
import { usersTable } from "@/db/schema/users";

export const profilesTable = pgTable("profiles", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  userId: integer("user_id")
    .notNull()
    .unique()
    .references(() => usersTable.id, { onDelete: "cascade" }),
  bio: text(),
  avatarUrl: varchar("avatar_url", { length: 255 }),
});

export type Profile = typeof profilesTable.$inferSelect;
export type ProfileNew = typeof profilesTable.$inferInsert;
