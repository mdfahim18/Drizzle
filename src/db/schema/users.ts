import { integer, pgTable, varchar } from "drizzle-orm/pg-core";

export const usersTable = pgTable("users", {
  id: integer(),
  name: varchar({ length: 255 }),
  age: integer(),
  email: varchar({ length: 255 }),
});
