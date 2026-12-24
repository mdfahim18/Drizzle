import { eq } from "drizzle-orm";
import { db } from "./db";
import { usersTable } from "./db/schema/users";

const main = async () => {
  try {
    const users = await db.select().from(usersTable);
    console.log("All:", users);

    const [updated] = await db

      .update(usersTable)
      .set({ age: 32 })
      .where(eq(usersTable.email, "jogn@gamil.com"))
      .returning();
    console.log("Databse updated successfully");
    console.log("User", updated);

    await db.delete(usersTable).where(eq(usersTable.email, "sara@gamil.com"));
    // if (!user) {
    //   console.log("User not found");
    // } else {
    //   console.log(user.name);
    // }
  } catch (error) {
    console.log("Database connection failed", error);
    process.exitCode = 1;
  } finally {
    await db.$client.end();
  }
};

main();
