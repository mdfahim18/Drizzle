import { db } from "./db";

const main = async () => {
  try {
    const result = await db.execute<{ now: Date }>("select now()");
    console.log("Databse connected successfully");
    console.log(result.rows);
  } catch (error) {
    console.log("Database connection failed", error);
    process.exitCode = 1;
  } finally {
    await db.$client.end();
  }
};

main();
