import "dotenv/config";
import express    from "express";
import { sql }   from "drizzle-orm";
import { db, testDBConnection } from "./db/index.ts";
import cors from 'cors';
import cookieParser from 'cookie-parser'
import { getENV } from "../utils/getEnv.ts";

export const app = express();
app.use(express.json());
app.use(cors({
  origin: getENV("CLIENT_ORIGIN"),
  credentials: true
}))
app.use(cookieParser())

// Health check route — tests the DB connection on demand
// Hit GET /health to confirm both server and database are alive
app.get("/health", async (_req, res) => {
  try {
    // sql`SELECT 1` is Drizzle's way to run a raw query safely
    await db.execute(sql`SELECT 1`);
    res.json({ status: "ok", db: "connected" });
  } catch (error) {
    console.error("DB health check failed:", error);
    res.status(503).json({ status: "error", db: "unreachable" });
  }
});

// Boot sequence — test DB before accepting traffic
