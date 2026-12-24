import { eq } from "drizzle-orm";
import { db } from "./db";
import { usersTable } from "./db/schema/users";

const main = async () => {
  try {
    const users = await db.select().from(usersTable);
    console.log("All:", users);

    const [user] = await db
      .select()
      .from(usersTable)
      .where(eq(usersTable.email, "sara@gamil.com"));
    console.log("Databse connected successfully");
    console.log("User", user);
    if (!user) {
      console.log("User not found");
    } else {
      console.log(user.name);
    }
  } catch (error) {
    console.log("Database connection failed", error);
    process.exitCode = 1;
  } finally {
    await db.$client.end();
  }
};

main();
