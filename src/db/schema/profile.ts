import { integer, pgTable } from "drizzle-orm/pg-core";
import { usersTable } from "@/db/schema/users";

export const profilesTable = () =>
  pgTable("profiles", {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    userId: integer("user_id")
      .notNull()
      .unique()
      .references(() => usersTable.id, { onDelete: "cascade" }),
  });
