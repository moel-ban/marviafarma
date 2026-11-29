import EmbeddedPostgres from "embedded-postgres";
import path from "node:path";
import fs from "node:fs";

const databaseDir = path.resolve(".pgdata");
const port = Number(process.env.PG_PORT || 54329);

const pg = new EmbeddedPostgres({
  databaseDir,
  user: "postgres",
  password: "postgres",
  port,
  persistent: true,
  initdbFlags: ["--encoding=UTF8", "--locale=C"],
  autoRehydrateSymlinks: true,
  onLog: (message) => {
    const text = String(message).trim();
    if (text && !text.includes("already exists")) console.log(`[postgres] ${text}`);
  },
  onError: (error) => console.error(`[postgres:error] ${error}`),
});

if (!fs.existsSync(path.join(databaseDir, "PG_VERSION"))) {
  console.log("[db] initialising PostgreSQL cluster…");
  await pg.initialise();
}

console.log(`[db] starting PostgreSQL on 127.0.0.1:${port}…`);
await pg.start();

const client = pg.getPgClient();
await client.connect();
try {
  await client.query(
    "CREATE DATABASE meravia WITH TEMPLATE template0 ENCODING 'UTF8' LC_COLLATE 'C' LC_CTYPE 'C'",
  );
  console.log("[db] created UTF-8 database meravia");
} catch (error) {
  if (error?.code === "42P04") {
    console.log("[db] database meravia already exists");
  } else {
    throw error;
  }
}
await client.query("select 1");
await client.end();

console.log(`[db] ready: postgresql://postgres:postgres@127.0.0.1:${port}/meravia`);

const shutdown = async () => {
  console.log("\n[db] stopping PostgreSQL…");
  try {
    await pg.stop();
  } finally {
    process.exit(0);
  }
};

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

// Keep the process (and therefore the embedded server) alive.
setInterval(() => {}, 1 << 30);
