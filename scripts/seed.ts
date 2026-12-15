import { loadEnv } from "./load-env";
loadEnv();
import { seedDatabase } from "../src/server/db/seed";
import { closeDb, getDb } from "../src/server/db/client";

seedDatabase(getDb(), { log: console.log })
  .then(closeDb)
  .catch(async (e) => {
    console.error(e);
    await closeDb();
    process.exit(1);
  });
