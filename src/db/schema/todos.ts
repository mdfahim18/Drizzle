import {
  boolean,
  integer,
  pgEnum,
  pgTable,
  text,
  varchar,
} from "drizzle-orm/pg-core";
import { usersTable } from "./users";

const priorityEnum = pgEnum("todo_priority", ["low", "medium", "high"]);

export const todosTable = pgTable("todos", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  userId: integer("user_id")
    .notNull()
    .references(() => usersTable.id, { onDelete: "cascade" }),
  title: varchar({ length: 255 }).notNull(),
  description: text(),
  idDone: boolean("is_done").notNull().default(false),
  priority: priorityEnum().notNull().default("medium"),
});
