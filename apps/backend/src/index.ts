import { app } from "./app.ts";
import { testDBConnection } from "./db/index.ts";
import { env } from "../utils/getEnv.ts";

async function startServer(): Promise<void> {
  try {
    await testDBConnection();
    console.log("✅ Database connected");
  } catch (error) {
    console.error("❌ Could not connect to database:", error);
    process.exit(1); // fail fast — don't start a broken server
  }

  app.listen(Number(env.PORT), () => {
    console.log(`🚀 Server running on http://localhost:${env.PORT}`);
    console.log(`   Environment: ${env.NODE_ENV}`);
  });
}

startServer();