import { db } from "./db";
import { usersTable } from "./db/schema/users";

const main = async () => {
  try {
    const [created] = await db
      .insert(usersTable)
      .values({ name: "Sara", age: 25, email: "sara@gamil.com" })
      .returning();
    console.log("Databse connected successfully");
    console.log("Created", created);
  } catch (error) {
    console.log("Database connection failed", error);
    process.exitCode = 1;
  } finally {
    await db.$client.end();
  }
};

main();
